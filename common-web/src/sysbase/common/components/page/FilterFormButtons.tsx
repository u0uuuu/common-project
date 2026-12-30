import {
  DownOutlined,
  ReloadOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { Button, Space } from "antd";

interface FilterFormButtonsProps {
  gutter?: number;
  style?: React.CSSProperties;
  loading?: boolean;
  collapsed?: boolean;
  collapseButtonVisible?: boolean;
  onCollapsed?: () => void;
  onSearch?: () => void;
  onReset?: () => void;
}

export function FilterFormButtons(props: FilterFormButtonsProps) {
  const {
    gutter,
    style,
    loading,
    collapsed,
    collapseButtonVisible,
    onCollapsed,
    onReset,
    onSearch,
  } = props;

  return (
    <>
      <div
        style={{
          userSelect: "none",
          ...style,
        }}
      >
        <Space wrap size={gutter}>
          <Button
            type="primary"
            icon={<SearchOutlined />}
            loading={loading}
            onClick={() => onSearch?.()}
          >
            查询
          </Button>
          <Button icon={<ReloadOutlined />} onClick={() => onReset?.()}>
            重置
          </Button>

          {collapseButtonVisible && (
            <a onClick={() => onCollapsed?.()}>
              {collapsed ? "展开" : "收起"}
              <DownOutlined
                style={{
                  transform: collapsed ? "rotate(0deg)" : "rotate(-180deg)",
                  transition: "all 0.2s ease-in-out",
                  padding: 5,
                }}
              />
            </a>
          )}
        </Space>
      </div>
    </>
  );
}
