import { useEffect, useState, type CSSProperties, type Key } from "react";
import { Button, Dropdown, Flex, Input, Spin, Tree } from "antd";
import { type GetProps, type TreeDataNode } from "antd";
import type { BasicDataNode, EventDataNode } from "antd/es/tree";
import { EllipsisOutlined } from "@ant-design/icons";
import { Container } from "../Container";

const { Search } = Input;

interface FilterTreeProps {
  style?: CSSProperties;
  searchPlaceholder?: string;
  treeData?: TreeDataNode[];
  treeProps?: GetProps<typeof Tree>;
  onSelect?: (
    selectedKeys: Key[],
    info: {
      event: "select";
      selected: boolean;
      node: EventDataNode<BasicDataNode | TreeDataNode>;
      selectedNodes: (BasicDataNode | TreeDataNode)[];
      nativeEvent: MouseEvent;
    },
  ) => void;
  loading?: { isLoading?: boolean; loadingText?: string };
  onRefreshClicked?: () => void;
}

export function FilterTree(props: FilterTreeProps) {
  const {
    style,
    searchPlaceholder,
    treeData,
    treeProps,
    onSelect,
    loading,
    onRefreshClicked,
  } = props;

  const [showTreeData, setShowTreeData] = useState(treeData);
  const [expandedKeys, setExpandedKeys] = useState<Key[]>([]);

  // 获取所有节点的key
  const getAllKeys = (data: TreeDataNode[] | undefined) => {
    if (!data) return [];
    const keys: Key[] = [];
    const traverse = (node: TreeDataNode) => {
      keys.push(node.key);
      if (node.children) {
        node.children.forEach(traverse);
      }
    };
    data.forEach(traverse);
    return keys;
  };

  useEffect(() => {
    setShowTreeData(treeData);
  }, [treeData]);

  useEffect(() => {
    setExpandedKeys(getAllKeys(showTreeData));
  }, [showTreeData]);

  return (
    <Container
      style={{
        overflow: "hidden",
        ...style,
      }}
    >
      <Flex
        vertical={true}
        style={{
          overflow: "hidden",
          padding: "10px",
          ...style,
        }}
      >
        <Flex flex={"0 0 auto"} gap={10}>
          {/* 搜索框 */}
          <Search
            style={{ marginBottom: 10, width: "100%" }}
            placeholder={searchPlaceholder}
          />
          <Dropdown
            trigger={["click"]}
            placement="bottom"
            menu={{
              items: [
                {
                  key: "Refresh",
                  label: "刷新列表",
                  onClick: () => {
                    onRefreshClicked?.();
                  },
                },
                {
                  key: "AllExpanded",
                  label: "展开全部",
                  onClick: () => {
                    setExpandedKeys(getAllKeys(showTreeData));
                  },
                },
                {
                  key: "NoExpanded",
                  label: "折叠全部",
                  onClick: () => {
                    setExpandedKeys([]);
                  },
                },
              ],
            }}
          >
            <Button
              icon={<EllipsisOutlined />}
              style={{ aspectRatio: "1/1" }}
            ></Button>
          </Dropdown>
        </Flex>

        <Spin spinning={loading?.isLoading} tip={loading?.loadingText}>
          <Flex
            flex={"1 1 0"}
            style={{ overflow: "auto", position: "relative" }}
          >
            {/* 树型图 */}

            <Tree
              style={{ width: "100%" }}
              treeData={showTreeData}
              expandedKeys={expandedKeys}
              onExpand={(keys) => setExpandedKeys(keys)}
              onSelect={onSelect}
              {...treeProps}
            />
          </Flex>
        </Spin>
      </Flex>
    </Container>
  );
}
