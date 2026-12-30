import {
  AppstoreAddOutlined,
  CodeOutlined,
  DeleteOutlined,
  EditOutlined,
  FileImageOutlined,
  FileSearchOutlined,
  ShareAltOutlined,
  SignatureOutlined,
} from "@ant-design/icons";
import { Conversations, type ConversationsProps } from "@ant-design/x";
import type { GetProp } from "antd";

export interface AiConversationSiderProps {
  conversationId?: string;
  style?: React.CSSProperties;
  onChange?: (id: string) => void;
  items?: ConversationsProps["items"];
  newChatClick?: () => void;
}

export function AiConversationList(props: AiConversationSiderProps) {
  const { conversationId, style, onChange, items, newChatClick } = props;

  // 菜单
  const menuConfig: ConversationsProps["menu"] = (conversation) => ({
    items: [
      {
        label: "重命名",
        key: "rename",
        icon: <EditOutlined />,
      },
      {
        label: "置顶对话",
        key: "top",
        icon: <ShareAltOutlined />,
      },
      {
        type: "divider",
      },
      {
        label: "删除对话",
        key: "delete",
        icon: <DeleteOutlined />,
        danger: true,
      },
    ],
    onClick: (itemInfo) => {
      console.log(`Click ${itemInfo.key}`, conversation.key);
      itemInfo.domEvent.stopPropagation();
    },
  });

  const agentItems: GetProp<ConversationsProps, "items"> = [
    {
      key: "write",
      label: "写作示例对话",
      icon: <SignatureOutlined />,
    },
    {
      key: "coding",
      label: "智能编程对话",
      icon: <CodeOutlined />,
    },
    {
      key: "createImage",
      label: "创建图片对话",
      icon: <FileImageOutlined />,
    },
    {
      key: "deepSearch",
      label: "深度搜索对话",
      icon: <FileSearchOutlined />,
    },
    {
      type: "divider",
    },
  ];

  // const [historicalItems] = useState<GetProp<ConversationsProps, "items">>([
  //   {
  //     key: "item1",
  //     label: "Markdown文档生成1",
  //     group: "最近",
  //   },
  //   {
  //     key: "item3",
  //     label: "Markdown文档生成3",
  //     group: "今天",
  //   },
  //   {
  //     key: "item2",
  //     label: "Markdown文档生成2",
  //     group: "最近",
  //   },
  // ]);

  const conItems = [...agentItems, ...(items ?? [])];

  const onActiveChange = (value: string) => {
    onChange?.(value);
  };

  return (
    <>
      <Conversations
        creation={{
          label: "新聊天",
          align: "start",
          icon: <AppstoreAddOutlined />,
          onClick: newChatClick,
        }}
        items={conItems}
        menu={menuConfig}
        activeKey={conversationId}
        style={style}
        groupable
        onActiveChange={onActiveChange}
      />
    </>
  );
}
