import {
  storageProviderOption as moduleOption,
  VO,
} from "../options/StorageProviderOption";
import { Switch, type TableColumnsType } from "antd";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { StorageProviderForm } from "../components/StorageProviderForm";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/function/stores/useViewPermissionStore";
export function StorageProviderPage() {
  //模板数据
  const {
    editFormInstance,
    modulePageRef,
    pageInfo,
    setPageInfo,
    statusLoadingIds,
    addStatusLoadingId,
    removeStatusLoadingId,
  } = useModulePage<VO>();

  //筛选表单配置项
  const filterFormItems = [
    {
      type: "Input",
      name: "name",
      label: "存储位置名称",
      interComProps: { allowClear: true, placeholder: "请输入存储位置名称" },
    },
    {
      type: "Input",
      name: "code",
      label: "存储位置编码",
      interComProps: { allowClear: true, placeholder: "请输入存储位置编码" },
    },
    {
      type: "Select",
      name: "type",
      label: "存储类型",
      interComProps: {
        allowClear: true,
        options: [
          { label: "本地存储（LOCAL）", value: "LOCAL" },
          { label: "对象存储（S3）", value: "S3" },
        ],
      },
    },
    {
      type: "Select",
      name: "status",
      label: "状态",
      interComProps: {
        allowClear: true,
        options: [
          { label: "启用", value: 1 },
          { label: "停用", value: 0 },
        ],
      },
    },
    {
      type: "Input",
      name: "remark",
      label: "备注",
      interComProps: { allowClear: true, placeholder: "请输入备注" },
    },
    { type: "FilterButtons", name: "buttons" },
  ];

  //表格列配置
  const tableColumns: TableColumnsType<VO> = [
    {
      title: "序号",
      key: "index",
      width: 100,
      align: "center",
      fixed: "left",
      render: (_, __, index) => {
        return (pageInfo.pageNum - 1) * pageInfo.pageSize + index + 1;
      },
    },
    {
      title: "存储位置名称",
      dataIndex: "name",
      key: "name",
      width: 190,
      ellipsis: true,
    },
    {
      title: "存储位置编码",
      dataIndex: "code",
      key: "code",
      width: 190,
      ellipsis: true,
    },
    {
      title: "存储类型",
      dataIndex: "type",
      key: "type",
      width: 110,
      ellipsis: true,
    },
    {
      title: "服务端点",
      dataIndex: "endpoint",
      key: "endpoint",
      width: 190,
      ellipsis: true,
    },
    {
      title: "存储桶名称",
      dataIndex: "bucket",
      key: "bucket",
      width: 190,
      ellipsis: true,
    },
    {
      title: "存储区域",
      dataIndex: "region",
      key: "region",
      width: 190,
      ellipsis: true,
    },
    {
      title: "路径访问模式",
      dataIndex: "pathStyle",
      key: "pathStyle",
      width: 190,
      ellipsis: true,
      render: (value: boolean, row: VO) =>
        row.type === "S3" ? (value ? "是" : "否") : "—",
    },
    {
      title: "基础路径",
      dataIndex: "basePath",
      key: "basePath",
      width: 190,
      ellipsis: true,
    },
    {
      title: "排序",
      dataIndex: "sort",
      key: "sort",
      width: 110,
      ellipsis: true,
    },
    {
      title: "状态",
      dataIndex: "status",
      key: "status",
      width: 110,
      ellipsis: true,
      render: (status: number, record: VO) => (
        <Switch
          checkedChildren="启用"
          unCheckedChildren="停用"
          checked={status === 1}
          loading={statusLoadingIds.includes(record.id)}
          onChange={() => modulePageRef.current?.toggleStatus(record)}
        />
      ),
    },
    {
      title: "备注",
      dataIndex: "remark",
      key: "remark",
      width: 220,
      ellipsis: true,
    },
    {
      title: "操作",
      hidden: !hasOperateViewPermission(moduleOption.module),
      key: "action",
      render: (_, record: VO) => (
        <OperateButton
          moduleKey={moduleOption.module}
          onEditButtonClick={() => {
            modulePageRef.current?.edit(record);
          }}
          onDeleteButtonClick={() => {
            modulePageRef.current?.delete(record);
          }}
        />
      ),
      width: 180,
      fixed: "right",
      align: "center",
    },
  ];

  return (
    <>
      <div style={{ height: "100%", width: "100%" }}>
        <ModulePage<VO>
          ref={modulePageRef}
          moduleOption={moduleOption}
          //==================================================
          //顶部筛选
          filterFormItems={filterFormItems}
          //==================================================
          //表格
          tableColumns={tableColumns}
          onTableItemStatusChangeStart={addStatusLoadingId}
          onTableItemStatusChangeFinish={removeStatusLoadingId}
          //==================================================
          //分页
          onPaginationChange={setPageInfo}
          //==================================================
          //编辑窗口
          editFormInstance={editFormInstance}
          editModalForm={(handleSubmit: (values: object) => void) => {
            return (
              <StorageProviderForm
                formInstance={editFormInstance}
                handleSubmit={handleSubmit}
              />
            );
          }}
        />
      </div>
    </>
  );
}
