# System Architecture & Technical Trade-offs

## 1. Computer Vision vs Active Beacon Tracking

| Strategy | Pros | Cons | Recommendation |
| :--- | :--- | :--- | :--- |
| **Option A: AI / Computer Vision (YOLOv8-pose / MediaPipe)** | No wearable tags required; tracks body pose/centroid directly; works with any phone camera. | Needs line-of-sight; computational power required for high FPS tracking. | **Primary Choice (Best user experience)** |
| **Option B: Active Wearable Tag (UWB / IR Beacon)** | High accuracy; works through visual obstructions/costumes. | Requires wearing hardware tags; UWB receiver array is expensive/complex. | Fallback / V2 evaluation |

---

## 2. Platform Mechanics: Pan-Tilt vs Mobile Base

| Form Factor | Complexity | Safety | Smoothness | Suitability for Dance |
| :--- | :--- | :--- | :--- | :--- |
| **Stationary Tripod Mount (Pan / Tilt)** | Low | High (Zero risk of tripping dancers) | Extremely smooth with TMC2209 steppers | **Recommended** |
| **Mobile Wheeled Platform (Rover)** | High | Low (Moving hazard on dance floor) | Prone to floor bumps & inertia | Not recommended for dance studio |

---

## 3. Communication Protocols

- **Phone App to Controller**:
  - **Option 1: Bluetooth Low Energy (BLE)** - Low latency, wireless, easy setup.
  - **Option 2: USB Serial (WebUSB / OTG)** - Wired reliability, zero wireless dropouts.
  - **Option 3: Local WebSocket (Wi-Fi AP on ESP32)** - Allows web UI on phone without native app installation.

---

## 4. Control Loop Architecture

- **Predictive PID Loop**: Smooth motion smoothing algorithm (Proportional-Integral-Derivative filter) on motor pan velocity to prevent jerky camera motion during dance turns or quick steps.
- **Deadband Zone**: A centered threshold box where minor head/shoulder movements do not trigger motor steps to prevent camera jitter.
