# EPIC 3: Vision Tracking Software

## Tickets

### [SW-01] Camera Feed & Pose Estimation Pipeline [DONE]
- **Goal**: Build web app (HTML5 / MediaPipe Pose) to run pose estimation on live camera video stream.
- **Deliverable**: Real-time skeleton tracking identifying body center of gravity.
- **Status**: DONE

### [SW-02] Target Selection & Couple Tracking Logic [IN PROGRESS]
- **Goal**: Implement multi-person tracking logic so that when two dancers are in frame, the center point between them is computed as the tracking target.
- **Deliverable**: Target centroid calculation `(target_x, target_y)` relative to video frame center with EMA smoothing filter.
- **Status**: IN PROGRESS

### [SW-03] Transmitter Module (WebSockets / WebBluetooth)
- **Goal**: Send normalized error offsets `dx = target_x - center_x` to the ESP32 via WebSocket or WebBluetooth.
- **Deliverable**: Low-latency coordinate stream (> 30 Hz update rate).
- **Status**: TODO

### [SW-04] Video Recording & Storage Module (MediaRecorder) [DONE]
- **Goal**: Implement HTML5 `MediaRecorder` API to capture high-definition video during tracking and save/download `.mp4` / `.webm` files directly to device storage.
- **Deliverable**: Start/Stop recording toggle button with instant video file download/save.
- **Status**: DONE
