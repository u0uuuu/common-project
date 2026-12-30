import type { ColumnType } from "antd/es/table";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Checkbox, Col, Row, Slider, theme } from "antd";
import { HolderOutlined, PushpinOutlined } from "@ant-design/icons";
import { useState } from "react";

interface TableColumnSettingItemProps {
  id: string;
  column: ColumnType;
  index: number;
  onColumnWidthChange?: (index: number, width: number) => void;
  onColumnFixedChange?: (index: number, fixed: boolean | string) => void;
  onColumnHiddenChange?: (index: number, hidden: boolean) => void;
}

export function TableColumnSettingItem(props: TableColumnSettingItemProps) {
  const {
    id,
    column,
    index,
    onColumnWidthChange,
    onColumnFixedChange,
    onColumnHiddenChange,
  } = props;
  const { setNodeRef, attributes, listeners, transform, transition } =
    useSortable({
      id: id,
      transition: {
        duration: 500,
        easing: "cubic-bezier(0.25, 1, 0.5, 1)",
      },
    });
  const styles = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const { token } = theme.useToken();
  //固定列鼠标Hover
  const [pinLeftHover, setPinLeftHover] = useState(false);
  const [pinRightHover, setPinRightHover] = useState(false);

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      style={{
        width: "300px",
        ...styles,
      }}
    >
      <Row align="middle" gutter={8}>
        <Col span={2}>
          <div
            style={{
              width: "100%",
              height: "100%",
              cursor: "move",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              // backgroundColor: "rgba(0, 0, 0, 0.05)",
            }}
            {...listeners}
          >
            <HolderOutlined
              style={{
                fontSize: "17px",
                // color: "black",
              }}
            />
          </div>
        </Col>
        <Col span={9}>
          <Checkbox
            checked={!column.hidden}
            onChange={(e) => onColumnHiddenChange?.(index, !e.target.checked)}
          >
            {(column.title || "") as string}
          </Checkbox>
        </Col>
        <Col span={9}>
          <Slider
            value={column.width as number}
            min={1}
            max={500}
            step={1}
            onChange={(value) => onColumnWidthChange?.(index, value)}
            styles={{
              track: {
                backgroundColor: token.colorPrimary,
              },
            }}
          />
        </Col>
        <Col span={2}>
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
            }}
            onClick={() => {
              if (column.fixed === "start") {
                onColumnFixedChange?.(index, false);
              } else {
                onColumnFixedChange?.(index, "start");
              }
            }}
            onMouseEnter={() => setPinLeftHover(true)}
            onMouseLeave={() => setPinLeftHover(false)}
          >
            <PushpinOutlined
              style={{
                fontSize: "20px",
                color: column.fixed === "start" ? token.colorPrimary : "#ccc",
                transform: pinLeftHover ? "scale(1.2)" : "scale(1)",
                transition: "all 0.3s ease",
              }}
            />
          </div>
        </Col>
        <Col span={2}>
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
            }}
            onClick={() => {
              if (column.fixed === "end") {
                onColumnFixedChange?.(index, false);
              } else {
                onColumnFixedChange?.(index, "end");
              }
            }}
            onMouseEnter={() => setPinRightHover(true)}
            onMouseLeave={() => setPinRightHover(false)}
          >
            <PushpinOutlined
              style={{
                fontSize: "20px",
                color: column.fixed === "end" ? token.colorPrimary : "#ccc",
                transform: pinRightHover ? "scale(-1.2 ,1.2)" : "scaleX(-1)",
                transition: "all 0.3s ease",
              }}
            />
          </div>
        </Col>
      </Row>
    </div>
  );
}
