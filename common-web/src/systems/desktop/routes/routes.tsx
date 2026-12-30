import { WinBoxTest } from "../components/WinBoxTest";
import { Desktop } from "../pages/Desktop";

export const sysDesktopRoutes = [
  {
    path: "/winbox",
    element: <WinBoxTest />,
  },
  {
    path: "/desktop",
    element: <Desktop />,
  },
];
