# 🌱 Smart Agricultural Pump Controller (ESP32 + GSM)

An industrial-grade IoT controller for agricultural water pumps using **ESP32 + SIM800L GSM**.

The system allows farmers and operators to **control irrigation pumps remotely via phone call, SMS, or a local web dashboard**, while also providing **automation, safety protections, and power-loss alerts**.

The controller is designed for **farms, boreholes, irrigation systems, and industrial pumping installations**.

---

# 🚀 Key Features

## 📞 GSM Pump Control
Control the pump using a simple phone call.

- Authorized caller ID verification
- Up to **5 authorized phone numbers**
- Configurable call behavior:
  - Toggle Pump
  - ON only
  - OFF only
- Call rejected automatically after configurable delay
- Optional **5-second callback confirmation**

---

## 📡 SMS Commands

Optional SMS control for remote operation.

Example commands:

PUMP ON PUMP OFF STATUS SET SCHEDULE

Custom SMS responses are configurable.

---

## 🌐 Local Web Dashboard

Accessible when WiFi is available.

Provides full configuration and monitoring.

Example access:

http://pump.local

Dashboard features:

- Pump status
- GSM signal strength
- Automation settings
- Authorized numbers management
- Irrigation schedules
- Safety settings
- System logs

---

# 🏗 Hardware Platform

**Board**

LILYGO TTGO T-Call V1.4  
ESP32 + SIM800L GSM module

**Power**

5V main power supply

**Backup Detection**

Battery monitoring used to detect power loss.

When power fails:

- Device sends **10-second missed call alert**
- Optional SMS alert

---

# ⚙ Pump Control Interface

The controller **does not directly power the pump**.

Instead, it connects to the **electrical panel start input** using a relay.

Two configurable command modes:

### Push Button Mode
Simulates a momentary start button.

Example:

Pulse relay for X milliseconds

### Selector Mode
Maintains relay state like a selector switch.

Example:

Relay ON → Pump ON Relay OFF → Pump OFF

All parameters are configurable.

---

# 🧠 Automation Logic

All automation logic is configurable via settings.

Supported automation features:

- Pump maximum runtime protection
- Dry-run timeout protection
- Irrigation scheduling
- Soil moisture threshold control
- Retry attempts on failure
- Automatic restart logic
- Signal strength monitoring

Automation rules can be enabled or disabled individually.

---

# ⚙ Configurable Settings

All parameters are adjustable through the web dashboard.

## Pump Control

- Command mode (Pulse / Maintained)
- Pulse duration
- Pump maximum runtime
- Call behavior (Toggle / ON / OFF)

---

## GSM Settings

- Authorized numbers list (max 5)
- Call detection delay
- Call rejection timing
- Callback duration
- SMS response templates

---

## Safety Settings

- Dry-run timeout
- Retry attempts
- Auto restart behavior
- Signal strength monitoring alerts

---

## Irrigation Automation

- Irrigation schedule
- Soil moisture threshold
- Pump runtime limits
- Automation enable / disable

---

# 📊 Monitoring

The system provides live monitoring of:

- Pump state
- GSM signal strength
- Automation status
- Runtime timer
- Power status
- Network connectivity

---

# 🔋 Power Loss Detection

The controller detects power loss using battery monitoring.

When power is lost:

- Device sends **missed call alert (10 seconds)**
- Optional SMS notification
- System logs the event

This ensures farmers are immediately informed of outages.

---

# 🔐 Security Model

Security is implemented using **caller ID authentication**.

Features:

- Only authorized numbers can control pump
- Up to 5 stored numbers
- Unauthorized calls ignored
- Optional SMS authentication

---

# 🌍 Connectivity Model

Hybrid connectivity architecture:

**WiFi**

- Local dashboard
- Device configuration
- Monitoring

**GSM**

- Always active
- Remote control via call
- SMS commands
- Alerts and notifications

---

# 📦 Project Scope

## Included in Version 1

- GSM call pump control
- Authorized number authentication
- Local web dashboard
- Automation configuration
- Power failure alert
- Safety runtime protections

---

## Planned Future Enhancements

- Mobile application
- Cloud monitoring
- Multi-pump management
- Water usage analytics
- Remote firmware OTA updates

---

# 🎯 Target Applications

This system is designed for:

- Agricultural irrigation systems
- Borehole automation
- Remote water pump control
- Smart farming
- Industrial pumping systems

---

# 🧑‍🌾 Benefits for Farmers

- Remote pump operation
- Reduced travel to pump sites
- Automated irrigation control
- Improved pump safety
- Immediate fault alerts

---

# 🛠 Installation Overview

1. Install controller in pump electrical panel.
2. Connect relay output to pump **start input**.
3. Insert SIM card into SIM800L module.
4. Power device using 5V supply.
5. Connect to WiFi and configure settings.
6. Add authorized phone numbers.

System is now ready for remote pump control.

---

# 📄 License

Specify project license here.

---

# 👨‍💻 Maintained By

Project maintained by:

Smart Sbiba / IoT Smart Control Systems HrX team


---