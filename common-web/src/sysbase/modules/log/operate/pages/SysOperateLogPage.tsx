import {
  sysOperateLogOption as moduleOption,
  VO,
} from "../options/SysOperateLogOption";
import { type TableColumnsType } from "antd";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/module/stores/useViewPermissionStore";

export function SysOperateLogPage() {
  //模板数据
  const { modulePageRef, pageInfo, setPageInfo } = useModulePage<VO>();

  //筛选表单配置
  const filterFormItems = [
    {
      type: "Input",
      name: "username",
      label: "操作人用户名",
      interComProps: {
        placeholder: "请输入操作人用户名",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "nickname",
      label: "操作人昵称或姓名",
      interComProps: {
        placeholder: "请输入操作人昵称或姓名",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "module",
      label: "模块",
      interComProps: {
        placeholder: "请输入模块",
        allowClear: true,
      },
    },
    {
      type: "FilterButtons",
      name: "buttons",
    },
    {
      type: "Input",
      name: "name",
      label: "操作名称",
      interComProps: {
        placeholder: "请输入操作名称",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "type",
      label: "操作类型",
      interComProps: {
        placeholder: "请输入操作类型",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "requestMethod",
      label: "请求方法",
      interComProps: {
        placeholder: "请输入请求方法",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "requestUrl",
      label: "请求地址",
      interComProps: {
        placeholder: "请输入请求地址",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "requestParams",
      label: "请求参数",
      interComProps: {
        placeholder: "请输入请求参数",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "requestResult",
      label: "请求结果",
      interComProps: {
        placeholder: "请输入请求结果",
        allowClear: true,
      },
    },
    {
      type: "Select",
      name: "success",
      label: "是否成功",
      interComProps: {
        placeholder: "请选择是否成功",
        options: [
          { label: "成功", value: 1 },
          { label: "失败", value: 0 },
        ],
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "errorMsg",
      label: "错误信息",
      interComProps: {
        placeholder: "请输入错误信息",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "brower",
      label: "浏览器",
      interComProps: {
        placeholder: "请输入浏览器",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "os",
      label: "操作系统",
      interComProps: {
        placeholder: "请输入操作系统",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "ip",
      label: "操作IP",
      interComProps: {
        placeholder: "请输入操作IP",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "location",
      label: "操作地点",
      interComProps: {
        placeholder: "请输入操作地点",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "costTime",
      label: "消耗时间",
      interComProps: {
        placeholder: "请输入消耗时间",
        allowClear: true,
      },
    },
    {
      type: "DatePicker",
      name: "time",
      label: "操作时间",
      interComProps: {
        placeholder: "请选择操作时间",
        allowClear: true,
        valueFormat: "YYYY-MM-DD HH:mm:ss",
        style: { width: "100%" },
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
      title: "操作人用户名",
      dataIndex: "username",
      key: "username",
      width: 200,
      render: (data: string) => data,
      align: "start",
      fixed: "left",
    },
    {
      title: "操作人昵称",
      dataIndex: "nickname",
      key: "nickname",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "模块",
      dataIndex: "module",
      key: "module",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "操作名称",
      dataIndex: "name",
      key: "name",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "操作类型",
      dataIndex: "type",
      key: "type",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "请求方法",
      dataIndex: "requestMethod",
      key: "requestMethod",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "请求地址",
      dataIndex: "requestUrl",
      key: "requestUrl",
      width: 250,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "请求参数",
      dataIndex: "requestParams",
      key: "requestParams",
      width: 300,
      render: (data: string) => data,
    },
    {
      title: "请求结果",
      dataIndex: "requestResult",
      key: "requestResult",
      width: 300,
      render: (data: string) => data,
    },
    {
      title: "是否成功",
      dataIndex: "success",
      key: "success",
      width: 150,
      align: "center",
      render: (success: number) => (success == 1 ? "成功" : "失败"),
    },
    {
      title: "错误信息",
      dataIndex: "errorMsg",
      key: "errorMsg",
      width: 250,
      render: (data: string) => data,
    },
    {
      title: "浏览器",
      dataIndex: "brower",
      key: "brower",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "操作系统",
      dataIndex: "os",
      key: "os",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "操作IP",
      dataIndex: "ip",
      key: "ip",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "操作地点",
      dataIndex: "location",
      key: "location",
      width: 200,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "消耗时间",
      dataIndex: "costTime",
      key: "costTime",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "操作时间",
      dataIndex: "time",
      key: "time",
      width: 200,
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
          createButton={false}
          deleteButton={false}
          //==================================================
          //表格
          tableColumns={tableColumns}
          //==================================================
          //分页
          onPaginationChange={setPageInfo}
          //==================================================
        />
      </div>
    </>
  );
}
