import { useState } from "react";
import type { FilenameInputOperateType } from "../components/FilenameInputModal";
import type { FolderSelectOperateType } from "../components/FolderSelectModal";
import type { SysFileVO } from "../types/SysFileVO";
import type { MenuProps } from "antd";
import {
  EyeOutlined,
  DownloadOutlined,
  StarOutlined,
  ShareAltOutlined,
  FolderOpenOutlined,
  CopyOutlined,
  EditOutlined,
  InfoCircleOutlined,
  DeleteOutlined,
  UploadOutlined,
  FileOutlined,
  FolderOutlined,
  PlusOutlined,
  ClearOutlined,
} from "@ant-design/icons";
import { FileUtil } from "@/sysbase/common/utils/FileUtil";

export function useSysFile() {
  // 文件名输入弹窗状态
  const [filenameEditInfo, setFilenameEditInfo] = useState<{
    open: boolean;
    operateType: FilenameInputOperateType;
    record?: SysFileVO;
  }>({
    open: false,
    operateType: "createFolder",
    record: undefined,
  });

  // 文件夹选择弹窗状态
  const [folderSelectInfo, setFolderSelectInfo] = useState<{
    open: boolean;
    operateType: FolderSelectOperateType;
    parentId: string;
  }>({
    open: false,
    operateType: "none",
    parentId: "-1",
  });

  // 选中的ID列表
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

  const [tableCheckboxColumnWidth, setTableCheckboxColumnWidth] = useState(0);

  const menuAction = {
    preview: "preview",
    download: "download",
    favorite: "favorite",
    share: "share",
    moveTo: "moveTo",
    copyTo: "copyTo",
    rename: "rename",
    details: "details",
    delete: "delete",
    create: "create",
    createFile: "createFile",
    createFolder: "createFolder",
    upload: "upload",
    uploadFile: "uploadFile",
    uploadFolder: "uploadFolder",
    clearSelected: "clearSelected",
  };

  // 更多菜单项
  const filemoreMenuItems: MenuProps["items"] = [
    {
      key: menuAction.preview,
      label: "预览",
      icon: <EyeOutlined />,
    },
    {
      key: menuAction.download,
      label: "下载",
      icon: <DownloadOutlined />,
    },
    {
      type: "divider",
    },
    {
      key: menuAction.create,
      label: "新建",
      icon: <PlusOutlined />,
      children: [
        {
          key: menuAction.createFile,
          label: (
            <span style={{ display: "inline-block", width: 80 }}>新建文件</span>
          ),
          icon: <FileOutlined />,
        },
        {
          key: menuAction.createFolder,
          label: "新建文件夹",
          icon: <FolderOutlined />,
        },
      ],
    },
    {
      key: menuAction.upload,
      label: "上传",
      icon: <UploadOutlined />,
      children: [
        {
          key: menuAction.uploadFile,
          label: (
            <span style={{ display: "inline-block", width: 80 }}>上传文件</span>
          ),
          icon: <FileOutlined />,
        },
        {
          key: menuAction.uploadFolder,
          label: "上传文件夹",
          icon: <FolderOutlined />,
        },
      ],
    },
    {
      type: "divider",
    },
    {
      key: menuAction.favorite,
      label: "收藏",
      icon: <StarOutlined />,
    },
    {
      key: menuAction.share,
      label: "分享",
      icon: <ShareAltOutlined />,
    },
    {
      type: "divider",
    },
    {
      key: menuAction.moveTo,
      label: (
        <span style={{ display: "inline-block", width: 110 }}>移动到</span>
      ),
      icon: <FolderOpenOutlined />,
    },
    {
      key: menuAction.copyTo,
      label: "复制到",
      icon: <CopyOutlined />,
    },
    {
      key: menuAction.rename,
      label: "重命名",
      icon: <EditOutlined />,
    },
    {
      type: "divider",
    },
    {
      key: menuAction.details,
      label: "详情",
      icon: <InfoCircleOutlined />,
    },
    {
      key: menuAction.delete,
      label: "删除",
      icon: <DeleteOutlined />,
      danger: true,
    },
    {
      type: "divider",
    },
    {
      key: menuAction.clearSelected,
      label: "清空选中",
      icon: <ClearOutlined />,
    },
  ];

  // 计算右键菜单项
  const calcContextMenuItems = (selectedRowKeys: React.Key[]) => {
    if (selectedRowKeys == null) {
      return [];
    }
    return filemoreMenuItems.filter((item) => {
      if (selectedRowKeys.length == 0) {
        return true;
      } else if (selectedRowKeys.length == 1) {
        return true;
      }
      return (
        item?.key != "preview" &&
        item?.key != "rename" &&
        item?.key != "details"
      );
    });
  };

  // 创建文件菜单点击事件
  const createFileClick = () => {
    setFilenameEditInfo({
      ...filenameEditInfo,
      operateType: "createFile",
    });
  };

  // 创建文件夹菜单点击事件
  const createFolderClick = () => {
    setFilenameEditInfo({
      ...filenameEditInfo,
      operateType: "createFolder",
    });
  };

  // 重命名菜单点击事件
  const renameClick = (vo: SysFileVO) => {
    if (vo.type == "FILE") {
      setFilenameEditInfo({
        ...filenameEditInfo,
        operateType: "renameFile",
        record: vo,
        open: true,
      });
    } else {
      setFilenameEditInfo({
        ...filenameEditInfo,
        operateType: "renameFolder",
        record: vo,
        open: true,
      });
    }
  };

  // 关闭文件名输入弹窗
  const closeFilenameEditModal = () => {
    setFilenameEditInfo({
      ...filenameEditInfo,
      open: false,
    });
  };

  // 复制到菜单点击事件
  const copyToClick = () => {
    setFolderSelectInfo({
      ...folderSelectInfo,
      operateType: "copyTo",
      open: true,
    });
  };

  // 移动到菜单点击事件
  const moveToClick = () => {
    setFolderSelectInfo({
      ...folderSelectInfo,
      operateType: "moveTo",
      open: true,
    });
  };

  // 关闭文件夹选择弹窗
  const closeFolderSelectModal = () => {
    setFolderSelectInfo({
      ...folderSelectInfo,
      open: false,
    });
  };

  // 文件预览状态
  const [filePreviewInfo, setFilePreviewInfo] = useState<{
    open: boolean;
    ext: string;
    title: string;
    filePath: string;
  }>({
    open: false,
    ext: "",
    title: "",
    filePath: "",
  });

  // 关闭文件预览弹窗
  const closeFilePreviewModal = () => {
    setFilePreviewInfo({
      ...filePreviewInfo,
      ext: "",
      title: "",
      filePath: "",
      open: false,
    });
  };

  const previewFile = (vo: SysFileVO) => {
    if (vo.type != "FILE") {
      return;
    }
    setFilePreviewInfo({
      ...filePreviewInfo,
      open: true,
      ext: vo.extension,
      title: vo.name,
      filePath: FileUtil.GetFileUrl(vo.objectKey),
    });
  };

  return {
    createFileClick,
    createFolderClick,
    filenameEditInfo,
    setFilenameEditInfo,
    folderSelectInfo,
    setFolderSelectInfo,
    tableCheckboxColumnWidth,
    setTableCheckboxColumnWidth,
    selectedKeys,
    setSelectedKeys,
    menuAction,
    filemoreMenuItems,
    calcContextMenuItems,
    renameClick,
    closeFilenameEditModal,
    copyToClick,
    moveToClick,
    closeFolderSelectModal,
    filePreviewInfo,
    closeFilePreviewModal,
    previewFile,
  };
}
