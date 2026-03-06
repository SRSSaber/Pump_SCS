import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Automation from "./pages/Automation";
import Security from "./pages/Security";
import GsmSettings from "./pages/GsmSettings";
import PumpSettings from "./pages/PumpSettings";
import Diagnostics from "./pages/Diagnostics";
import Logs from "./pages/Logs";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "automation", Component: Automation },
      { path: "security", Component: Security },
      { path: "gsm", Component: GsmSettings },
      { path: "pump-settings", Component: PumpSettings },
      { path: "diagnostics", Component: Diagnostics },
      { path: "logs", Component: Logs },
    ],
  },
]);
