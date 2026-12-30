import {
  sysFieldPermissionOption as moduleOption,
  VO,
} from "../options/SysFieldPermissionOption";
import { Switch, type TableColumnsType } from "antd";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { SysFieldPermissionForm } from "../components/SysFieldPermissionForm";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/module/stores/useViewPermissionStore";

export function SysFieldPermissionPage() {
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
      name: "targetType",
      label: "目标类型",
      interComProps: {
        placeholder: "请输入目标类型",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "targetName",
      label: "目标名称",
      interComProps: {
        placeholder: "请输入目标名称",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "moduleName",
      label: "模块名称",
      interComProps: {
        placeholder: "请输入模块名称",
        allowClear: true,
      },
    },
    {
      type: "FilterButtons",
      name: "buttons",
    },
    {
      type: "Input",
      name: "fieldName",
      label: "模块字段名称",
      interComProps: {
        placeholder: "请输入模块字段名称",
        allowClear: true,
      },
    },
    {
      type: "Select",
      name: "maskStrategy",
      label: "脱敏类型",
      interComProps: {
        placeholder: "请选择脱敏类型",
        options: [
          { label: "不脱敏", value: "NONE" },
          { label: "部分脱敏", value: "PART" },
          { label: "不显示", value: "HIDE" },
          { label: "全部星号", value: "ALL" },
          { label: "MD5", value: "MD5" },
          { label: "SHA1", value: "SHA1" },
          { label: "SHA256", value: "SHA256" },
          { label: "SHA512", value: "SHA512" },
          { label: "Base64", value: "BASE64" },
          { label: "Hex", value: "HEX" },
          { label: "URL", value: "URL" },
          { label: "Email", value: "EMAIL" },
          { label: "Phone", value: "PHONE" },
          { label: "身份证", value: "IDCARD" },
          { label: "地址", value: "ADDRESS" },
        ],
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "maskPattern",
      label: "脱敏规则",
      interComProps: {
        placeholder: "请输入脱敏规则",
        allowClear: true,
      },
    },
    {
      type: "Select",
      name: "editable",
      label: "是否可编辑",
      interComProps: {
        placeholder: "请选择是否可编辑",
        options: [
          { label: "是", value: true },
          { label: "否", value: false },
        ],
        allowClear: true,
      },
    },
    {
      type: "Select",
      name: "readable",
      label: "是否可读",
      interComProps: {
        placeholder: "请选择是否可读",
        options: [
          { label: "是", value: true },
          { label: "否", value: false },
        ],
        allowClear: true,
      },
    },
    {
      type: "InputNumber",
      name: "priority",
      label: "优先级",
      interComProps: {
        placeholder: "请输入优先级",
        allowClear: true,
        style: { width: "100%" },
      },
    },
    {
      type: "Select",
      name: "status",
      label: "状态",
      interComProps: {
        placeholder: "请选择状态",
        options: [
          { label: "启用", value: 1 },
          { label: "停用", value: 0 },
        ],
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "description",
      label: "描述",
      interComProps: {
        placeholder: "请输入描述",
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
      label: "租户名称",
      interComProps: {
        placeholder: "请输入租户名称",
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
      title: "目标类型",
      dataIndex: "targetType",
      key: "targetType",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "目标名称",
      dataIndex: "targetName",
      key: "targetName",
      width: 200,
      render: (data: string) => data,
      align: "start",
      fixed: "left",
    },
    {
      title: "模块名称",
      dataIndex: "module",
      key: "module",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "模块字段名称",
      dataIndex: "field",
      key: "field",
      width: 200,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "脱敏类型",
      dataIndex: "strategy",
      key: "strategy",
      width: 200,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "脱敏规则",
      dataIndex: "pattern",
      key: "pattern",
      width: 200,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "是否可编辑",
      dataIndex: "editable",
      key: "editable",
      width: 150,
      align: "center",
      render: (editable: boolean) => (editable ? "是" : "否"),
    },
    {
      title: "优先级",
      dataIndex: "priority",
      key: "priority",
      width: 150,
      align: "center",
      render: (data: number) => data,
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
      title: "描述",
      dataIndex: "description",
      key: "description",
      width: 250,
      render: (data: string) => data,
    },
    {
      title: "备注",
      dataIndex: "remark",
      key: "remark",
      width: 250,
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
      title: "租户名称",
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
              <SysFieldPermissionForm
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
