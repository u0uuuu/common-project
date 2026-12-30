import {
  aiProviderOption as moduleOption,
  VO,
} from "../options/AiProviderOption";
import { Switch, Button, type TableColumnsType } from "antd";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { AiProviderForm } from "../components/AiProviderForm";
import { FileUtil } from "@/sysbase/common/utils/FileUtil";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/function/stores/useViewPermissionStore";

export function AiProviderPage() {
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
      label: "名称",
      interComProps: {
        placeholder: "请输入名称",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "code",
      label: "编码",
      interComProps: {
        placeholder: "请输入编码",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "apiUrl",
      label: "API地址",
      interComProps: {
        placeholder: "请输入API地址",
        allowClear: true,
      },
    },
    {
      type: "FilterButtons",
      name: "buttons",
    },
    {
      type: "Input",
      name: "protocol",
      label: "协议",
      interComProps: {
        placeholder: "请输入协议",
        allowClear: true,
      },
    },
    {
      type: "Select",
      name: "type",
      label: "类型",
      interComProps: {
        placeholder: "请选择类型",
        options: [
          { label: "本地", value: "local" },
          { label: "云端", value: "cloud" },
        ],
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "website",
      label: "官网",
      interComProps: {
        placeholder: "请输入官网",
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
      render: (_, __, index) => {
        return (pageInfo.pageNum - 1) * pageInfo.pageSize + index + 1;
      },
    },
    {
      title: "名称",
      dataIndex: "name",
      key: "name",
      width: 200,
      render: (data: string) => data,
      align: "start",
    },
    {
      title: "编码",
      dataIndex: "code",
      key: "code",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "API地址",
      dataIndex: "apiUrl",
      key: "apiUrl",
      width: 450,
      render: (data: string) => {
        return <Button type="link">{data}</Button>;
      },
      align: "left",
    },
    {
      title: "协议",
      dataIndex: "protocol",
      key: "protocol",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "类型",
      dataIndex: "type",
      key: "type",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "官网",
      dataIndex: "website",
      key: "website",
      width: 300,
      render: (data: string) => {
        return <Button type="link">{data}</Button>;
      },
      align: "left",
    },
    {
      title: "Logo",
      dataIndex: "logo",
      key: "logo",
      width: 200,
      render: (data: string) => {
        return (
          <img
            style={{
              objectFit: "contain",
            }}
            width={160}
            src={FileUtil.GetFileUrl(data)}
          />
        );
      },
      align: "center",
    },
    {
      title: "是否启用",
      dataIndex: "status",
      key: "status",
      width: 150,
      align: "center",
      render: (_, record: VO) => (
        <Switch
          checkedChildren="启用"
          unCheckedChildren="停用"
          checked={record.status === 1}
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
      render: (data: string) => data,
      align: "left",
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
              <AiProviderForm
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
