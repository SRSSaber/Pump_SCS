---

1️⃣ Pump Controller PRD.md

# Product Requirements Document (PRD)
# Smart Agricultural Pump Controller

## Product Name
Smart Agricultural Pump Controller

## Product Category
IoT / GSM Agricultural Automation System

## Hardware Platform
LILYGO TTGO T-Call V1.4  
ESP32 + SIM800L GSM module

## Primary Power
5V DC supply

## Connectivity
Hybrid System

- GSM (always active)
- WiFi (optional when available)
- Local Web Dashboard

---

# 1. Product Overview

The Smart Agricultural Pump Controller is an IoT-enabled control system designed to operate agricultural water pumps remotely using GSM calls, SMS commands, or a local web interface.

The system is intended for farms, boreholes, irrigation systems, and industrial pumping installations where remote control, automation, and safety protections are required.

The device integrates an ESP32 microcontroller with a SIM800L GSM module and supports configuration through a web-based interface while remaining fully functional via GSM in areas without internet connectivity.

---

# 2. Problem Statement

Farmers and operators often need to travel long distances to manually start or stop irrigation pumps.

Common problems include:

- Lack of remote pump control
- Pump damage due to dry-run conditions
- Power failure unnoticed
- Inefficient irrigation scheduling
- No monitoring of pump status

This system solves these problems through remote GSM control and intelligent automation.

---

# 3. Product Goals

## Primary Goals

- Enable remote pump control using phone calls
- Provide configurable irrigation automation
- Prevent pump damage through safety protections
- Alert users of power loss or system faults

## Secondary Goals

- Provide an easy configuration interface
- Allow full parameter customization
- Ensure reliable operation in rural environments
- Support commercial and industrial installations

---

# 4. Target Users

| User Type | Description |
|-----------|-------------|
| Farmers | Control irrigation pumps remotely |
| Farm Technicians | Install and configure system |
| Industrial Operators | Control borehole or water pumps |
| Smart Agriculture Integrators | Deploy automated irrigation systems |

---

# 5. Functional Requirements

## 5.1 Pump Control

The system controls the pump through a relay connected to the electrical panel start input.

Two operating modes are supported.

### Pulse Mode (Push Button)

Relay activates for a configurable pulse duration.

Example:

Pump start command triggers a pulse between 100 ms and 5 seconds.

### Maintained Mode (Selector Switch)

Relay state determines pump state.

Relay ON → Pump ON  
Relay OFF → Pump OFF

---

## 5.2 GSM Call Control

Users can control the pump using phone calls.

The system performs:

1. Incoming call detection
2. Caller ID verification
3. Authorization check
4. Command execution

Supported behaviors:

- Toggle pump state
- Turn pump ON
- Turn pump OFF

---

## 5.3 Authorized Numbers

System supports up to:

Maximum authorized numbers: **5**

Only authorized numbers can control the pump.

Unauthorized calls are ignored.

---

## 5.4 Callback Confirmation

After accepting a command, the system can optionally perform a callback.

Configurable parameters:

- Callback duration
- Enable/disable callback

Default behavior:

Call user back for 5 seconds then disconnect.

---

## 5.5 Power Loss Detection

The system monitors main power.

When power loss occurs:

- Device switches to battery detection
- System performs missed-call alert (10 seconds)

Optional:

SMS alert message.

---

## 5.6 Automation Logic

The system includes configurable irrigation automation.

Supported automation features:

- Irrigation scheduling
- Soil moisture threshold
- Maximum pump runtime protection
- Dry-run timeout protection
- Retry attempts
- Auto restart after fault

---

# 6. System Settings

All settings must be configurable via web dashboard.

## Pump Settings

- Command mode
- Pulse duration
- Maximum runtime

## GSM Settings

- Authorized numbers list
- Call detection delay
- Call rejection timing
- Callback duration
- SMS templates

## Automation Settings

- Irrigation schedule
- Soil moisture threshold
- Retry attempts
- Auto restart behavior

---

# 7. Monitoring

System provides real-time monitoring of:

- Pump state
- GSM signal strength
- Automation status
- Power status
- Runtime timer

---

# 8. Non-Functional Requirements

## Reliability

System must operate continuously 24/7.

## Connectivity

GSM control must function even if WiFi is unavailable.

## Configuration Persistence

All parameters stored in ESP32 non-volatile storage.

## Response Time

Call detection and response < 5 seconds.

---

# 9. System Constraints

- Relay-based pump control only
- Maximum 5 authorized numbers
- SIM800L GSM module required
- Requires stable 5V power supply

---

# 10. Success Metrics

- Reduced need for manual pump operation
- Improved irrigation automation
- Reduced pump damage incidents
- Increased operational efficiency

---

# 11. Future Enhancements

Planned future improvements:

- Cloud monitoring
- Mobile application
- Multi-pump control
- Water usage analytics
- OTA firmware updates


---