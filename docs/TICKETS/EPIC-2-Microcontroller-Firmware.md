# EPIC 2: Microcontroller Firmware (ESP32 / Arduino)

## Tickets

### [FW-01] Basic Motor Motion & Driver Interface
- **Goal**: Write ESP32 C++/Arduino firmware to drive STEP/DIR signals to TMC2209/A4988 motor drivers.
- **Deliverable**: Tested pan/tilt motor rotation routines with acceleration profiles (AccelStepper library).
- **Status**: TODO

### [FW-02] Communication Interface (BLE / Serial / Wi-Fi)
- **Goal**: Implement protocol parser (JSON or binary packet format over BLE/Serial) to receive target coordinates `(pan_delta, tilt_delta)` from tracking software.
- **Deliverable**: Reliable command reception and execution on ESP32.
- **Status**: TODO

### [FW-03] PID Controller & Motion Smoothing
- **Goal**: Implement Proportional-Integral-Derivative (PID) loop and deadband filtering on incoming coordinates to prevent sudden jerky movements during fast dance spins.
- **Deliverable**: Smooth motor pan/tilt velocity response.
- **Status**: TODO
