import type { TableColumnsType } from "antd";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/function/stores/useViewPermissionStore";
import { ConfigForm } from "../components/ConfigForm";
import { configOption as moduleOption, type VO } from "../options/ConfigOption";

/** 配置管理页。 */
export function ConfigPage() {
  // 模板数据
  const { editFormInstance, modulePageRef, pageInfo, setPageInfo } =
    useModulePage<VO>();

  // 筛选表单配置项，与 ConfigQuery 对应
  const filterFormItems = [
    {
      type: "Input",
      name: "configKey",
      label: "配置键",
      interComProps: { placeholder: "请输入配置键", allowClear: true },
    },
    {
      type: "Input",
      name: "configValue",
      label: "配置值",
      interComProps: { placeholder: "请输入配置值", allowClear: true },
    },
    { type: "FilterButtons", name: "buttons" },
  ];

  // 表格列配置
  const tableColumns: TableColumnsType<VO> = [
    {
      title: "序号",
      key: "index",
      width: 80,
      fixed: "left",
      align: "center",
      render: (_, __, index) =>
        (pageInfo.pageNum - 1) * pageInfo.pageSize + index + 1,
    },
    {
      title: "配置键",
      dataIndex: "configKey",
      key: "configKey",
      width: 240,
      ellipsis: true,
    },
    {
      title: "配置值",
      dataIndex: "configValue",
      key: "configValue",
      width: 360,
      ellipsis: true,
    },
    {
      title: "创建时间",
      dataIndex: "createTime",
      key: "createTime",
      width: 180,
      align: "center",
    },
    {
      title: "更新时间",
      dataIndex: "updateTime",
      key: "updateTime",
      width: 180,
      align: "center",
    },
    {
      title: "操作",
      key: "action",
      hidden: !hasOperateViewPermission(moduleOption.module),
      fixed: "right",
      width: 180,
      align: "center",
      render: (_, record) => (
        <OperateButton
          moduleKey={moduleOption.module}
          onEditButtonClick={() => modulePageRef.current?.edit(record)}
          onDeleteButtonClick={() => modulePageRef.current?.delete(record)}
        />
      ),
    },
  ];

  return (
    <div style={{ height: "100%", width: "100%" }}>
      <ModulePage<VO>
        ref={modulePageRef}
        moduleOption={moduleOption}
        filterFormItems={filterFormItems}
        tableColumns={tableColumns}
        onPaginationChange={setPageInfo}
        editFormInstance={editFormInstance}
        editModalForm={(handleSubmit) => (
          <ConfigForm formInstance={editFormInstance} handleSubmit={handleSubmit} />
        )}
      />
    </div>
  );
}
