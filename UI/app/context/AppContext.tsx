import React, { createContext, useContext, useState, useEffect, useRef } from "react";

export type PumpStatus = "RUNNING" | "STOPPED" | "FAULT" | "SAFETY_STOP";
export type PowerStatus = "MAIN" | "BATTERY" | "LOST";

export interface SystemStatus {
  pump_state: PumpStatus;
  pump_runtime: number; // seconds
  max_runtime: number;
  gsm_signal: number; // 0-31
  wifi_signal: number;
  power: PowerStatus;
  battery_voltage: number;
  soil_moisture: number;
  dry_run_detected: boolean;
  next_irrigation: string;
}

export interface AutomationSettings {
  schedule_enabled: boolean;
  soil_threshold: number;
  irrigation_times: string[];
  max_runtime: number;
  retry_attempts: number;
  auto_restart: boolean;
}

export interface PumpSettings {
  max_runtime: number;
  dry_run_timeout: number;
  control_mode: "pulse" | "maintained";
  pulse_duration: number;
  auto_restart: boolean;
}

export interface GsmSettings {
  signal_strength: number;
  operator: string;
  network_mode: string;
  sms_ready: boolean;
  call_detection_time: number;
  callback_duration: number;
  mode: "toggle" | "on_only" | "off_only";
  sms_power_loss: boolean;
  sms_dry_run: boolean;
}

export interface Alert {
  id: string;
  type: "error" | "warning" | "info";
  message: string;
  timestamp: Date;
}

export interface LogEntry {
  id: string;
  level: "INFO" | "WARN" | "ERROR";
  message: string;
  timestamp: Date;
}

export interface DeviceInfo {
  device_name: string;
  firmware_version: string;
  uptime: number;
  heap_free: number;
  ip: string;
  ssid: string;
}

interface AppContextValue {
  status: SystemStatus;
  automation: AutomationSettings;
  pumpSettings: PumpSettings;
  gsmSettings: GsmSettings;
  authorizedNumbers: string[];
  alerts: Alert[];
  logs: LogEntry[];
  deviceInfo: DeviceInfo;
  notification: { message: string; type: "success" | "error" | "info" | "warning" } | null;
  isLoading: boolean;
  startPump: () => Promise<void>;
  stopPump: () => Promise<void>;
  togglePump: () => Promise<void>;
  updateAutomation: (settings: AutomationSettings) => Promise<void>;
  updatePumpSettings: (settings: PumpSettings) => Promise<void>;
  updateGsmSettings: (settings: GsmSettings) => Promise<void>;
  updateNumbers: (numbers: string[]) => Promise<void>;
  dismissAlert: (id: string) => void;
  showNotification: (message: string, type: "success" | "error" | "info" | "warning") => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<SystemStatus>({
    pump_state: "STOPPED",
    pump_runtime: 0,
    max_runtime: 3600,
    gsm_signal: 18,
    wifi_signal: -55,
    power: "MAIN",
    battery_voltage: 4.1,
    soil_moisture: 42,
    dry_run_detected: false,
    next_irrigation: "06:00",
  });

  const [automation, setAutomation] = useState<AutomationSettings>({
    schedule_enabled: true,
    soil_threshold: 35,
    irrigation_times: ["06:00", "18:00"],
    max_runtime: 60,
    retry_attempts: 3,
    auto_restart: false,
  });

  const [pumpSettings, setPumpSettings] = useState<PumpSettings>({
    max_runtime: 3600,
    dry_run_timeout: 60,
    control_mode: "pulse",
    pulse_duration: 500,
    auto_restart: true,
  });

  const [gsmSettings, setGsmSettings] = useState<GsmSettings>({
    signal_strength: 18,
    operator: "Tunisie Telecom",
    network_mode: "GSM",
    sms_ready: true,
    call_detection_time: 5,
    callback_duration: 5,
    mode: "toggle",
    sms_power_loss: true,
    sms_dry_run: true,
  });

  const [authorizedNumbers, setAuthorizedNumbers] = useState<string[]>([
    "+21612345678",
    "+21687654321",
    "+21698765432",
  ]);

  const [alerts, setAlerts] = useState<Alert[]>([
    { id: "1", type: "info", message: "System started successfully", timestamp: new Date(Date.now() - 3600000) },
    { id: "2", type: "warning", message: "Soil moisture below threshold (32%)", timestamp: new Date(Date.now() - 1800000) },
  ]);

  const [logs, setLogs] = useState<LogEntry[]>([
    { id: "1", level: "INFO", message: "Device booted successfully", timestamp: new Date(Date.now() - 7200000) },
    { id: "2", level: "INFO", message: "GSM module initialized", timestamp: new Date(Date.now() - 7180000) },
    { id: "3", level: "INFO", message: "WiFi connected to FarmNetwork", timestamp: new Date(Date.now() - 7160000) },
    { id: "4", level: "WARN", message: "Soil moisture below threshold: 32%", timestamp: new Date(Date.now() - 1800000) },
    { id: "5", level: "INFO", message: "Irrigation schedule triggered at 06:00", timestamp: new Date(Date.now() - 900000) },
    { id: "6", level: "INFO", message: "Pump started via schedule", timestamp: new Date(Date.now() - 890000) },
    { id: "7", level: "INFO", message: "Pump stopped - max runtime reached", timestamp: new Date(Date.now() - 300000) },
  ]);

  const [deviceInfo] = useState<DeviceInfo>({
    device_name: "SmartPump-01",
    firmware_version: "1.0.2",
    uptime: 54321,
    heap_free: 210000,
    ip: "192.168.1.45",
    ssid: "FarmNetwork",
  });

  const [notification, setNotification] = useState<AppContextValue["notification"]>(null);
  const [isLoading, setIsLoading] = useState(false);
  const runtimeInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const notifTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Tick runtime when pump running
  useEffect(() => {
    if (status.pump_state === "RUNNING") {
      runtimeInterval.current = setInterval(() => {
        setStatus(s => ({ ...s, pump_runtime: s.pump_runtime + 1 }));
      }, 1000);
    }
    return () => { if (runtimeInterval.current) clearInterval(runtimeInterval.current); };
  }, [status.pump_state]);

  const showNotification = (message: string, type: "success" | "error" | "info" | "warning") => {
    setNotification({ message, type });
    if (notifTimeout.current) clearTimeout(notifTimeout.current);
    notifTimeout.current = setTimeout(() => setNotification(null), 4000);
  };

  const addLog = (level: LogEntry["level"], message: string) => {
    const entry: LogEntry = { id: Date.now().toString(), level, message, timestamp: new Date() };
    setLogs(l => [entry, ...l].slice(0, 100));
  };

  const addAlert = (type: Alert["type"], message: string) => {
    const alert: Alert = { id: Date.now().toString(), type, message, timestamp: new Date() };
    setAlerts(a => [alert, ...a].slice(0, 20));
  };

  const simulateDelay = () => new Promise(r => setTimeout(r, 800));

  const startPump = async () => {
    setIsLoading(true);
    await simulateDelay();
    setIsLoading(false);
    setStatus(s => ({ ...s, pump_state: "RUNNING", pump_runtime: 0 }));
    showNotification("Pump started successfully", "success");
    addLog("INFO", "Pump started via web dashboard");
  };

  const stopPump = async () => {
    setIsLoading(true);
    await simulateDelay();
    setIsLoading(false);
    setStatus(s => ({ ...s, pump_state: "STOPPED" }));
    showNotification("Pump stopped successfully", "success");
    addLog("INFO", "Pump stopped via web dashboard");
  };

  const togglePump = async () => {
    if (status.pump_state === "RUNNING") await stopPump();
    else await startPump();
  };

  const updateAutomation = async (settings: AutomationSettings) => {
    setIsLoading(true);
    await simulateDelay();
    setIsLoading(false);
    setAutomation(settings);
    showNotification("Automation settings saved", "success");
    addLog("INFO", "Automation settings updated");
  };

  const updatePumpSettings = async (settings: PumpSettings) => {
    setIsLoading(true);
    await simulateDelay();
    setIsLoading(false);
    setPumpSettings(settings);
    showNotification("Pump settings saved", "success");
    addLog("INFO", "Pump settings updated");
  };

  const updateGsmSettings = async (settings: GsmSettings) => {
    setIsLoading(true);
    await simulateDelay();
    setIsLoading(false);
    setGsmSettings(settings);
    showNotification("GSM settings saved", "success");
    addLog("INFO", "GSM settings updated");
  };

  const updateNumbers = async (numbers: string[]) => {
    setIsLoading(true);
    await simulateDelay();
    setIsLoading(false);
    setAuthorizedNumbers(numbers);
    showNotification("Authorized numbers updated", "success");
    addLog("INFO", `Authorized numbers updated (${numbers.length} numbers)`);
  };

  const dismissAlert = (id: string) => setAlerts(a => a.filter(x => x.id !== id));

  return (
    <AppContext.Provider value={{
      status, automation, pumpSettings, gsmSettings, authorizedNumbers,
      alerts, logs, deviceInfo, notification, isLoading,
      startPump, stopPump, togglePump,
      updateAutomation, updatePumpSettings, updateGsmSettings, updateNumbers,
      dismissAlert, showNotification,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
