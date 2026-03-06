---

Local Web Dashboard API.md

# Agricultural Pump Controller
## Local Web Dashboard API

Version: 1.0  
Device: ESP32 + SIM800H  
Interface: Local Web Dashboard (WiFi AP / Station Mode)

---

# 1. Overview

The Local Web Dashboard API allows configuration and monitoring of the **Smart Agricultural Pump Controller** through HTTP requests.

The API is served directly from the **ESP32 embedded web server** and is used by the local dashboard interface.

The system works in:

- **AP Mode** (direct connection)
- **Station Mode** (connected to farm WiFi)

Default address:

http://pump.local

Fallback IP:

http://192.168.4.1

---

# 2. Authentication

For security the API uses a **session login system**.

## Login

POST /api/login

### Request

```json
{
"username":"admin",
"password":"admin"
}

Response

{
"status":"ok",
"session":"ABCD123456"
}

Session token must be included in all requests.

Authorization: Bearer ABCD123456


---

3. System Status

Get Full System Status

GET /api/status

Response

{
"pump_state":"ON",
"pump_runtime":120,
"max_runtime":3600,
"gsm_signal":18,
"wifi_signal":-55,
"power":"MAIN",
"battery_voltage":4.1,
"soil_moisture":42,
"dry_run_detected":false,
"next_irrigation":"06:00"
}


---

4. Pump Control

Start Pump

POST /api/pump/start

Response

{
"result":"pump_started"
}


---

Stop Pump

POST /api/pump/stop

Response

{
"result":"pump_stopped"
}


---

Toggle Pump

POST /api/pump/toggle

Response

{
"result":"pump_toggled"
}


---

5. Automation

Get Automation Settings

GET /api/automation

Response

{
"schedule_enabled":true,
"soil_threshold":35,
"irrigation_times":[
"06:00",
"18:00"
],
"retry_attempts":3
}


---

Update Automation Settings

POST /api/automation

Request

{
"schedule_enabled":true,
"soil_threshold":30,
"irrigation_times":[
"05:30",
"17:30"
],
"retry_attempts":2
}

Response

{
"status":"updated"
}


---

6. Pump Configuration

Get Pump Settings

GET /api/pump/settings

Response

{
"max_runtime":3600,
"dry_run_timeout":60,
"control_mode":"pulse",
"pulse_duration":1000,
"auto_restart":true
}

control_mode values:

pulse → push button

maintained → selector switch



---

Update Pump Settings

POST /api/pump/settings

Request

{
"max_runtime":4000,
"dry_run_timeout":45,
"control_mode":"maintained",
"pulse_duration":800
}

Response

{
"status":"saved"
}


---

7. GSM Configuration

Get GSM Status

GET /api/gsm/status

Response

{
"signal_strength":20,
"operator":"Tunisie Telecom",
"network_mode":"GSM",
"sms_ready":true
}


---

Authorized Numbers

Get Numbers

GET /api/gsm/numbers

Response

{
"numbers":[
"+21612345678",
"+21687654321"
]
}


---

Update Numbers

POST /api/gsm/numbers

Request

{
"numbers":[
"+21611111111",
"+21622222222",
"+21633333333"
]
}

Max numbers: 5


---

8. Call Behavior Settings

GET /api/call/settings

Response

{
"call_detection_time":5,
"callback_duration":5,
"mode":"toggle"
}

Modes:

toggle

on_only

off_only



---

9. Power Monitoring

GET /api/power

Response

{
"main_power":true,
"battery_voltage":4.0,
"power_loss_alert":true
}

When main power is lost:

System performs

10 second missed call

to authorized number.


---

10. System Settings

Device Info

GET /api/device

Response

{
"device_name":"SmartPump-01",
"firmware_version":"1.0",
"uptime":54321,
"heap_free":210000
}


---

Restart Device

POST /api/system/restart

Response

{
"status":"restarting"
}


---

11. Network Settings

Get WiFi Settings

GET /api/network

Response

{
"mode":"hybrid",
"ssid":"FarmNetwork",
"ip":"192.168.1.45"
}


---

Update WiFi

POST /api/network

Request

{
"ssid":"FarmWifi",
"password":"password123"
}

Device will restart after update.


---

12. Error Codes

Code	Meaning

200	OK
401	Unauthorized
404	Not found
500	Internal error



---

13. Future Extensions

Planned API additions:

OTA firmware update

Historical irrigation logs

Pump energy monitoring

Multi-pump support

Cloud synchronization



---

14. Security Notes

Recommended protections:

Session authentication

HTTPS when possible

Password change on first login

Optional IP whitelist



---

15. Example Dashboard Workflow

Dashboard loads
↓
GET /api/status
↓
User presses START
↓
POST /api/pump/start
↓
Dashboard refreshes status
↓
GET /api/status


---

End of Document

---
