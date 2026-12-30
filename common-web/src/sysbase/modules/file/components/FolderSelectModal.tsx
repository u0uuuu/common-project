import { Icon } from "@/sysbase/common/components/Icon";
import {
  Modal,
  Tree,
  Typography,
  type TreeDataNode,
  type TreeProps,
} from "antd";
import { useState } from "react";

interface MockFolder {
  id: string;
  name: string;
}

// 按父目录存放模拟数据，每次请求只返回当前目录的直接子目录。
const mockFolders: Record<string, MockFolder[]> = {
  root: [
    { id: "documents", name: "文档" },
    { id: "pictures", name: "图片" },
    { id: "projects", name: "项目资料" },
    { id: "videos", name: "视频" },
    { id: "audio", name: "音频" },
    { id: "design", name: "设计资源" },
    { id: "team", name: "团队共享" },
    { id: "archive", name: "历史归档" },
    { id: "downloads", name: "下载" },
    { id: "backup", name: "备份" },
    { id: "empty", name: "空文件夹" },
  ],
  documents: [
    { id: "reports", name: "工作报告" },
    { id: "contracts", name: "合同" },
    { id: "meeting-notes", name: "会议纪要" },
    { id: "manuals", name: "使用手册" },
    { id: "templates", name: "文档模板" },
  ],
  reports: [
    { id: "reports-2026", name: "2026 年" },
    { id: "reports-2025", name: "2025 年" },
    { id: "reports-2024", name: "2024 年" },
  ],
  pictures: [
    { id: "screenshots", name: "截图" },
    { id: "photos", name: "照片" },
    { id: "wallpapers", name: "壁纸" },
    { id: "illustrations", name: "插画" },
  ],
  projects: [
    { id: "project-web", name: "前端项目" },
    { id: "project-design", name: "设计资料" },
    { id: "project-mobile", name: "移动端项目" },
    { id: "project-server", name: "后端项目" },
    { id: "project-data", name: "数据平台" },
  ],
  contracts: [
    { id: "contracts-customers", name: "客户合同" },
    { id: "contracts-suppliers", name: "供应商合同" },
    { id: "contracts-templates", name: "合同模板" },
  ],
  videos: [
    { id: "videos-training", name: "培训课程" },
    { id: "videos-demo", name: "产品演示" },
    { id: "videos-recordings", name: "会议录像" },
  ],
  audio: [
    { id: "audio-recordings", name: "录音" },
    { id: "audio-music", name: "背景音乐" },
    { id: "audio-effects", name: "音效" },
  ],
  design: [
    { id: "design-brand", name: "品牌规范" },
    { id: "design-icons", name: "图标库" },
    { id: "design-fonts", name: "字体" },
  ],
  team: [
    { id: "team-product", name: "产品组" },
    { id: "team-development", name: "研发组" },
    { id: "team-testing", name: "测试组" },
    { id: "team-operations", name: "运营组" },
  ],
  archive: [
    { id: "archive-2025", name: "2025 年归档" },
    { id: "archive-2024", name: "2024 年归档" },
    { id: "archive-2023", name: "2023 年归档" },
  ],
  downloads: [
    { id: "downloads-software", name: "软件安装包" },
    { id: "downloads-materials", name: "参考资料" },
    { id: "downloads-temp", name: "临时下载" },
  ],
  backup: [
    { id: "backup-daily", name: "每日备份" },
    { id: "backup-weekly", name: "每周备份" },
    { id: "backup-manual", name: "手动备份" },
  ],
  empty: [],
};

// 生成稳定的目录 ID，覆盖宽目录和多层嵌套，便于反复测试懒加载。
for (const year of [2026, 2025, 2024]) {
  const yearId = `reports-${year}`;
  mockFolders[yearId] = Array.from({ length: 4 }, (_, quarterIndex) => {
    const quarter = quarterIndex + 1;
    const quarterId = `${yearId}-q${quarter}`;
    mockFolders[quarterId] = Array.from({ length: 3 }, (_, monthIndex) => {
      const month = quarterIndex * 3 + monthIndex + 1;
      const monthId = `${yearId}-${String(month).padStart(2, "0")}`;
      mockFolders[monthId] = [
        { id: `${monthId}-drafts`, name: "草稿" },
        { id: `${monthId}-review`, name: "审核资料" },
        { id: `${monthId}-final`, name: "正式版本" },
      ];
      return { id: monthId, name: `${month} 月` };
    });
    return { id: quarterId, name: `第 ${quarter} 季度` };
  });
}

for (const project of mockFolders.projects) {
  mockFolders[project.id] = [
    { id: `${project.id}-requirements`, name: "需求文档" },
    { id: `${project.id}-source`, name: "源代码" },
    { id: `${project.id}-assets`, name: "静态资源" },
    { id: `${project.id}-releases`, name: "发布记录" },
  ];
  const sourceId = `${project.id}-source`;
  mockFolders[sourceId] = [
    { id: `${sourceId}-modules`, name: "业务模块" },
    { id: `${sourceId}-common`, name: "公共代码" },
  ];
  const modulesId = `${sourceId}-modules`;
  mockFolders[modulesId] = [
    { id: `${modulesId}-files`, name: "文件管理" },
    { id: `${modulesId}-users`, name: "用户管理" },
  ];
  const filesId = `${modulesId}-files`;
  mockFolders[filesId] = [{ id: `${filesId}-components`, name: "组件" }];
  const componentsId = `${filesId}-components`;
  mockFolders[componentsId] = [
    { id: `${componentsId}-dialogs`, name: "弹窗" },
    { id: `${componentsId}-tables`, name: "表格" },
  ];
  const dialogsId = `${componentsId}-dialogs`;
  mockFolders[dialogsId] = [
    { id: `${dialogsId}-folder-select`, name: "文件夹选择" },
    { id: `${dialogsId}-filename`, name: "名称输入" },
  ];
}

async function loadMockFolders(parentId: string): Promise<TreeDataNode[]> {
  await new Promise<void>((resolve) => setTimeout(resolve, 500));
  return (mockFolders[parentId] ?? []).map(({ id, name }) => ({
    key: id,
    title: name,
    isLeaf: !Object.hasOwn(mockFolders, id),
  }));
}

function updateFolderChildren(
  nodes: TreeDataNode[],
  parentId: string,
  children: TreeDataNode[],
): TreeDataNode[] {
  return nodes.map((node) => {
    if (node.key === parentId) {
      return { ...node, children, isLeaf: children.length === 0 };
    }
    return node.children
      ? {
          ...node,
          children: updateFolderChildren(node.children, parentId, children),
        }
      : node;
  });
}

export type FolderSelectOperateType = "none" | "copyTo" | "moveTo";

export interface FolderSelectModalProps {
  open?: boolean;
  operateType?: FolderSelectOperateType;
  parentId?: string;
  onOk?: (operateType: FolderSelectOperateType, folderId: string) => void;
  onCancel?: () => void;
}

export function FolderSelectModal(props: FolderSelectModalProps) {
  const { open, operateType = "none", onOk, onCancel } = props;
  const [treeData, setTreeData] = useState<TreeDataNode[]>([
    { key: "root", title: "根目录", isLeaf: false },
  ]);
  const [selectedFolder, setSelectedFolder] = useState<MockFolder>();

  const loadData: TreeProps["loadData"] = async ({ key, children, isLeaf }) => {
    if (children || isLeaf) return;
    const folders = await loadMockFolders(String(key));
    setTreeData((nodes) => updateFolderChildren(nodes, String(key), folders));
  };

  // 标题
  const title =
    operateType === "none"
      ? "选择文件夹"
      : operateType === "copyTo"
        ? "复制到"
        : "移动到";

  return (
    <Modal
      title={title}
      open={open}
      centered
      okText="确定"
      cancelText="取消"
      // okButtonProps={{ disabled: !selectedFolder }}
      onOk={() => {
        if (selectedFolder) onOk?.(operateType, selectedFolder.id);
      }}
      onCancel={onCancel}
      afterClose={() => setSelectedFolder(undefined)}
    >
      <Typography.Paragraph type="secondary">
        请选择目标文件夹，展开目录可加载下一级文件夹。
      </Typography.Paragraph>
      <Tree
        aria-label="目标文件夹"
        blockNode
        showIcon
        icon={<Icon icon="flat-color-icons:folder" size={20} />}
        height={320}
        style={{ minHeight: 240 }}
        treeData={treeData}
        loadData={loadData}
        selectedKeys={selectedFolder ? [selectedFolder.id] : []}
        onSelect={(keys, { node }) => {
          setSelectedFolder(
            keys.length
              ? { id: String(node.key), name: String(node.title) }
              : undefined,
          );
        }}
      />
      <Typography.Paragraph
        role="status"
        style={{ marginTop: 16, marginBottom: 0 }}
      >
        {selectedFolder ? `已选择：${selectedFolder.name}` : "尚未选择文件夹"}
      </Typography.Paragraph>
    </Modal>
  );
}
