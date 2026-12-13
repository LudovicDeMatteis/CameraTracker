# Bill of Materials (Equipment List)

Below is the complete equipment list required to build the **CameraTracker** pan/tilt smartphone platform.

---

## 🛠️ Stack 1: Recommended Setup (ESP32 + TMC2209 Silent Steppers + Smartphone)

| Item | Description / Spec | Est. Price (USD) | Purpose / Notes |
| :--- | :--- | :--- | :--- |
| **Microcontroller** | ESP32 Development Board (ESP-WROOM-32, Type-C) | ~$5 - $8 | Brain of motor control; Bluetooth & Wi-Fi capable. |
| **Pan Motor** | NEMA 17 Stepper Motor (1.7A, 42x40mm) | ~$10 - $14 | Rotates base 360° smoothly. |
| **Tilt Motor** | NEMA 17 Stepper Motor or DS3218 20kg Servo | ~$8 - $14 | Pitch control for height / distance adjustments. |
| **Motor Drivers** | 2x TMC2209 SilentStepStick Drivers | ~$8 - $12 | StealthChop silent motor driving (eliminates motor buzz while recording audio). |
| **Expansion / Shield** | CNC Shield V3 or Custom Breadboard / PCB | ~$4 - $10 | Wiring breakout for ESP32 & drivers. |
| **Power Supply** | 12V 3A - 5A DC Power Adapter | ~$10 - $15 | Powers stepper motors. |
| **Step-Down Converter** | LM2596 or MP1584 Buck Converter (12V -> 5V) | ~$2 - $4 | Powers ESP32 safely from 12V supply. |
| **Mechanical Frame** | 3D Printed Pan-Tilt Mount (PLA/PETG) OR Metal Pan/Tilt Kit | ~$10 - $25 | Holds phone, motors, and bearings. |
| **Bearings & Hardware** | 1x 608ZZ Thrust / Ball Bearing + M3/M4 Screws & Nuts | ~$5 - $8 | Takes mechanical weight load off motor shaft for smooth pan. |
| **Phone Clamp** | Metal Phone Mount with 1/4" Thread & Cold Shoe | ~$8 - $12 | Securely grips smartphone on top plate. |
| **Tripod** | Standard Heavy Duty Light Stand or Camera Tripod | ~$20 - $35 | Elevates camera mount to chest/eye level (1.5m - 2m). |

**Total Estimated Hardware Cost (Stack 1):** ~$80 - $140 USD

---

## 🛠️ Stack 2: Alternative Setup (Raspberry Pi 4/5 + Servo Driver + Web Camera)

| Item | Description / Spec | Est. Price (USD) | Purpose / Notes |
| :--- | :--- | :--- | :--- |
| **Single Board Computer** | Raspberry Pi 4 (4GB) or Raspberry Pi 5 | ~$55 - $80 | Runs OpenCV vision model & drives motors locally. |
| **Servo Driver** | PCA9685 16-Channel 12-bit PWM I2C Board | ~$5 - $8 | Smooth PWM control for servo pan-tilt. |
| **Servos** | 2x DS3218 20KG High Torque Digital Servos | ~$18 - $25 | 180° pan / tilt motion. |
| **Camera** | Raspberry Pi Camera Module v3 (Wide Angle) | ~$25 - $35 | Visual feedback directly to RPi. |
| **Power Supply** | 5V 5A USB-C Power Supply | ~$12 - $15 | Powers Raspberry Pi & servos. |

---

## 🧰 Tools Required for Assembly
- Soldering iron + solder (for pin headers if needed)
- Wire stripper & jumper wires (Dupont female-to-female and male-to-female)
- Screwdriver set (Hex 2.0mm, 2.5mm, 3.0mm, Phillips)
- Multimeter (to set TMC2209 Vref voltage)
- 3D Printer access (optional, if printing chassis locally; otherwise order off-the-shelf bracket kit or online 3D print service).
