import { RouterPermission } from "@/sysbase/modules/permission/function/components/view/RouterPermission";
import { LayoutPage } from "@/sysbase/layout/pages/LayoutPage";
import { AiAppChatPage } from "@/sysextend/ai/modules/chat/pages/AiAppChatPage";
import { AiConversationPage } from "../modules/conversation/pages/AiConversationPage";
import { AiProviderPage } from "../modules/provider/pages/AiProviderPage";
import { AiModelPage } from "../modules/model/pages/AiModelPage";
import { AiApikeyPage } from "../modules/apikey/pages/AiApikeyPage";
import { AiPromptPage } from "../modules/prompt/pages/AiPromptPage";

export const aiRoutes = [
  {
    path: "/ai",
    element: <LayoutPage />,
    children: [
      {
        path: "chat",
        element: <RouterPermission page={<AiAppChatPage />} />,
      },
      {
        path: "conversation",
        element: <RouterPermission page={<AiConversationPage />} />,
      },
      {
        path: "provider",
        element: <RouterPermission page={<AiProviderPage />} />,
      },
      {
        path: "model",
        element: <RouterPermission page={<AiModelPage />} />,
      },
      {
        path: "apikey",
        element: <RouterPermission page={<AiApikeyPage />} />,
      },
      {
        path: "prompt",
        element: <RouterPermission page={<AiPromptPage />} />,
      },
    ],
  },
];
