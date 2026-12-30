import {
  saasTenantOption as moduleOption,
  VO,
} from "../options/SaasTenantOption";
import { Switch, type TableColumnsType } from "antd";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { SaasTenantForm } from "../components/SaasTenantForm";
import { AvatarViewer } from "@/sysbase/common/components/AvatarViewer";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/function/stores/useViewPermissionStore";

export function SaasTenantPage() {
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
      label: "Saas租户名称",
      interComProps: {
        placeholder: "请输入Saas租户名称",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "code",
      label: "Saas租户编码",
      interComProps: {
        placeholder: "请输入Saas租户编码",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "contactName",
      label: "联系人",
      interComProps: {
        placeholder: "请输入联系人",
        allowClear: true,
      },
    },
    {
      type: "FilterButtons",
      name: "buttons",
    },
    {
      type: "Input",
      name: "contactPhone",
      label: "联系电话",
      interComProps: {
        placeholder: "请输入联系电话",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "contactEmail",
      label: "联系邮箱",
      interComProps: {
        placeholder: "请输入联系邮箱",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "logo",
      label: "Logo",
      interComProps: {
        placeholder: "请输入Logo",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "companyName",
      label: "企业名称",
      interComProps: {
        placeholder: "请输入企业名称",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "companyShortName",
      label: "企业简称",
      interComProps: {
        placeholder: "请输入企业简称",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "creditCode",
      label: "社会信用代码",
      interComProps: {
        placeholder: "请输入社会信用代码",
        allowClear: true,
      },
    },
    {
      type: "DatePicker",
      name: "expireTime",
      label: "过期时间",
      interComProps: {
        placeholder: "请选择过期时间",
        allowClear: true,
        valueFormat: "YYYY-MM-DD HH:mm:ss",
        style: { width: "100%" },
      },
    },
    {
      type: "Select",
      name: "status",
      label: "Saas租户状态",
      interComProps: {
        placeholder: "请选择Saas租户状态",
        options: [
          { label: "启用", value: 1 },
          { label: "停用", value: 0 },
        ],
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "reason",
      label: "停用原因",
      interComProps: {
        placeholder: "请输入停用原因",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "planId",
      label: "Saas套餐",
      interComProps: {
        placeholder: "请输入Saas套餐",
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
      title: "Saas租户名称",
      dataIndex: "name",
      key: "name",
      width: 200,
      render: (data: string) => data,
      align: "start",
      fixed: "left",
    },
    {
      title: "Saas租户编码",
      dataIndex: "code",
      key: "code",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "联系人",
      dataIndex: "contactName",
      key: "contactName",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "联系电话",
      dataIndex: "contactPhone",
      key: "contactPhone",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "联系邮箱",
      dataIndex: "contactEmail",
      key: "contactEmail",
      width: 200,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "Logo",
      dataIndex: "logo",
      key: "logo",
      width: 150,
      render: (data: string) => {
        return <AvatarViewer src={data} shape="square" size={64} />;
      },
      align: "center",
    },
    {
      title: "企业名称",
      dataIndex: "companyName",
      key: "companyName",
      width: 200,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "企业简称",
      dataIndex: "companyShortName",
      key: "companyShortName",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "社会信用代码",
      dataIndex: "creditCode",
      key: "creditCode",
      width: 200,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "过期时间",
      dataIndex: "expireTime",
      key: "expireTime",
      width: 200,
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
      title: "停用原因",
      dataIndex: "reason",
      key: "reason",
      width: 200,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "Saas套餐",
      dataIndex: "planId",
      key: "planId",
      width: 150,
      render: (data: string) => data,
      align: "center",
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
            console.log(record);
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
              <SaasTenantForm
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
