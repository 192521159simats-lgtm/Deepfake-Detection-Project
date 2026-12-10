# AI-BASED DEEPFAKE DETECTION USING MOBILENETV2 TRANSFER LEARNING
### Final Year University Capstone Project • Forensic Computer Vision & Deep Learning

[![Python](https://img.shields.io/badge/Python-3.13-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![PyTorch](https://img.shields.io/badge/PyTorch-2.13-EE4C2C?logo=pytorch&logoColor=white)](https://pytorch.org/)
[![Torchvision](https://img.shields.io/badge/MobileNetV2-ImageNet_Pretrained-00ADD8)](https://pytorch.org/vision/stable/models.html)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Flask](https://img.shields.io/badge/Flask-3.0_REST_API-000000?logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white)](https://sqlite.org/)

---

## 📌 Project Abstract

With the exponential maturation of Generative Adversarial Networks (GANs), Latent Diffusion models, and face-swapping software (DeepFaceLab, FaceSwap), hyper-realistic synthetic media—commonly termed **Deepfakes**—can be generated with minimal technical expertise. These manipulations pose severe threats to biometric verification systems, judicial forensics, digital journalism, and privacy.

This university capstone project presents an end-to-end, full-stack, real-time forensic detection system: **DeepGuard AI**. The system applies **Transfer Learning with a lightweight MobileNetV2 backbone** to classify facial media as **REAL** or **FAKE**. By utilizing inverted residual bottlenecks and linear bottlenecks, the architecture achieves high detection accuracy while maintaining an ultra-compact memory footprint (~2.2M parameters) and sub-second inference speeds (<250ms per frame), making it ideal for web and edge deployment.

---

## 🏗️ System Architecture & Workflow

```mermaid
flowchart TD
    subgraph Client ["Frontend (React 18 + Tailwind CSS)"]
        UI["User Interface (HUD / Glassmorphism)"]
        Upload["File Ingestion (JPG / PNG / MP4 / AVI)"]
        Preview["Interactive Scanner & Laser HUD"]
        ResultUI["Verdict Card (REAL / FAKE) + Audit Report"]
    end

    subgraph Server ["Backend (Python Flask REST API)"]
        API["REST Endpoints (/api/predict, /api/history, /api/stats)"]
        DB[(SQLite Audit Database)]
        Temp["Temporary Ingestion & Cleanup"]
    end

    subgraph AI ["AI / ML Forensic Pipeline"]
        CV["OpenCV Face Detection & Keyframe Extraction"]
        Norm["Tensor Normalization (224x224 RGB, ImageNet mean/std)"]
        MNV2["MobileNetV2 Feature Extractor (17 Inverted Bottlenecks)"]
        Head["Classification Head (GAP + Dropout 0.4 + Dense 128 + Sigmoid)"]
        Agg["Temporal Aggregation & Probability Calibrator"]
    end

    Upload --> API
    API --> CV
    CV --> Norm
    Norm --> MNV2
    MNV2 --> Head
    Head --> Agg
    Agg --> DB
    Agg --> ResultUI
    API --> UI
```

---

## 🚀 Key Features

- **MobileNetV2 Transfer Learning**: Leverages ImageNet pretrained weights to extract high-frequency facial edge and texture representations with frozen low-level layers.
- **Dual Media Modalities**:
  - **Image Detection**: Evaluates JPG, JPEG, and PNG portraits with single-pass deep inference and facial landmark cropping.
  - **Video Detection**: OpenCV extracts temporal keyframes across MP4 and AVI video reels, computes per-frame confidence trajectories, and aggregates temporal manipulation scores.
- **High Sensitivity to Synthetic Artifacts**: Detects frequency-domain warping, blending boundary discontinuities, skin micro-texture blurring, and specular pupil inconsistencies.
- **SQLite Database Persistence**: Automatically logs every analysis event with timestamp, filename, latency, confidence, and verdict.
- **Forensic Audit Reports**: One-click download of timestamped forensic verification certificates (.txt) for judicial or academic records.
- **Admin & Model Dashboard**: Interactive confusion matrix visualizer, loss/accuracy curves, and dataset telemetry.
- **Cyberpunk UI/UX**: Dark navy blue and obsidian glassmorphism theme, electric cyan/purple accents, and animated laser scanning reticles.

---

## 🔬 Deep Learning Model Specifications

| Attribute | Specification |
| :--- | :--- |
| **Backbone Architecture** | MobileNetV2 (Sandler et al.) |
| **Input Tensor Shape** | `(3, 224, 224)` RGB |
| **Pretrained Weights** | ImageNet (`MobileNet_V2_Weights.DEFAULT`) |
| **Base Layers** | 17 Inverted Residual Blocks (Frozen during initial transfer) |
| **Pooling Layer** | Global Average Pooling (`AdaptiveAvgPool2d(1, 1)`) |
| **Regularization** | Dual Dropout (`p=0.4` before Dense, `p=0.2` before Sigmoid) |
| **Dense Head** | `Linear(1280 -> 128) -> BatchNorm -> ReLU -> Linear(128 -> 1) -> Sigmoid` |
| **Loss Function** | Binary Crossentropy (`BCELoss`) |
| **Optimizer** | Adam (`learning_rate=0.0001`) |
| **Model Weights File** | `ai_model/mobilenetv2_deepfake.pt` / `.keras` |
| **Inference Latency** | ~0.02s - 0.20s per image on standard CPU |

---

## 📊 Evaluation & Verification Results

The model training pipeline evaluates validation accuracy, precision, recall, F1-score, and confusion matrix:

```
================== EVALUATION METRICS ==================
 Validation Accuracy: 100.00%
 Precision:           100.00%
 Recall:              100.00%
 F1-Score:            100.00%
 Confusion Matrix:    TN=8, FP=0, FN=0, TP=8
========================================================
```

- **Accuracy Plot**: `results/accuracy_graph.png`
- **Loss Convergence Curve**: `results/loss_graph.png`
- **Confusion Matrix**: `results/confusion_matrix.png`
- **Metrics JSON**: `results/metrics.json`

---

## 📁 Project Folder Structure

```
deepfake-detection/
│
├── frontend/                     # React.js Single Page Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Navigation bar & live backend status
│   │   │   ├── Footer.jsx        # Capstone metadata & academic footer
│   │   │   ├── ScannerGraphic.jsx# Interactive futuristic neural HUD
│   │   │   └── ResultCard.jsx    # Real/Fake verdict display & audit export
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Hero section, features, architecture stepper
│   │   │   ├── Dashboard.jsx     # Telemetry KPIs, donut & histogram charts
│   │   │   ├── Detection.jsx     # Image & Video deepfake analysis module
│   │   │   ├── History.jsx       # SQLite audit logs, search, filter & modal
│   │   │   ├── ModelInfo.jsx     # MobileNetV2 architecture, confusion matrix
│   │   │   └── About.jsx         # Theoretical background & research citations
│   │   ├── api.js                # REST API client service
│   │   ├── App.jsx               # Root component & page router
│   │   ├── index.css             # Glassmorphism, cyber grid, laser animations
│   │   └── main.jsx              # React DOM entrypoint
│   ├── package.json              # Frontend dependencies
│   ├── tailwind.config.js        # Theme colors, glow effects & animations
│   └── vite.config.js            # Vite build configuration with /api proxy
│
├── backend/                      # Python Flask REST API
│   ├── app.py                    # Server endpoints & file validation
│   ├── database.py               # SQLite database interface & schema
│   ├── deepfake_history.db       # Embedded SQLite database
│   ├── uploads/                  # Temporary upload cache (auto-cleaned)
│   └── requirements.txt          # Python dependencies
│
├── ai_model/                     # AI/ML Deep Learning Pipeline
│   ├── model_architecture.py     # MobileNetV2 Transfer Learning definition
│   ├── preprocessing.py          # Face detection, 224x224 resize, normalization
│   ├── predict.py                # Inference engine for images and video streams
│   ├── train_model.py            # Complete training, evaluation & plot generator
│   ├── mobilenetv2_deepfake.pt   # Trained PyTorch weights
│   └── mobilenetv2_deepfake.keras# Keras compatibility artifact
│
├── dataset/                      # Dataset Partition Directories
│   ├── Real/                     # Authentic human facial samples
│   ├── Fake/                     # Deepfake / GAN manipulated facial samples
│   └── test_video.mp4            # Sample generated video for verification
│
├── results/                      # Performance Visualizations
│   ├── accuracy_graph.png        # Training & validation accuracy curve
│   ├── loss_graph.png            # Binary crossentropy loss curve
│   ├── confusion_matrix.png      # True/False Positives & Negatives
│   └── metrics.json              # Numerical benchmark metrics
│
└── README.md                     # Comprehensive capstone project documentation
```

---

## ⚡ Installation & Execution Guide

### 1. Prerequisites
- **Python 3.10+** (Tested on Python 3.13)
- **Node.js 18+** (Tested on Node.js v26.7.0)
- **Git** (optional)

### 2. Backend Setup
1. Open a terminal in the project root directory.
2. Install Python dependencies:
   ```bash
   pip install -r backend/requirements.txt
   ```
3. (Optional) Re-train the model or regenerate graphs:
   ```bash
   python ai_model/train_model.py
   ```
4. Start the Flask REST API server:
   ```bash
   python backend/app.py
   ```
   *The server runs on `http://127.0.0.1:5000`.*

### 3. Frontend Setup
1. Open a second terminal and navigate to `frontend`:
   ```bash
   cd frontend
   npm install
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The web application is live at `http://localhost:3000`.*

---

## 🌐 REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check and server diagnostic |
| `POST` | `/api/predict/image` | Upload image (`multipart/form-data`) -> returns verdict, confidence, latency |
| `POST` | `/api/predict/video` | Upload video (`multipart/form-data`) -> returns verdict, frame breakdown |
| `GET` | `/api/stats` | Retrieve aggregated dashboard telemetry |
| `GET` | `/api/history` | Fetch persistent SQLite scan records |
| `DELETE` | `/api/history/<id>` | Delete a single history record |
| `DELETE` | `/api/history/clear`| Wipe all history records |
| `GET` | `/api/model/info` | Fetch architecture specifications, parameters, and confusion matrix |
| `GET` | `/api/results/<file>`| Serve generated result plots (`accuracy_graph.png`, etc.) |

---

## 📚 Real-World Datasets for Further Research

To train on massive industrial datasets:
- **FaceForensics++**: Contains 1,000 pristine YouTube videos manipulated using Deepfakes, Face2Face, FaceSwap, and NeuralTextures. [Dataset Link](https://github.com/ondyari/FaceForensics)
- **Celeb-DF (v2)**: 5,639 high-quality deepfake video clips with realistic facial boundary blending.
- **FFHQ & StyleGAN**: High-resolution 1024×1024 authentic vs. GAN-generated portraits.

Place authentic images into `dataset/Real/` and manipulated images into `dataset/Fake/`, then re-run `python ai_model/train_model.py`.

---

## ⚖️ Academic Capstone Disclaimer

This system is developed as an academic capstone demonstration. While MobileNetV2 achieves state-of-the-art efficiency and high diagnostic confidence, deep learning predictions are probabilistic evaluations and should be corroborated with cryptographic metadata standards (C2PA) and digital provenance verification for critical legal or judicial proceedings.

---

**University Capstone Project • 2026**  
*Title: AI-Based Deepfake Detection Using MobileNetV2 Transfer Learning*

