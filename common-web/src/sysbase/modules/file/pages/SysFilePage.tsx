import { sysFileOption as moduleOption, VO } from "../options/SysFileOption";
import {
  Button,
  Dropdown,
  Menu,
  Progress,
  Space,
  Tag,
  Tooltip,
  type MenuProps,
  type TableColumnsType,
} from "antd";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import {
  EyeOutlined,
  DownloadOutlined,
  ShareAltOutlined,
  DeleteOutlined,
  UploadOutlined,
  PlusOutlined,
  FileOutlined,
  FolderOutlined,
  HeartOutlined,
  HistoryOutlined,
  FileTextOutlined,
  PictureOutlined,
  VideoCameraOutlined,
  AudioOutlined,
} from "@ant-design/icons";
import "../styles/SysFilePage.css";
import { FileUtil } from "@/sysbase/common/utils/FileUtil";
import { FileIcon } from "../components/FileIcon";
import { FileMoreAction } from "../components/FileMoreAction";
import { FilenameInputModal } from "../components/FilenameInputModal";
import { FolderSelectModal } from "../components/FolderSelectModal";
import { useSysFile } from "../hooks/useSysFile";
import { Container } from "@/sysbase/common/components/Container";
import { FilePreview } from "../components/FilePreview";

export function SysFilePage() {
  //模板数据
  const { modulePageRef } = useModulePage<VO>();

  const {
    createFileClick,
    createFolderClick,
    filenameEditInfo,
    folderSelectInfo,
    menuAction,
    filemoreMenuItems,
    calcContextMenuItems,
    tableCheckboxColumnWidth,
    setTableCheckboxColumnWidth,
    selectedKeys,
    setSelectedKeys,
    closeFilenameEditModal,
    renameClick,
    copyToClick,
    moveToClick,
    closeFolderSelectModal,
    filePreviewInfo,
    closeFilePreviewModal,
    previewFile,
  } = useSysFile();

  const previewEvent = (vo: VO) => {
    // 预览文件
    console.log("预览文件", vo);
    previewFile(vo);
  };

  const createFileEvent = (name: string) => {
    // 创建文件
    console.log("创建文件", name);
  };

  const createFolderEvent = (name: string) => {
    // 创建文件夹
    console.log("创建文件夹", name);
  };

  const renameEvent = (record: VO, newName: string) => {
    // 重命名文件
    console.log("重命名文件", record, newName);
  };

  const copyEvent = (folderId: string) => {
    // 复制文件
    console.log("复制文件", folderId);
  };

  const moveEvent = (folderId: string) => {
    // 移动文件
    console.log("移动文件", folderId);
  };

  const deleteEvent = () => {
    // 删除文件
    console.log("删除文件");
  };

  //筛选表单配置项
  const filterFormItems = [
    {
      type: "Input",
      name: "name",
      label: "文件名",
      interComProps: {
        placeholder: "请输入文件名",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "extension",
      label: "扩展名",
      interComProps: {
        placeholder: "请输入扩展名",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "size",
      label: "文件大小",
      interComProps: {
        placeholder: "请输入文件大小",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "remark",
      label: "备注",
      interComProps: {
        placeholder: "请输入备注",
        allowClear: true,
      },
    },
    {
      type: "DatePicker.RangePicker",
      name: "createTimeRange",
      label: "创建时间",
      interComProps: {
        placeholder: "请选择创建时间",
        allowClear: true,
        valueFormat: "YYYY-MM-DD HH:mm:ss",
        style: { width: "100%" },
      },
    },
    {
      type: "DatePicker.RangePicker",
      name: "updateTimeRange",
      label: "更新时间",
      interComProps: {
        placeholder: "请选择更新时间",
        allowClear: true,
        valueFormat: "YYYY-MM-DD HH:mm:ss",
        style: { width: "100%" },
      },
    },
  ];

  //表格列配置
  const tableColumns: TableColumnsType<VO> = [
    {
      title:
        selectedKeys.length > 0 && tableCheckboxColumnWidth > 0
          ? `已选中 ${selectedKeys.length} 项`
          : "文件名",
      dataIndex: "name",
      key: "name",
      width: 500,
      align: "left",
      fixed: "left",
      render: (name: string, record: VO) => {
        return (
          <>
            <div
              className="sys-file-name-cell"
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  width: "fit-content",
                  cursor: "pointer",
                }}
                className="sys-file-name-color"
              >
                <FileIcon vo={record} />
                <span style={{ fontSize: "inherit" }}>{name}</span>
              </div>

              {/* 使用 CSS 控制整行悬停显示，避免触发整个页面重新渲染。 */}
              <div className="sys-file-name-actions">
                <Space size={10}>
                  <Tooltip title="预览">
                    <a role="button" tabIndex={0} aria-label="预览">
                      <EyeOutlined />
                    </a>
                  </Tooltip>
                  <Tooltip title="下载">
                    <a role="button" tabIndex={0} aria-label="下载">
                      <DownloadOutlined />
                    </a>
                  </Tooltip>
                  <Tooltip title="分享">
                    <a role="button" tabIndex={0} aria-label="分享">
                      <ShareAltOutlined />
                    </a>
                  </Tooltip>
                  <Tooltip title="移入回收站">
                    <a role="button" tabIndex={0} aria-label="移入回收站">
                      <DeleteOutlined />
                    </a>
                  </Tooltip>
                  <FileMoreAction items={filemoreMenuItems} />
                </Space>
              </div>
            </div>
          </>
        );
      },
    },
    {
      title: "文件大小",
      dataIndex: "size",
      key: "size",
      width: 150,
      align: "center",
      render: (bytes: number) => FileUtil.formatFileSize(bytes),
    },
    {
      title: "修改时间",
      dataIndex: "updateTime",
      key: "updateTime",
      width: 200,
      align: "center",
    },
    {
      title: "标签",
      // dataIndex: "tags",
      key: "tags",
      width: 200,
      align: "center",
      render: () => {
        return (
          <Tag color="blue" variant="outlined" style={{ padding: "3px 6px" }}>
            无标签
          </Tag>
        );
      },
    },
    {
      title: "存储位置",
      dataIndex: "storageType",
      key: "storageType",
      width: 150,
      align: "center",
      render: (type: string) => {
        if (type === "LOCAL") {
          return (
            <Tag color="blue" variant="outlined" style={{ padding: "3px 6px" }}>
              本地存储
            </Tag>
          );
        } else if (type === "CLOUD") {
          return <Tag color="blue">云存储</Tag>;
        }
        return type;
      },
    },

    {
      title: "创建时间",
      dataIndex: "createTime",
      key: "createTime",
      width: 200,
      align: "center",
    },
    // {
    //   title: "创建人名称",
    //   dataIndex: "createByName",
    //   key: "createByName",
    //   width: 150,
    //   align: "center",
    // },

    {
      title: "备注",
      dataIndex: "remark",
      key: "remark",
      align: "left",
    },
    // {
    //   title: "更新人名称",
    //   dataIndex: "updateByName",
    //   key: "updateByName",
    //   width: 150,
    //   align: "center",
    // },
    // {
    //   title: "租户名称",
    //   dataIndex: "tenantName",
    //   key: "tenantName",
    //   width: 150,
    //   align: "center",
    // },
  ];

  const title = (
    <>
      <span style={{ paddingLeft: 8, fontWeight: "400" }}>
        <Space>
          {/* <a>返回上一级</a> */}
          <span>
            路径：<a>根目录</a> &gt; <a>云下载</a> &gt; <span>VSCode</span>
          </span>
        </Space>
      </span>
    </>
  );

  const actionButtons = (
    <>
      <Space>
        {/* 上传 */}
        <Dropdown
          trigger={["hover"]}
          menu={{
            items: [
              {
                key: "uploadFile",
                label: "上传文件",
                icon: <FileOutlined />,
              },
              {
                key: "uploadFolder",
                label: "上传文件夹",
                icon: <FolderOutlined />,
              },
            ],
          }}
        >
          <Button type="primary" icon={<UploadOutlined />}>
            上传
          </Button>
        </Dropdown>

        {/* 新建 */}
        <Dropdown
          trigger={["hover"]}
          menu={{
            items: [
              {
                key: "createFile",
                label: "新建文件",
                icon: <FileOutlined />,
                onClick: () => {
                  createFileClick();
                },
              },
              {
                key: "createFolder",
                label: "新建文件夹",
                icon: <FolderOutlined />,
                onClick: () => {
                  createFolderClick();
                },
              },
            ],
          }}
        >
          <Button type="default" icon={<PlusOutlined />}>
            新建
          </Button>
        </Dropdown>

        {/* 批量操作 */}
        <Button
          type="default"
          icon={<PlusOutlined />}
          onClick={() => {
            if (tableCheckboxColumnWidth == 0) {
              setTableCheckboxColumnWidth(39);
            } else {
              setTableCheckboxColumnWidth(0);
              modulePageRef.current?.clearSelectedKeys();
            }
          }}
        >
          {tableCheckboxColumnWidth == 0 ? "批量操作" : "取消批量操作"}
        </Button>
      </Space>
    </>
  );

  type MenuItem = Required<MenuProps>["items"][number];

  const menuItems: MenuItem[] = [
    { key: "all", icon: <FolderOutlined />, label: "全部文件" },
    { key: "recent", icon: <HistoryOutlined />, label: "最近使用" },
    { key: "favorites", icon: <HeartOutlined />, label: "我的收藏" },
    { key: "shares", icon: <ShareAltOutlined />, label: "我的分享" },
    {
      key: "categories",
      type: "group",
      label: "文件分类",
      children: [
        { key: "documents", icon: <FileTextOutlined />, label: "文档" },
        { key: "images", icon: <PictureOutlined />, label: "图片" },
        { key: "videos", icon: <VideoCameraOutlined />, label: "视频" },
        { key: "audio", icon: <AudioOutlined />, label: "音频" },
        { key: "others", icon: <FileOutlined />, label: "其他" },
      ],
    },
    { type: "divider" },
    { key: "recycleBin", icon: <DeleteOutlined />, label: "回收站" },
  ];

  return (
    <div style={{ height: "100%", width: "100%", display: "flex" }}>
      {/* 分类菜单 */}
      <div
        style={{
          width: "256px",
          height: "100%",
          flex: "0 0 auto",
          padding: "12px 0 12px 12px",
        }}
      >
        <Container style={{ height: "100%", width: "100%" }}>
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                flex: 1,
                minHeight: 0,
                overflowY: "auto",
                userSelect: "none",
              }}
            >
              <Menu
                style={{ width: "100%", height: "100%" }}
                defaultSelectedKeys={["all"]}
                mode="inline"
                items={menuItems}
              />
            </div>

            <div style={{ flex: "0 0 auto", padding: "10px" }}>
              <div style={{ fontSize: 16, padding: "0 0 6px 2px" }}>
                空间: 10 / 100G
              </div>
              <Progress
                style={{ paddingBottom: 10 }}
                percent={10}
                format={() => ""}
                size={[300, 15]}
              />
            </div>
          </div>
        </Container>
      </div>

      {/* 文件列表 */}
      <div
        className="sys-file-page"
        style={{ height: "100%", minWidth: 0, flex: 1 }}
      >
        <ModulePage<VO>
          ref={modulePageRef}
          moduleOption={moduleOption}
          //==================================================
          //顶部筛选
          filterFormItems={filterFormItems}
          //==================================================
          //表格
          tableCheckboxColumnWidth={tableCheckboxColumnWidth}
          tableColumns={tableColumns}
          // 根据当前右键文件及更新后的选中项生成菜单，供 ModulePage 整行右键使用。
          tableRowContextMenuItems={(_, selectedRowKeys) => {
            return calcContextMenuItems(selectedRowKeys);
          }}
          onTableSelectChange={setSelectedKeys}
          selectOnTableRowClick={true}
          onTableRowContextMenuItemClick={(key, record) => {
            // console.log("点击了右键菜单项", key, record);
            setTimeout(() => {
              if (key === menuAction.preview) {
                previewEvent(record);
              } else if (key === menuAction.copyTo) {
                copyToClick();
              } else if (key === menuAction.moveTo) {
                moveToClick();
              } else if (key === menuAction.rename) {
                renameClick(record);
              } else if (key === menuAction.delete) {
                deleteEvent();
              }
            }, 300);
          }}
          //==================================================
          title={title}
          createButton={false}
          deleteButton={false}
          actionButtonsLeft={actionButtons}
        />

        {/* 文件名称输入弹窗 */}
        <FilenameInputModal
          open={filenameEditInfo.open}
          operateType={filenameEditInfo.operateType}
          record={filenameEditInfo.record}
          onOk={(operateType, newName, record) => {
            console.log(operateType, newName, record);
            closeFilenameEditModal();
            if (operateType === "createFile") {
              createFileEvent(newName);
            } else if (operateType === "createFolder") {
              createFolderEvent(newName);
            } else if (
              operateType === "renameFile" ||
              operateType === "renameFolder"
            ) {
              if (!record) return;
              renameEvent(record, newName);
            }
          }}
          onCancel={closeFilenameEditModal}
        />

        {/* 文件夹选择 */}
        <FolderSelectModal
          open={folderSelectInfo.open}
          operateType={folderSelectInfo.operateType}
          onOk={(operateType, targetParentId) => {
            console.log("选择了文件夹: " + targetParentId);
            closeFolderSelectModal();
            if (operateType === menuAction.copyTo) {
              copyEvent(targetParentId);
            } else if (operateType === menuAction.moveTo) {
              moveEvent(targetParentId);
            }
          }}
          onCancel={closeFolderSelectModal}
        />

        {/* 文件预览 */}
        <FilePreview
          open={filePreviewInfo.open}
          ext={filePreviewInfo.ext}
          title={filePreviewInfo.title}
          filePath={filePreviewInfo.filePath}
          onClose={closeFilePreviewModal}
        />
      </div>
    </div>
  );
}
