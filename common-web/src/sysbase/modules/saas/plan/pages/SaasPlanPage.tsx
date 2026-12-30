import {
  saasPlanOption as moduleOption,
  VO,
} from "../options/SaasPlanOption";
import { Switch, type TableColumnsType } from "antd";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { SaasPlanForm } from "../components/SaasPlanForm";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/function/stores/useViewPermissionStore";

export function SaasPlanPage() {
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

  //筛选表单配置
  const filterFormItems = [
    {
      type: "Input",
      name: "name",
      label: "Saas套餐名称",
      interComProps: {
        placeholder: "请输入Saas套餐名称",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "code",
      label: "Saas套餐编码",
      interComProps: {
        placeholder: "请输入Saas套餐编码",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "type",
      label: "Saas套餐类型",
      interComProps: {
        placeholder: "请输入Saas套餐类型",
        allowClear: true,
      },
    },
    {
      type: "FilterButtons",
      name: "buttons",
    },
    {
      type: "InputNumber",
      name: "userLimit",
      label: "用户数限制",
      interComProps: {
        placeholder: "请输入用户数限制",
        allowClear: true,
        style: { width: "100%" },
      },
    },
    {
      type: "InputNumber",
      name: "deptLimit",
      label: "部门数限制",
      interComProps: {
        placeholder: "请输入部门数限制",
        allowClear: true,
        style: { width: "100%" },
      },
    },
    {
      type: "InputNumber",
      name: "postLimit",
      label: "岗位数限制",
      interComProps: {
        placeholder: "请输入岗位数限制",
        allowClear: true,
        style: { width: "100%" },
      },
    },
    {
      type: "InputNumber",
      name: "roleLimit",
      label: "角色数限制",
      interComProps: {
        placeholder: "请输入角色数限制",
        allowClear: true,
        style: { width: "100%" },
      },
    },
    {
      type: "InputNumber",
      name: "price",
      label: "Saas套餐价格",
      interComProps: {
        placeholder: "请输入Saas套餐价格",
        allowClear: true,
        style: { width: "100%" },
      },
    },
    {
      type: "Select",
      name: "status",
      label: "Saas套餐状态",
      interComProps: {
        placeholder: "请选择Saas套餐状态",
        options: [
          { label: "启用", value: 1 },
          { label: "停用", value: 0 },
        ],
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
      type: "Input",
      name: "createBy",
      label: "创建人",
      interComProps: {
        placeholder: "请输入创建人",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "updateBy",
      label: "更新人",
      interComProps: {
        placeholder: "请输入更新人",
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
    {
      type: "Input",
      name: "tenantName",
      label: "Saas租户名称",
      interComProps: {
        placeholder: "请输入Saas租户名称",
        allowClear: true,
      },
    },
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
      title: "Saas套餐名称",
      dataIndex: "name",
      key: "name",
      width: 200,
      render: (data: string) => data,
      align: "start",
      fixed: "left",
    },
    {
      title: "Saas套餐编码",
      dataIndex: "code",
      key: "code",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "Saas套餐类型",
      dataIndex: "type",
      key: "type",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "用户数限制",
      dataIndex: "userLimit",
      key: "userLimit",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "部门数限制",
      dataIndex: "deptLimit",
      key: "deptLimit",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "岗位数限制",
      dataIndex: "postLimit",
      key: "postLimit",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "角色数限制",
      dataIndex: "roleLimit",
      key: "roleLimit",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "Saas套餐价格",
      dataIndex: "price",
      key: "price",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "是否启用",
      dataIndex: "status",
      key: "status",
      width: 150,
      align: "center",
      render: (status: number, record: VO) => (
        <Switch
          checkedChildren="启用"
          unCheckedChildren="停用"
          checked={status === 1}
          loading={statusLoadingIds.includes(record.id)}
          onChange={() => {
            modulePageRef.current?.toggleStatus(record);
          }}
        />
      ),
    },
    {
      title: "备注",
      dataIndex: "remark",
      key: "remark",
      width: 200,
      align: "start",
      render: (data: string) => data,
    },
    {
      title: "创建时间",
      dataIndex: "createTime",
      key: "createTime",
      width: 200,
      align: "center",
    },
    {
      title: "创建人名称",
      dataIndex: "createByName",
      key: "createByName",
      width: 150,
      align: "center",
    },
    {
      title: "更新时间",
      dataIndex: "updateTime",
      key: "updateTime",
      width: 200,
      align: "center",
    },
    {
      title: "更新人名称",
      dataIndex: "updateByName",
      key: "updateByName",
      width: 150,
      align: "center",
    },
    {
      title: "Saas租户名称",
      dataIndex: "tenantName",
      key: "tenantName",
      width: 150,
      align: "center",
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
      fixed: "right",
      width: 350,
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
              <SaasPlanForm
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
