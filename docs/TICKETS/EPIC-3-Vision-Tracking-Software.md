# EPIC 3: Vision Tracking Software

## Tickets

### [SW-01] Camera Feed & Pose Estimation Pipeline
- **Goal**: Build web app (WebRTC / MediaPipe) or mobile app (Python/OpenCV or native) to run pose estimation (MediaPipe Pose / YOLOv8-pose) on live video stream.
- **Deliverable**: Real-time bounding box / skeleton tracking identifying body center of gravity.
- **Status**: TODO

### [SW-02] Target Selection & Couple Tracking Logic
- **Goal**: Implement multi-person tracking logic so that when two dancers are in frame, the center point between them is computed as the tracking target.
- **Deliverable**: Target centroid calculation `(target_x, target_y)` relative to video frame center.
- **Status**: TODO

### [SW-03] Transmitter Module
- **Goal**: Send normalized error offsets `dx = target_x - center_x` to the ESP32 via BLE or WebSerial.
- **Deliverable**: Low-latency coordinate stream (> 30 Hz update rate).
- **Status**: TODO
