import { Button, Space } from "antd";
import { ViewEditPermission } from "../../../modules/permission/function/components/view/ViewEditPermission";
import {
  DeleteOutlined,
  FormOutlined,
  InfoCircleOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { ViewDeletePermission } from "../../../modules/permission/function/components/view/ViewDeletePermission";
import { PopconfirmModal } from "../PopconfirmModal";
import { useSystemThemeStore } from "../../../modules/config/stores/useSystemThemeStore";

interface OperateButtonProps {
  moduleKey: string;

  viewMode?: "button" | "link";
  buttonSize?: "large" | "medium" | "small";
  textVisible?: boolean;

  createChildrenButtonVisible?: boolean;
  onCreateChildrenButtonClick?: () => void;

  editButtonVisible?: boolean;
  onEditButtonClick?: () => void;

  deleteButtonVisible?: boolean;
  onDeleteButtonClick?: () => void;

  detailsButtonVisible?: boolean;
  onDetailsButtonClick?: () => void;
}

export function OperateButton(props: OperateButtonProps) {
  const {
    moduleKey,

    viewMode = "link",
    buttonSize = "small",
    textVisible = true,

    createChildrenButtonVisible = false,
    onCreateChildrenButtonClick,

    editButtonVisible = true,
    onEditButtonClick,

    deleteButtonVisible = true,
    onDeleteButtonClick,

    detailsButtonVisible = false,
    onDetailsButtonClick,
  } = props;

  //全局配置，删除确认样式
  const deleteConfirmType = useSystemThemeStore((s) => s.deleteConfirmType);

  return (
    <>
      <Space style={{ userSelect: "none" }} size={10}>
        {/* 添加下级按钮 */}
        {createChildrenButtonVisible && viewMode == "button" && (
          <Button
            size={buttonSize}
            type={"primary"}
            icon={<PlusOutlined />}
            onClick={() => {
              onCreateChildrenButtonClick?.();
            }}
          >
            {textVisible && "添加下级"}
          </Button>
        )}

        {createChildrenButtonVisible && viewMode == "link" && (
          <a
            onClick={() => {
              onCreateChildrenButtonClick?.();
            }}
          >
            <PlusOutlined />
            <span style={{ padding: "3px" }}>{textVisible && "添加下级"}</span>
          </a>
        )}

        {/* 编辑按钮 */}
        <ViewEditPermission moduleKey={moduleKey}>
          {editButtonVisible && viewMode == "button" && (
            <Button
              size={buttonSize}
              type={"primary"}
              icon={<FormOutlined />}
              onClick={() => {
                onEditButtonClick?.();
              }}
            >
              {textVisible && "编辑"}
            </Button>
          )}

          {editButtonVisible && viewMode == "link" && (
            <a
              onClick={() => {
                onEditButtonClick?.();
              }}
            >
              <FormOutlined />
              <span style={{ padding: "3px" }}>{textVisible && "编辑"}</span>
            </a>
          )}
        </ViewEditPermission>

        {/* 删除按钮 */}
        <ViewDeletePermission moduleKey={moduleKey}>
          <PopconfirmModal
            title="提示"
            description="您确定要删除吗？"
            okText="确定"
            cancelText="取消"
            isHidden={() => {
              return deleteConfirmType != "pop";
            }}
            onConfirm={() => {
              onDeleteButtonClick?.();
            }}
          >
            {deleteButtonVisible && viewMode == "button" && (
              <Button
                danger
                size={buttonSize}
                type={"primary"}
                icon={<DeleteOutlined />}
              >
                {textVisible && "删除"}
              </Button>
            )}
            {deleteButtonVisible && viewMode == "link" && (
              <a>
                <DeleteOutlined />
                <span style={{ padding: "3px" }}>{textVisible && "删除"}</span>
              </a>
            )}
          </PopconfirmModal>
        </ViewDeletePermission>

        {/* 详情按钮 */}
        {detailsButtonVisible && viewMode == "button" && (
          <Button
            size={buttonSize}
            type={"primary"}
            icon={<InfoCircleOutlined />}
            onClick={() => {
              onDetailsButtonClick?.();
            }}
          >
            {textVisible && "详情"}
          </Button>
        )}

        {detailsButtonVisible && viewMode == "link" && (
          <a
            onClick={() => {
              onDetailsButtonClick?.();
            }}
          >
            <InfoCircleOutlined />
            <span style={{ padding: "3px" }}>{textVisible && "详情"}</span>
          </a>
        )}
      </Space>
    </>
  );
}
