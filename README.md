# CameraTracker

Autonomous target-tracking camera mount designed for filming ballroom dance and movement sports.

## 🎯 Project Overview
CameraTracker is an automated hardware + software tracking platform. The camera (e.g. a smartphone mounted on a motorized pan/tilt platform) tracks the position of dancers/athletes in a room and smoothly follows their motion to keep them centered in frame.

---

## 🏗️ Architecture Summary (Proposed)

```
       ┌────────────────────────┐
       │   Smartphone Camera    │
       │   (Video Capture + AI) │
       └───────────┬────────────┘
                   │  BLE / Wi-Fi / Serial
                   ▼
       ┌────────────────────────┐
       │  ESP32 Controller      │
       │  (PID & Stepper Logic) │
       └───────────┬────────────┘
                   │  STEP / DIR
                   ▼
       ┌────────────────────────┐
       │ TMC2209 Silent Drivers │
       └───────────┬────────────┘
                   │  Current
                   ▼
       ┌────────────────────────┐
       │ Pan / Tilt Steppers    │
       └────────────────────────┘
```

---

## 📚 Project Documentation & Tickets

- [Architecture & Design Options](docs/ARCHITECTURE.md)
- [Bill of Materials (Hardware Equipment List)](docs/HARDWARE_BOM.md)
- [Project Roadmap](ROADMAP.md)
- [Sprint / Work Tickets](docs/TICKETS/)

---

## 🚀 Quick Start
1. Review the [Hardware BOM](docs/HARDWARE_BOM.md) and select your target component stack.
2. Check [ROADMAP.md](ROADMAP.md) and start working through tickets in `docs/TICKETS/`.
