Here is a professional UI Design System.md optimized for IoT dashboards, Figma design, and embedded web UI.
It ensures the interface stays consistent, readable outdoors, and futuristic for industrial products.


---

# UI Design System
# Smart Agricultural Pump Controller

Version: 1.0  
Platform: Web Dashboard (ESP32 Embedded UI)  
Target Devices: Desktop / Tablet / Mobile

---

# 1. Design Philosophy

The interface should communicate **clarity, reliability, and control**.

Key principles:

• Industrial simplicity  
• High readability outdoors  
• Minimal interaction steps  
• Immediate system feedback  
• Status-first information display  

The user must understand **system state within 2 seconds**.

---

# 2. Visual Theme

Recommended theme:

**Industrial Futuristic Dark UI**

Reason:

- easier visibility outdoors
- lower glare
- modern IoT look
- clear status indicators

---

# 3. Color Palette

## Primary Colors

| Name | HEX | Usage |
|-----|-----|------|
Primary Green | #00C853 | Pump running / success |
Primary Blue | #2196F3 | Interactive elements |

---

## Status Colors

| Status | Color | HEX |
|------|------|------|
Running | Green | #00E676 |
Stopped | Gray | #9E9E9E |
Warning | Orange | #FF9800 |
Error | Red | #F44336 |

---

## Background Colors

| Element | Color |
|-------|------|
Main Background | #121212 |
Card Background | #1E1E1E |
Panel Background | #242424 |

---

# 4. Typography

Primary Font:

Inter

Fallback:

Roboto

Reason:

- highly readable
- modern
- widely supported

---

## Font Sizes

| Usage | Size |
|-----|------|
Dashboard Title | 28px |
Section Title | 20px |
Normal Text | 16px |
Small Labels | 13px |

---

# 5. Spacing System

Spacing must follow consistent scale.

| Size | Value |
|-----|------|
XS | 4px |
SM | 8px |
MD | 16px |
LG | 24px |
XL | 32px |

Example card padding:

padding: 16px

---

# 6. Grid System

Layout grid:

12-column responsive grid

Dashboard recommended layout:

+--------------+--------------+ Pump Status   GSM Signal +--------------+--------------+ Runtime       Power Status +--------------+--------------+ Control Panel +-----------------------------+ Automation Overview

---

# 7. Button System

Buttons must be **large and clear**.

Minimum height:

48px

---

## Primary Button

Used for main actions.

Example:

Start Pump

Style:

| Property | Value |
|--------|------|
Background | #00C853 |
Text | White |
Radius | 10px |

---

## Secondary Button

Used for secondary actions.

Example:

Save Settings

Style:

| Property | Value |
|--------|------|
Background | #2196F3 |
Text | White |

---

## Danger Button

Used for critical actions.

Example:

Stop Pump

Style:

| Property | Value |
|--------|------|
Background | #F44336 |
Text | White |

---

# 8. Status Indicators

System states must be visible with both **color and icon**.

Example pump state indicator:

● Pump Running

Green circle icon.

---

## Status Badge Component

Example:

[ RUNNING ]

Green background.

---

# 9. Cards / Panels

All information blocks use **cards**.

Card style:

| Property | Value |
|--------|------|
Background | #1E1E1E |
Border Radius | 12px |
Padding | 16px |
Shadow | subtle |

---

Example card layout:

+-------------------------+ Pump Status RUNNING

Runtime 12 minutes +-------------------------+

---

# 10. Icons

Recommended icon style:

**Line icons**

Icon sources:

- Material Icons
- Heroicons
- Feather icons

---

## Common Icons

| Function | Icon |
|------|------|
Pump | water / droplet |
Signal | signal bars |
Power | power symbol |
Settings | gear |
Automation | clock |

---

# 11. Form Inputs

Forms are used in settings pages.

Input style:

| Property | Value |
|--------|------|
Height | 40px |
Border Radius | 8px |
Background | #242424 |
Text | White |

---

Example input:

Authorized Number [ +216XXXXXXXX ]

---

# 12. Toggle Switches

Used for enabling or disabling features.

Example:

Automation [ ON ]

Color when enabled:

#00C853

---

# 13. Notifications

Notifications appear at the bottom or top.

Types:

| Type | Color |
|------|------|
Success | Green |
Warning | Orange |
Error | Red |
Info | Blue |

Example message:

Pump started successfully

---

# 14. Alerts

Alerts must be clearly visible.

Example alert card:

⚠ Dry Run Protection Triggered Pump stopped automatically.

---

# 15. Signal Strength Display

Signal bars visual indicator.

▮▮▮▮ Excellent ▮▮▮ Good ▮▮ Weak ▮ Very Weak

Also show numeric value.

Example:

Signal Strength: 18

---

# 16. Dashboard Widgets

Widgets represent system data.

Main widgets:

Pump Status  
Runtime  
GSM Signal  
Power Status  
Automation Status  

Widgets should appear in **card format**.

---

# 17. Loading States

When commands are sent.

Example loading indicator:

Starting Pump...

Use spinner animation.

---

# 18. Error States

Errors must be clear and actionable.

Example:

Pump failed to start. Check electrical panel wiring.

---

# 19. Mobile Design Rules

The dashboard must remain usable on phones.

Rules:

• Stack cards vertically  
• Buttons remain large  
• Text never below 14px  
• Avoid horizontal scrolling  

---

# 20. Dark Mode Optimization

Interface designed primarily for dark mode.

Benefits:

• better outdoor readability  
• lower screen brightness  
• modern IoT aesthetic  

---

# 21. Component Library

Core components:

Buttons  
Status badges  
Cards  
Input fields  
Toggle switches  
Notification banners  
Alert cards  

All components must remain **visually consistent across screens**.

---

# 22. UI Consistency Rules

Design must follow these rules:

• Same spacing everywhere  
• Same button sizes  
• Same status colors  
• Same card layout  

This guarantees a **professional industrial UI**.

---

# 23. Future UI Extensions

The design system must allow expansion for:

• Multi pump systems  
• Water flow monitoring  
• Energy monitoring  
• Cloud dashboard  
• Farm analytics


---

✅ Now your project has a complete professional documentation stack:

1️⃣ PRD → product definition
2️⃣ GSM Protocol → communication logic
3️⃣ Firmware Architecture → developer blueprint
4️⃣ UX Specification → user experience design
5️⃣ UI Design System → visual design rules

This is exactly how professional IoT products are documented before development.


---
