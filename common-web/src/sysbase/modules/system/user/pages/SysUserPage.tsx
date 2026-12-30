import { sysUserOption as moduleOption, VO } from "../options/SysUserOption";
import { Switch, type TableColumnsType } from "antd";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { SysUserForm } from "../components/SysUserForm";
import { sysDictTitleStore } from "../../dict/title/stores/SysDictTitleStore";
import { SysDictTitleEnum } from "../../dict/title/types/SysDictTitleEnum";
import { AvatarViewer } from "@/sysbase/common/components/AvatarViewer";
import { SysDictTitleTag } from "../../dict/title/components/SysDictTitleTag";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/module/stores/useViewPermissionStore";

export function SysUserPage() {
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
      name: "username",
      label: "用户名",
      interComProps: {
        placeholder: "请输入用户名",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "nickname",
      label: "昵称",
      interComProps: {
        placeholder: "请输入昵称",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "avatar",
      label: "用户头像",
      interComProps: {
        placeholder: "请输入用户头像",
        allowClear: true,
      },
    },
    {
      type: "FilterButtons",
      name: "buttons",
    },
    {
      type: "Select",
      name: "sex",
      label: "性别",
      interComProps: {
        placeholder: "请选择性别",
        options: [
          { label: "男", value: 1 },
          { label: "女", value: 0 },
        ],
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "mail",
      label: "邮箱",
      interComProps: {
        placeholder: "请输入邮箱",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "mobile",
      label: "手机号",
      interComProps: {
        placeholder: "请输入手机号",
        allowClear: true,
      },
    },
    {
      type: "DatePicker",
      name: "birthday",
      label: "出生日期",
      interComProps: {
        placeholder: "请选择出生日期",
        allowClear: true,
        valueFormat: "YYYY-MM-DD",
        style: { width: "100%" },
      },
    },
    {
      type: "Select",
      name: "status",
      label: "用户状态",
      interComProps: {
        placeholder: "请选择用户状态",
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
      type: "InputNumber",
      name: "loginCount",
      label: "登录次数",
      interComProps: {
        placeholder: "请输入登录次数",
        allowClear: true,
        style: { width: "100%" },
      },
    },
    {
      type: "DatePicker",
      name: "lastLoginTime",
      label: "上次登录时间",
      interComProps: {
        placeholder: "请选择上次登录时间",
        allowClear: true,
        valueFormat: "YYYY-MM-DD HH:mm:ss",
        style: { width: "100%" },
      },
    },
    {
      type: "Input",
      name: "lastLoginIp",
      label: "上次登录Ip",
      interComProps: {
        placeholder: "请输入上次登录Ip",
        allowClear: true,
      },
    },
    {
      type: "DatePicker",
      name: "passwordUpdateTime",
      label: "密码修改时间",
      interComProps: {
        placeholder: "请选择密码修改时间",
        allowClear: true,
        valueFormat: "YYYY-MM-DD HH:mm:ss",
        style: { width: "100%" },
      },
    },
    {
      type: "Input",
      name: "roleIds",
      label: "用户角色id列表",
      interComProps: {
        placeholder: "请输入用户角色id列表",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "deptIds",
      label: "用户部门id列表",
      interComProps: {
        placeholder: "请输入用户部门id列表",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "postIds",
      label: "用户岗位id列表",
      interComProps: {
        placeholder: "请输入用户岗位id列表",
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
      title: "用户名",
      dataIndex: "username",
      key: "username",
      width: 200,
      render: (data: string) => {
        return data;
      },
      align: "start",
      fixed: "left",
    },
    {
      title: "用户类型",
      dataIndex: "type",
      key: "type",
      width: 150,
      render: (data: string) => {
        return <SysDictTitleTag dictCode={SysDictTitleEnum.UserType} dictValue={data} />;
      },
      align: "center",
    },
    {
      title: "昵称",
      dataIndex: "nickname",
      key: "nickname",
      width: 150,
      render: (data: string) => {
        return data;
      },
      align: "center",
    },
    {
      title: "用户头像",
      dataIndex: "avatar",
      key: "avatar",
      width: 150,
      render: (data: string) => {
        return <AvatarViewer src={data} shape="square" size={64} />;
      },
      align: "center",
    },
    {
      title: "性别",
      dataIndex: "sex",
      key: "sex",
      width: 120,
      align: "center",
      render: (data) => {
        return (
          <SysDictTitleTag
            dictCode={SysDictTitleEnum.Sex}
            valueType="number"
            dictValue={data}
          />
        );
      },
    },
    {
      title: "邮箱",
      dataIndex: "mail",
      key: "mail",
      width: 200,
      render: (data: string) => {
        return data;
      },
      align: "center",
    },
    {
      title: "手机号",
      dataIndex: "mobile",
      key: "mobile",
      width: 150,
      render: (data: string) => {
        return data;
      },
      align: "center",
    },
    {
      title: "出生日期",
      dataIndex: "birthday",
      key: "birthday",
      width: 150,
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
      align: "center",
      render: (data: string) => data,
    },
    {
      title: "登录次数",
      dataIndex: "loginCount",
      key: "loginCount",
      width: 120,
      align: "center",
      render: (data: string) => data,
    },
    {
      title: "上次登录时间",
      dataIndex: "lastLoginTime",
      key: "lastLoginTime",
      width: 200,
      align: "center",
    },
    {
      title: "上次登录IP",
      dataIndex: "lastLoginIp",
      key: "lastLoginIp",
      width: 150,
      align: "center",
    },
    {
      title: "密码修改时间",
      dataIndex: "passwordUpdateTime",
      key: "passwordUpdateTime",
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
              <SysUserForm
                formInstance={editFormInstance}
                handleSubmit={handleSubmit}
              />
            );
          }}
          onEditModalAfterOpenChange={(open) => {
            if (open) {
              sysDictTitleStore.tryRefreshDictData(SysDictTitleEnum.Status);
              sysDictTitleStore.tryRefreshDictData(SysDictTitleEnum.Sex);
            }
          }}
        />
      </div>
    </>
  );
}
