# Project Roadmap

```
Phase 1: Project Setup & Hardware Selection  [IN PROGRESS]
 ├── Clarify requirements & selecting microcontrollers / motors
 ├── Order BOM components & set up repository
 └── Build initial ticket tracker

Phase 2: Firmware & Motor Control Proof-of-Concept
 ├── Microcontroller firmware (ESP32 step/dir drive with TMC2209)
 ├── Serial/BLE Protocol implementation
 └── PID smoothing & deadband logic verification

Phase 3: Vision Tracking Software Development
 ├── Mobile / Web vision pipeline (MediaPipe Pose / YOLOv8)
 ├── Target selection (bounding box / center of gravity for couple)
 └── Real-time coordinate transmission to ESP32 over BLE / USB

Phase 4: Physical Mount Assembly & Mechanics
 ├── 3D Printing / Assembling pan-tilt mechanical frame
 ├── Mounting motors, bearings, and phone clamp
 └── Bench calibration & weight balancing

Phase 5: Field Testing & Tuning
 ├── Test tracking in ballroom studio environment
 ├── Tune PID response curves for acceleration / deceleration
 └── Final polish & user documentation
```
