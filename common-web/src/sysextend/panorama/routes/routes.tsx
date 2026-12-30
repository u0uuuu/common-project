import { RouterPermission } from "@/sysbase/modules/permission/function/components/view/RouterPermission";
import Map1 from "../components/Map1";
import { LayoutPage } from "@/sysbase/layout/pages/LayoutPage";
import { AiAppChatPage } from "@/sysextend/ai/modules/chat/pages/AiAppChatPage";

export const sysPanoramaRoutes = [
  {
    path: "/Map1",
    element: <Map1 />,
  },
  {
    path: "/panorama",
    element: <LayoutPage />,
    children: [
      // {
      //   path: "project",
      //   element: <RouterPermission page={<ProjectCategoryPage />} />,
      // },
      {
        path: "scene",
        element: <RouterPermission page={<Map1 />} />,
      },
    ],
  },

  {
    path: "/ai",
    element: <LayoutPage />,
    children: [
      {
        path: "chat",
        element: <RouterPermission page={<AiAppChatPage />} />,
      },
    ],
  },
];
