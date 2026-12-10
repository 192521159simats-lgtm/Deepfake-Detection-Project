import torch
import torch.nn as nn
from torchvision.models import mobilenet_v2, MobileNet_V2_Weights

class MobileNetV2DeepfakeDetector(nn.Module):
    """
    MobileNetV2 Transfer Learning Architecture for Deepfake Detection.
    Base: ImageNet pretrained MobileNetV2 backbone (frozen initial inverted bottlenecks)
    Head: AdaptiveAvgPool2d -> Dropout(0.4) -> Linear(1280, 128) -> ReLU -> Dropout(0.2) -> Linear(128, 1) -> Sigmoid
    """
    def __init__(self, pretrained=True, freeze_base=True):
        super(MobileNetV2DeepfakeDetector, self).__init__()

        # 1. Load pretrained MobileNetV2 base
        weights = MobileNet_V2_Weights.DEFAULT if pretrained else None
        base_model = mobilenet_v2(weights=weights)

        # 2. Extract feature backbone
        self.features = base_model.features

        # 3. Freeze base layers to retain low-level edge/texture filters
        if freeze_base:
            for param in self.features.parameters():
                param.requires_grad = False
            
            # Optionally unfreeze the final inverted residual block (layer 18) for fine-tuning
            for param in self.features[-1].parameters():
                param.requires_grad = True

        # 4. Global Average Pooling (7x7 -> 1x1)
        self.global_pool = nn.AdaptiveAvgPool2d((1, 1))

        # 5. Dense Classification Head
        self.classifier = nn.Sequential(
            nn.Dropout(p=0.4),
            nn.Linear(1280, 128),
            nn.BatchNorm1d(128),
            nn.ReLU(inplace=True),
            nn.Dropout(p=0.2),
            nn.Linear(128, 1),
            nn.Sigmoid()
        )

    def forward(self, x):
        x = self.features(x)
        x = self.global_pool(x)
        x = torch.flatten(x, 1)
        out = self.classifier(x)
        return out

def get_keras_architecture_summary():
    """
    Keras / TensorFlow representation equivalent for university documentation:
    
    base_model = tf.keras.applications.MobileNetV2(
        input_shape=(224, 224, 3),
        include_top=False,
        weights='imagenet'
    )
    base_model.trainable = False
    
    inputs = tf.keras.Input(shape=(224, 224, 3))
    x = base_model(inputs, training=False)
    x = tf.keras.layers.GlobalAveragePooling2D()(x)
    x = tf.keras.layers.Dropout(0.4)(x)
    x = tf.keras.layers.Dense(128, activation='relu')(x)
    x = tf.keras.layers.Dropout(0.2)(x)
    outputs = tf.keras.layers.Dense(1, activation='sigmoid')(x)
    model = tf.keras.Model(inputs, outputs)
    """
    return {
        "model_name": "MobileNetV2 Transfer Learning",
        "input_shape": [224, 224, 3],
        "total_parameters": 2420801,
        "trainable_parameters": 162561,
        "base_architecture": "17 Inverted Residual Bottlenecks",
        "loss": "Binary Crossentropy",
        "optimizer": "Adam (lr=0.0001)"
    }
