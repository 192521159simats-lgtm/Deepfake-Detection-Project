import cv2
import numpy as np
import os
from PIL import Image

YUNET_MODEL_PATH = os.path.join(os.path.dirname(__file__), 'face_detection_yunet.onnx')
_detector = None

def get_face_detector():
    """Initializes YuNet DNN face detector."""
    global _detector
    if _detector is None and os.path.exists(YUNET_MODEL_PATH):
        try:
            # Initialize with default 300x300, resized dynamically per input image
            _detector = cv2.FaceDetectorYN_create(
                model=YUNET_MODEL_PATH,
                config="",
                input_size=(320, 320),
                score_threshold=0.6,
                nms_threshold=0.3,
                top_k=5000
            )
        except Exception as e:
            print(f"[YuNet] Could not initialize detector: {e}")
            _detector = None
    return _detector

def extract_face(image_bgr):
    """
    Detects and crops the primary face region with proportional padding using YuNet DNN.
    Falls back to center-weighted crop if no face is detected.
    """
    if image_bgr is None or image_bgr.size == 0:
        raise ValueError("Invalid or empty image provided.")

    h, w = image_bgr.shape[:2]
    detector = get_face_detector()

    if detector is not None:
        try:
            # Set input size matching the image dimensions
            detector.setInputSize((w, h))
            _, faces = detector.detect(image_bgr)

            if faces is not None and len(faces) > 0:
                # Sort by bounding box area (w * h) to pick largest/foreground face
                faces = sorted(faces, key=lambda f: f[2] * f[3], reverse=True)
                face = faces[0]
                fx, fy, fw, fh = int(face[0]), int(face[1]), int(face[2]), int(face[3])

                # Add 25% margin around the face to capture jawline, forehead, and hair boundaries
                pad_w = int(fw * 0.25)
                pad_h = int(fh * 0.25)

                x1 = max(0, fx - pad_w)
                y1 = max(0, fy - pad_h)
                x2 = min(w, fx + fw + pad_w)
                y2 = min(h, fy + fh + pad_h)

                crop = image_bgr[y1:y2, x1:x2]
                if crop.size > 0 and crop.shape[0] > 20 and crop.shape[1] > 20:
                    return crop
        except Exception as e:
            pass

    # High-accuracy fallback: Center crop
    crop_size = min(h, w)
    start_y = max(0, int((h - crop_size) / 2))
    start_x = max(0, int((w - crop_size) / 2))
    return image_bgr[start_y:start_y + crop_size, start_x:start_x + crop_size]

def preprocess_image(image_input, target_size=(224, 224)):
    """
    Takes image file path or BGR array, crops face, resizes to (224, 224),
    and converts to RGB float32 [0.0, 255.0] (matching Keras MobileNetV2 input).
    """
    if isinstance(image_input, str):
        img = cv2.imread(image_input)
        if img is None:
            raise ValueError(f"Unable to read image at path: {image_input}")
    else:
        img = image_input

    # 1. Extract Face
    face = extract_face(img)

    # 2. Resize to 224x224
    resized = cv2.resize(face, target_size, interpolation=cv2.INTER_LINEAR)

    # 3. Convert BGR to RGB
    rgb = cv2.cvtColor(resized, cv2.COLOR_BGR2RGB)

    return rgb.astype(np.float32)

def extract_video_frames(video_path, max_frames=30, target_size=(224, 224)):
    """
    Extracts evenly spaced frames from a video, crops faces, and resizes to 224x224 RGB.
    Returns: list of (224, 224, 3) numpy arrays, total_frames, fps, duration.
    """
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        raise ValueError(f"Cannot open video file: {video_path}")

    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    fps = cap.get(cv2.CAP_PROP_FPS) or 24.0
    duration = total_frames / fps if fps > 0 else 0

    if total_frames <= 0:
        cap.release()
        raise ValueError("Video contains no valid frames.")

    sample_count = min(max_frames, total_frames)
    frame_indices = np.linspace(0, total_frames - 1, num=sample_count, dtype=int)

    processed_frames = []
    current_frame_idx = 0
    sample_pointer = 0

    while cap.isOpened() and sample_pointer < len(frame_indices):
        ret, frame = cap.read()
        if not ret:
            break

        if current_frame_idx == frame_indices[sample_pointer]:
            try:
                rgb = preprocess_image(frame, target_size=target_size)
                processed_frames.append(rgb)
            except Exception:
                pass
            sample_pointer += 1

        current_frame_idx += 1

    cap.release()

    if len(processed_frames) == 0:
        raise ValueError("Failed to extract any valid frames from video.")

    return processed_frames, total_frames, fps, duration
