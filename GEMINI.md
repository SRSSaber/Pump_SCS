# Smart Agricultural Pump Controller (ESP32 + GSM)

An industrial-grade IoT controller for agricultural water pumps using **ESP32 + SIM800L GSM**. The system allows remote pump control via phone call, SMS, or a local web dashboard.

---

## 🏗 Project Overview

The Smart Agricultural Pump Controller is designed for remote irrigation management. It provides automation, safety protections (dry-run, max runtime), and power-loss alerts.

- **Hardware Platform:** LILYGO TTGO T-Call V1.4 (ESP32 + SIM800L GSM).
- **Control Interface:** 
  - **GSM:** Phone call control (authorized numbers) and SMS commands.
  - **Local Web Dashboard:** WiFi-based React dashboard for real-time monitoring and full parameter configuration.
- **Relay Modes:** Pulse (Push Button) or Maintained (Selector Switch).

---

## 📁 Directory Structure

- `ReadMeDocs/`: Comprehensive project documentation.
  - `Pump Controller PRD.md`: Detailed Product Requirements.
  - `GSM Command Protocol.md`: SMS and Call command definitions.
  - `Local Web Dashboard GitHub-ready API specification.md`: REST API for the local dashboard.
- `UI/`: Local web dashboard source code (React + Vite).
  - `app/`: Main application logic.
    - `components/`: UI components (including a full shadcn/ui library).
    - `context/`: `AppContext.tsx` handles global state and **simulated** API calls.
    - `pages/`: Application views (Dashboard, Automation, GSM Settings, etc.).
    - `App.tsx` & `routes.tsx`: Entry point and routing configuration.
  - `styles/`: Tailwind CSS and custom theme configurations.
  - `imports/`: Local copies of the project documentation for reference.
  - `package.json`: Frontend dependencies and scripts.
  - `vite.config.ts`: Vite configuration with Tailwind CSS 4 support.

---

## 🚀 Tech Stack

### Firmware (ESP32)
- **Microcontroller:** ESP32 (LILYGO TTGO T-Call V1.4).
- **GSM Module:** SIM800L.
- **Protocols:** HTTP (Local REST API), AT Commands (GSM/SMS).
- **Note:** The firmware source is currently missing from this repository.

### Local Web Dashboard (UI)
- **Framework:** React 18 (TypeScript).
- **Routing:** React Router 7.
- **State Management:** React Context API (with simulated/mocked API logic).
- **Styling:** Tailwind CSS 4, shadcn/ui, Radix UI primitives.
- **Icons:** Lucide React.
- **Build Tool:** Vite 6.

---

## 🛠 Building and Running the UI

The UI is a modern React application.

1.  **Navigate to the UI directory:**
    ```bash
    cd UI
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Start the development server:**
    ```bash
    npm run dev
    ```
4.  **Build for production:**
    ```bash
    npm run build
    ```

---

## 🧠 Functional Summary & Implementation Status

- **Current UI State:** The UI is a high-fidelity prototype with a functional state management layer (`AppContext.tsx`). It uses simulated delays to mimic hardware interaction.
- **Caller ID Authentication:** Supports up to 5 authorized numbers.
- **Automation Logic:** Scheduled irrigation, soil moisture thresholds, and dry-run timeout.
- **Power Loss Detection:** Simulated in the UI status; firmware is expected to send alerts upon power failure.
- **Connectivity:** The UI is designed to be served by the ESP32 in Station or AP mode.

---

## 📑 Key API Endpoints (Planned for Firmware)

The UI currently mocks these interactions, but the firmware should implement:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/login` | Session login (Default: admin/admin). |
| `GET` | `/api/status` | Full system status (Pump, Signal, Power). |
| `POST` | `/api/pump/start` | Starts the pump relay. |
| `POST` | `/api/pump/stop` | Stops the pump relay. |
| `GET` | `/api/gsm/numbers` | Retrieves the list of authorized numbers. |
| `POST` | `/api/automation` | Updates irrigation schedules and thresholds. |
