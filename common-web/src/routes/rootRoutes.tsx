import { createHashRouter } from "react-router-dom";
import { sysBaseRoutes } from "../sysbase/routes/routes";
import { sysPanoramaRoutes } from "../sysextend/panorama/routes/routes";
import { sysDesktopRoutes } from "../systems/desktop/routes/routes";
import { Chess } from "@/sysextend/chess/Chess";
import { RouterBridge } from "@/app/RouterBridge";
import { aiRoutes } from "@/sysextend/ai/routes/routes";
import { ComTest } from "@/test/pages/ComTest";
import Login1 from "@/test/pages/Login1";
import Login2 from "@/test/pages/Login2";
import Login3 from "@/test/pages/Login3";
import Login4 from "@/test/pages/Login4";
import Login5 from "@/test/pages/Login5";
import Login6 from "@/test/pages/Login6";
import Login7 from "@/test/pages/Login7";
import Login8 from "@/test/pages/Login8";
import Login9 from "@/test/pages/Login9";
import Login10 from "@/test/pages/Login10";
import Login11 from "@/test/pages/Login11";
import Login12 from "@/test/pages/Login12";
import Login13 from "@/test/pages/Login13";
import Login14 from "@/test/pages/Login14";
import Login15 from "@/test/pages/Login15";
import Login16 from "@/test/pages/Login16";
import Login17 from "@/test/pages/Login17";
import Login18 from "@/test/pages/Login18";
import Login19 from "@/test/pages/Login19";
import Login20 from "@/test/pages/Login20";
import Login21 from "@/test/pages/Login21";
import Login22 from "@/test/pages/Login22";
import Login23 from "@/test/pages/Login23";
import { CardExample } from "@/test/pages/CardExample";
import { railwayRoutes } from "@/sysextend/railway/routes/routes";

//全局路由
const rootRoutes = createHashRouter([
  //根路由
  {
    path: "/",
    element: <RouterBridge />,
    children: [
      //系统基础模块路由
      ...sysBaseRoutes,

      //全景系统路由
      ...sysPanoramaRoutes,

      //桌面系统路由
      ...sysDesktopRoutes,

      //AI系统路由
      ...aiRoutes,

      //铁路系统路由
      ...railwayRoutes,

      {
        path: "card",
        element: <CardExample />,
      },

      {
        path: "chess",
        element: <Chess />,
      },

      {
        path: "comtest",
        element: <ComTest />,
      },
      {
        path: "login1",
        element: <Login1 />,
      },
      {
        path: "login2",
        element: <Login2 />,
      },
      {
        path: "login3",
        element: <Login3 />,
      },
      {
        path: "login4",
        element: <Login4 />,
      },
      {
        path: "login5",
        element: <Login5 />,
      },
      {
        path: "login6",
        element: <Login6 />,
      },
      {
        path: "login7",
        element: <Login7 />,
      },
      {
        path: "login8",
        element: <Login8 />,
      },
      {
        path: "login9",
        element: <Login9 />,
      },
      {
        path: "login10",
        element: <Login10 />,
      },
      {
        path: "login11",
        element: <Login11 />,
      },
      {
        path: "login12",
        element: <Login12 />,
      },
      {
        path: "login13",
        element: <Login13 />,
      },
      {
        path: "login14",
        element: <Login14 />,
      },
      {
        path: "login15",
        element: <Login15 />,
      },
      {
        path: "login16",
        element: <Login16 />,
      },
      {
        path: "login17",
        element: <Login17 />,
      },
      {
        path: "login18",
        element: <Login18 />,
      },
      {
        path: "login19",
        element: <Login19 />,
      },
      {
        path: "login20",
        element: <Login20 />,
      },
      {
        path: "login21",
        element: <Login21 />,
      },
      {
        path: "login22",
        element: <Login22 />,
      },
      {
        path: "login23",
        element: <Login23 />,
      },
    ],
  },
]);

export default rootRoutes;
