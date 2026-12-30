import { sysRoleOption as moduleOption, VO } from "../options/SysRoleOption";
import { Space, Switch, Tag, type TableColumnsType } from "antd";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { SysRoleForm } from "../components/SysRoleForm";
import { SysDictTitleEnum } from "../../../system/dict/title/types/SysDictTitleEnum";
import { SysDictTitleText } from "../../../system/dict/title/components/SysDictTitleText";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/module/stores/useViewPermissionStore";
import {
  SysRolePermissionModal,
  type SysRolePermissionModalRef,
} from "../components/SysRolePermissionModal";
import { useRef } from "react";
import {
  SysRoleDataScopeModal,
  type SysRoleDataScopeModalRef,
} from "../components/SysRoleDataScopeModal";

export function SysRolePage() {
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

  const sysRolePermissionModalRef = useRef<SysRolePermissionModalRef>(null);
  const sysRoleDataScopeModalRef = useRef<SysRoleDataScopeModalRef>(null);

  //筛选表单配置
  const filterFormItems = [
    {
      type: "Input",
      name: "parentId",
      label: "父级id",
      interComProps: {
        placeholder: "请输入父级id",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "name",
      label: "角色名称",
      interComProps: {
        placeholder: "请输入角色名称",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "code",
      label: "角色编码",
      interComProps: {
        placeholder: "请输入角色编码",
        allowClear: true,
      },
    },
    {
      type: "FilterButtons",
      name: "buttons",
    },
    {
      type: "Input",
      name: "type",
      label: "角色类型",
      interComProps: {
        placeholder: "请输入角色类型",
        allowClear: true,
      },
    },
    {
      type: "InputNumber",
      name: "sort",
      label: "显示顺序",
      interComProps: {
        placeholder: "请输入显示顺序",
        allowClear: true,
        style: { width: "100%" },
      },
    },
    {
      type: "Input",
      name: "dataScope",
      label: "数据范围",
      interComProps: {
        placeholder: "请输入数据范围",
        allowClear: true,
      },
    },
    {
      type: "Select",
      name: "status",
      label: "角色状态",
      interComProps: {
        placeholder: "请选择角色状态",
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
      fixed: "left",
      render: (_, __, index) => {
        return (pageInfo.pageNum - 1) * pageInfo.pageSize + index + 1;
      },
    },
    {
      title: "角色名称",
      dataIndex: "name",
      key: "name",
      width: 200,
      render: (data: string) => data,
      align: "start",
      fixed: "left",
    },
    {
      title: "角色编码",
      dataIndex: "code",
      key: "code",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "角色类型",
      dataIndex: "type",
      key: "type",
      width: 150,
      render: (data: string) => {
        return (
          <Tag
            style={{ fontSize: "13px", padding: "3px 6px" }}
            color="blue"
            variant="outlined"
          >
            <SysDictTitleText dictCode={SysDictTitleEnum.RoleType} dictValue={data} />
          </Tag>
        );
      },
      align: "center",
    },
    {
      title: "显示顺序",
      dataIndex: "sort",
      key: "sort",
      width: 150,
      align: "center",
      render: (data: number) => data,
    },
    {
      title: "数据范围",
      dataIndex: "dataScope",
      key: "dataScope",
      width: 200,
      render: (data: string) => {
        return (
          <Tag
            style={{ fontSize: "13px", padding: "3px 6px" }}
            color="blue"
            variant="outlined"
          >
            <SysDictTitleText dictCode={SysDictTitleEnum.DataScope} dictValue={data} />
          </Tag>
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
        <Space>
          <OperateButton
            moduleKey={moduleOption.module}
            onEditButtonClick={() => {
              modulePageRef.current?.edit(record);
            }}
            onDeleteButtonClick={() => {
              modulePageRef.current?.delete(record);
            }}
          />
          <a
            onClick={() => {
              sysRolePermissionModalRef.current?.assign(record.id);
            }}
          >
            分配权限
          </a>
          <a
            onClick={() => {
              sysRoleDataScopeModalRef.current?.update(record.id);
            }}
          >
            数据范围
          </a>
        </Space>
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
              <SysRoleForm
                formInstance={editFormInstance}
                handleSubmit={handleSubmit}
              />
            );
          }}
        />
        <SysRolePermissionModal ref={sysRolePermissionModalRef} />
        <SysRoleDataScopeModal ref={sysRoleDataScopeModalRef} />
      </div>
    </>
  );
}
