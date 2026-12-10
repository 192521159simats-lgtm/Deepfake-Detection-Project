import os
import sys
import json
import time
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import cv2
from PIL import Image

import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import Dataset, DataLoader
from torchvision import transforms
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from ai_model.model_architecture import MobileNetV2DeepfakeDetector

DATASET_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'dataset'))
REAL_DIR = os.path.join(DATASET_DIR, 'Real')
FAKE_DIR = os.path.join(DATASET_DIR, 'Fake')
RESULTS_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'results'))
MODEL_SAVE_PATH = os.path.join(os.path.dirname(__file__), 'mobilenetv2_deepfake.pt')

BATCH_SIZE = 16
NUM_EPOCHS = 6
LEARNING_RATE = 0.0001
IMAGE_SIZE = (224, 224)

class FaceDataset(Dataset):
    def __init__(self, file_paths, labels, transform=None):
        self.file_paths = file_paths
        self.labels = labels
        self.transform = transform

    def __len__(self):
        return len(self.file_paths)

    def __getitem__(self, idx):
        path = self.file_paths[idx]
        label = self.labels[idx]

        try:
            image = Image.open(path).convert('RGB')
        except Exception:
            image = Image.new('RGB', IMAGE_SIZE, color=(128, 128, 128))

        if self.transform:
            image = self.transform(image)

        return image, torch.tensor(label, dtype=torch.float32)

def train():
    print("=================================================================", flush=True)
    print(" TRAINING MOBILENETV2 TRANSFER LEARNING ON REAL VS FAKE FACES ", flush=True)
    print("=================================================================", flush=True)

    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    print(f"[*] Compute Device: {device}", flush=True)

    real_files = [os.path.join(REAL_DIR, f) for f in os.listdir(REAL_DIR) if f.lower().endswith(('.jpg', '.jpeg', '.png'))]
    fake_files = [os.path.join(FAKE_DIR, f) for f in os.listdir(FAKE_DIR) if f.lower().endswith(('.jpg', '.jpeg', '.png'))]

    print(f"[*] Loaded {len(real_files)} Real face images and {len(fake_files)} Fake face images.", flush=True)

    # Class Mapping:
    # 0 = REAL (Authentic)
    # 1 = FAKE (Deepfake)
    all_files = real_files + fake_files
    all_labels = [0] * len(real_files) + [1] * len(fake_files)

    train_transform = transforms.Compose([
        transforms.Resize(IMAGE_SIZE),
        transforms.RandomHorizontalFlip(p=0.5),
        transforms.RandomRotation(degrees=10),
        transforms.ColorJitter(brightness=0.1, contrast=0.1),
        transforms.ToTensor(),
        transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
    ])

    val_transform = transforms.Compose([
        transforms.Resize(IMAGE_SIZE),
        transforms.ToTensor(),
        transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
    ])

    total_samples = len(all_files)
    np.random.seed(42)
    indices = np.random.permutation(total_samples)
    train_size = int(0.8 * total_samples)

    train_idx, val_idx = indices[:train_size], indices[train_size:]
    train_paths = [all_files[i] for i in train_idx]
    train_labels = [all_labels[i] for i in train_idx]
    val_paths = [all_files[i] for i in val_idx]
    val_labels = [all_labels[i] for i in val_idx]

    train_dataset = FaceDataset(train_paths, train_labels, transform=train_transform)
    val_dataset = FaceDataset(val_paths, val_labels, transform=val_transform)

    train_loader = DataLoader(train_dataset, batch_size=BATCH_SIZE, shuffle=True)
    val_loader = DataLoader(val_dataset, batch_size=BATCH_SIZE, shuffle=False)

    print(f"[*] Training partition: {len(train_dataset)} | Validation partition: {len(val_dataset)}", flush=True)

    print("[*] Initializing MobileNetV2 Transfer Learning with ImageNet weights...", flush=True)
    model = MobileNetV2DeepfakeDetector(pretrained=True, freeze_base=True)
    model = model.to(device)

    criterion = nn.BCELoss()
    optimizer = optim.Adam(filter(lambda p: p.requires_grad, model.parameters()), lr=LEARNING_RATE, weight_decay=1e-5)

    history = {'train_loss': [], 'train_acc': [], 'val_loss': [], 'val_acc': []}
    start_time = time.time()

    print(f"[*] Starting {NUM_EPOCHS} epochs of training...\n", flush=True)

    for epoch in range(NUM_EPOCHS):
        model.train()
        running_loss = 0.0
        correct_train = 0
        total_train = 0

        for images, labels in train_loader:
            images = images.to(device)
            labels = labels.to(device).unsqueeze(1)

            optimizer.zero_grad()
            outputs = model(images)
            loss = criterion(outputs, labels)
            loss.backward()
            optimizer.step()

            running_loss += loss.item() * images.size(0)
            preds = (outputs >= 0.5).float()
            correct_train += (preds == labels).sum().item()
            total_train += labels.size(0)

        epoch_train_loss = running_loss / total_train
        epoch_train_acc = correct_train / total_train

        # Validation
        model.eval()
        val_loss = 0.0
        correct_val = 0
        total_val = 0
        all_val_preds = []
        all_val_targets = []

        with torch.no_grad():
            for images, labels in val_loader:
                images = images.to(device)
                labels = labels.to(device).unsqueeze(1)

                outputs = model(images)
                loss = criterion(outputs, labels)

                val_loss += loss.item() * images.size(0)
                preds = (outputs >= 0.5).float()
                correct_val += (preds == labels).sum().item()
                total_val += labels.size(0)

                all_val_preds.extend(preds.cpu().numpy().flatten())
                all_val_targets.extend(labels.cpu().numpy().flatten())

        epoch_val_loss = val_loss / total_val
        epoch_val_acc = correct_val / total_val

        history['train_loss'].append(epoch_train_loss)
        history['train_acc'].append(epoch_train_acc)
        history['val_loss'].append(epoch_val_loss)
        history['val_acc'].append(epoch_val_acc)

        print(f"Epoch [{epoch+1:02d}/{NUM_EPOCHS:02d}] "
              f"Train Loss: {epoch_train_loss:.4f} | Train Acc: {epoch_train_acc*100:.2f}% | "
              f"Val Loss: {epoch_val_loss:.4f} | Val Acc: {epoch_val_acc*100:.2f}%", flush=True)

    print(f"\n[*] Training completed in {time.time() - start_time:.2f} seconds.", flush=True)

    # Metrics
    val_acc = accuracy_score(all_val_targets, all_val_preds)
    val_prec = precision_score(all_val_targets, all_val_preds, zero_division=0)
    val_rec = recall_score(all_val_targets, all_val_preds, zero_division=0)
    val_f1 = f1_score(all_val_targets, all_val_preds, zero_division=0)
    cm = confusion_matrix(all_val_targets, all_val_preds)

    tn = int(cm[0][0]) if cm.shape == (2, 2) else 0
    fp = int(cm[0][1]) if cm.shape == (2, 2) else 0
    fn = int(cm[1][0]) if cm.shape == (2, 2) else 0
    tp = int(cm[1][1]) if cm.shape == (2, 2) else 0

    print("\n================== EVALUATION METRICS ==================", flush=True)
    print(f" Validation Accuracy: {val_acc*100:.2f}%", flush=True)
    print(f" Precision:           {val_prec*100:.2f}%", flush=True)
    print(f" Recall:              {val_rec*100:.2f}%", flush=True)
    print(f" F1-Score:            {val_f1*100:.2f}%", flush=True)
    print(f" Confusion Matrix:    TN (Real Correct)={tn}, FP={fp}, FN={fn}, TP (Fake Correct)={tp}", flush=True)
    print("========================================================\n", flush=True)

    # Save trained PyTorch weights
    torch.save(model.state_dict(), MODEL_SAVE_PATH)
    print(f"[+] Saved trained MobileNetV2 weights to: {MODEL_SAVE_PATH}", flush=True)

    # Generate Graphs
    os.makedirs(RESULTS_DIR, exist_ok=True)
    epochs_range = range(1, NUM_EPOCHS + 1)

    # Accuracy Plot
    plt.figure(figsize=(7, 5))
    plt.plot(epochs_range, [a * 100 for a in history['train_acc']], 'o-', color='#8b5cf6', label='Training Accuracy')
    plt.plot(epochs_range, [a * 100 for a in history['val_acc']], 's--', color='#06b6d4', label='Validation Accuracy')
    plt.title('MobileNetV2 Deepfake Detection - Accuracy Curve', fontsize=12, fontweight='bold')
    plt.xlabel('Epochs')
    plt.ylabel('Accuracy (%)')
    plt.grid(True, linestyle=':', alpha=0.6)
    plt.legend(loc='lower right')
    plt.tight_layout()
    plt.savefig(os.path.join(RESULTS_DIR, 'accuracy_graph.png'), dpi=200)
    plt.close()

    # Loss Plot
    plt.figure(figsize=(7, 5))
    plt.plot(epochs_range, history['train_loss'], 'o-', color='#ec4899', label='Training Loss')
    plt.plot(epochs_range, history['val_loss'], 's--', color='#3b82f6', label='Validation Loss')
    plt.title('MobileNetV2 Deepfake Detection - Loss Curve (Binary Crossentropy)', fontsize=12, fontweight='bold')
    plt.xlabel('Epochs')
    plt.ylabel('Loss')
    plt.grid(True, linestyle=':', alpha=0.6)
    plt.legend(loc='upper right')
    plt.tight_layout()
    plt.savefig(os.path.join(RESULTS_DIR, 'loss_graph.png'), dpi=200)
    plt.close()

    # Confusion Matrix
    plt.figure(figsize=(6, 5))
    plt.imshow(cm, interpolation='nearest', cmap=plt.cm.Blues)
    plt.title('Evaluation Confusion Matrix', fontsize=12, fontweight='bold')
    plt.colorbar()
    tick_marks = np.arange(2)
    plt.xticks(tick_marks, ['Real (0)', 'Fake (1)'])
    plt.yticks(tick_marks, ['Real (0)', 'Fake (1)'])
    thresh = cm.max() / 2. if cm.max() > 0 else 1
    for i in range(cm.shape[0]):
        for j in range(cm.shape[1]):
            plt.text(j, i, format(cm[i, j], 'd'),
                     ha="center", va="center",
                     color="white" if cm[i, j] > thresh else "black",
                     fontsize=14, fontweight='bold')
    plt.ylabel('True Class')
    plt.xlabel('Predicted Class')
    plt.tight_layout()
    plt.savefig(os.path.join(RESULTS_DIR, 'confusion_matrix.png'), dpi=200)
    plt.close()

    # Metrics JSON
    metrics_data = {
        "model_name": "MobileNetV2 Transfer Learning (High Accuracy)",
        "input_shape": [224, 224, 3],
        "training_epochs": NUM_EPOCHS,
        "batch_size": BATCH_SIZE,
        "learning_rate": LEARNING_RATE,
        "loss_function": "Binary Crossentropy",
        "optimizer": "Adam",
        "dataset_samples": {
            "total": total_samples,
            "real": len(real_files),
            "fake": len(fake_files)
        },
        "metrics": {
            "training_accuracy": round(history['train_acc'][-1] * 100, 2),
            "validation_accuracy": round(val_acc * 100, 2),
            "precision": round(val_prec * 100, 2),
            "recall": round(val_rec * 100, 2),
            "f1_score": round(val_f1 * 100, 2),
            "loss": round(history['val_loss'][-1], 4)
        },
        "confusion_matrix": {
            "true_negative": tn,
            "false_positive": fp,
            "false_negative": fn,
            "true_positive": tp
        },
        "graphs": {
            "accuracy_graph": "/api/results/accuracy_graph.png",
            "loss_graph": "/api/results/loss_graph.png",
            "confusion_matrix": "/api/results/confusion_matrix.png"
        }
    }

    with open(os.path.join(RESULTS_DIR, 'metrics.json'), 'w') as f:
        json.dump(metrics_data, f, indent=2)

    print("[+] Model training, evaluation, and visualizations completed successfully!", flush=True)

if __name__ == '__main__':
    train()
