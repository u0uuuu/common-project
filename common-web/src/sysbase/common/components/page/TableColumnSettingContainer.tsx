import { Checkbox, Divider, type TableColumnsType } from "antd";
import { TableColumnSettingItem } from "./TableColumnSettingItem";
import type { ColumnType } from "antd/es/table";
import type { DragEndEvent, DragMoveEvent } from "@dnd-kit/core";
import { DndContext } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { restrictToParentElement } from "@dnd-kit/modifiers";
import { useMemo } from "react";
// import { useState } from "react";

interface TableColumnSettingContainerProps<T> {
  columns: TableColumnsType<T>;
  onColumnsChange: (columns: TableColumnsType<T>) => void;
  onColumnWidthChange?: (index: number, width: number) => void;
  onColumnFixedChange?: (index: number, fixed: boolean | string) => void;
  onColumnHiddenChange?: (index: number, hidden: boolean) => void;
  onResetColumns?: () => void;
  onSelectAllColumns?: (selected: boolean) => void;
}

export function TableColumnSettingContainer<T>(
  props: TableColumnSettingContainerProps<T>,
) {
  const {
    columns,
    onColumnsChange,
    onColumnWidthChange,
    onColumnFixedChange,
    onColumnHiddenChange,
    onResetColumns,
    onSelectAllColumns,
  } = props;

  const getMoveIndex = (
    array: TableColumnsType<T>,
    dragItem: DragMoveEvent,
  ) => {
    const { active, over } = dragItem;
    const activeIndex = array.findIndex((item) => item.key === active.id);
    const overIndex = array.findIndex((item) => item.key === over?.id);

    // 处理未找到索引的情况
    return {
      activeIndex: activeIndex !== -1 ? activeIndex : 0,
      overIndex: overIndex !== -1 ? overIndex : activeIndex,
    };
  };

  const dragEndEvent = (dragItem: DragEndEvent) => {
    const { active, over } = dragItem;
    if (!active || !over) return; // 处理边界情况

    const moveDataList = [...columns];
    const { activeIndex, overIndex } = getMoveIndex(moveDataList, dragItem);

    if (activeIndex !== overIndex) {
      const newDataList = arrayMove(moveDataList, activeIndex, overIndex);
      onColumnsChange(newDataList);
    }
  };

  const allColumnsSelected = useMemo(() => {
    // 如果所有列的 hidden 属性都为 false，则认为所有列都被选择
    return columns.every((column) => !column.hidden);
  }, [columns]);

  const allColumnsIndeterminate = useMemo(() => {
    // 如果有一些列被选中但不是所有列都被选中，则表示部分选中
    const visibleColumns = columns.filter((column) => !column.hidden);
    return visibleColumns.length > 0 && visibleColumns.length < columns.length;
  }, [columns]);

  return (
    <>
      <div style={{ userSelect: "none" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "5px 10px 5px 25px",
          }}
        >
          <div>
            <Checkbox
              checked={allColumnsSelected}
              indeterminate={allColumnsIndeterminate}
              onChange={(e) => onSelectAllColumns?.(e.target.checked)}
            >
              全选
            </Checkbox>
          </div>
          <div>
            <a onClick={onResetColumns}>重置</a>
          </div>
        </div>

        <Divider style={{ marginTop: "3px", marginBottom: "3px" }} />

        <DndContext
          onDragEnd={dragEndEvent}
          modifiers={[restrictToParentElement]}
        >
          <SortableContext
            items={columns.map((item) => item.key as string)}
            strategy={verticalListSortingStrategy}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              {columns.map((column, index) => (
                <TableColumnSettingItem
                  key={column.key}
                  id={column.key as string}
                  column={column as ColumnType}
                  index={index}
                  onColumnWidthChange={onColumnWidthChange}
                  onColumnFixedChange={onColumnFixedChange}
                  onColumnHiddenChange={onColumnHiddenChange}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
    </>
  );
}
