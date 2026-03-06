---

# 1. Call Control Protocol

## Incoming Call Workflow

1. Detect incoming call
2. Read Caller ID
3. Verify authorization
4. Execute configured command
5. Reject call
6. Optional callback confirmation

---

# 2. Caller Authentication

Caller ID is compared with stored authorized numbers.

Authorized numbers list:

Max entries: **5**

If number matches → command allowed  
If number not found → call ignored

---

# 3. Call Behavior Modes

Configurable behaviors.

## Toggle Mode

Incoming call toggles pump state.

Example:

Pump OFF → Call → Pump ON  
Pump ON → Call → Pump OFF

---

## ON Mode

Incoming call always starts pump.

Pump OFF → Call → Pump ON

---

## OFF Mode

Incoming call always stops pump.

Pump ON → Call → Pump OFF

---

# 4. Call Timing Configuration

| Parameter | Description |
|-----------|-------------|
Call Detection Delay | Time before system processes call |
Call Reject Delay | Time before rejecting call |
Callback Duration | Duration of confirmation callback |

Default values:

Detection delay: 5 seconds  
Callback duration: 5 seconds

---

# 5. SMS Command Protocol

SMS commands allow remote control and configuration.

Commands are case-insensitive.

---

## Pump Control

Turn pump ON

PUMP ON

Turn pump OFF

PUMP OFF

Toggle pump state

PUMP TOGGLE

---

## Status Request

STATUS

Example response:

Pump: ON Signal: 18 Runtime: 12 minutes Automation: ACTIVE

---

## Automation Control

Enable automation

AUTO ON

Disable automation

AUTO OFF

---

## Schedule Configuration

Example command:

SET SCHEDULE 06:00 20

Meaning:

Start irrigation at 06:00  
Run for 20 minutes

---

# 6. Security

Only SMS messages from authorized numbers are accepted.

Unauthorized messages are ignored.

Optional future feature:

SMS password protection.

---

# 7. Alert Messages

System may automatically send SMS alerts.

## Power Loss Alert

Example message:

ALERT: Pump controller lost main power.

---

## Dry Run Alert

Example message:

ALERT: Pump stopped due to dry-run protection.

---

## Runtime Limit Alert

Example message:

ALERT: Pump stopped due to max runtime limit.

---

# 8. GSM Signal Monitoring

Signal strength is periodically checked.

If signal falls below threshold:

Optional alert message may be sent.

---

# 9. Error Handling

If GSM module fails to respond:

- System retries command
- Logs error
- Attempts module reset

---

# 10. Future GSM Features

Planned enhancements:

- SMS configuration commands
- Remote firmware update triggers
- Cloud gateway integration


---
