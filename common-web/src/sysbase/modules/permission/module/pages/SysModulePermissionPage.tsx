import {
  sysModulePermissionOption as moduleOption,
  VO,
} from "../options/SysModulePermissionOption";
import { Button, Switch, Tag, type TableColumnsType } from "antd";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { SysModulePermissionForm } from "../components/SysModulePermissionForm";
import { SysDictTitleText } from "@/sysbase/modules/system/dict/title/components/SysDictTitleText";
import { SysModulePermissionUtil } from "../utils/SysModulePermissionUtil";
import { SysDictTitleEnum } from "@/sysbase/modules/system/dict/title/types/SysDictTitleEnum";
import { SysModulePermissionApi } from "../api/SysModulePermissionApi";
import { Icon } from "@/sysbase/common/components/Icon";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/module/stores/useViewPermissionStore";

export function SysModulePermissionPage() {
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
      label: "名称",
      interComProps: {
        placeholder: "请输入名称",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "icon",
      label: "图标",
      interComProps: {
        placeholder: "请输入图标",
        allowClear: true,
      },
    },
    {
      type: "FilterButtons",
      name: "buttons",
    },
    {
      type: "Select",
      name: "type",
      label: "类型",
      interComProps: {
        placeholder: "请选择类型",
        options: [
          { label: "目录", value: "目录" },
          { label: "菜单", value: "菜单" },
          { label: "页面元素", value: "页面元素" },
          { label: "后端接口", value: "后端接口" },
          { label: "内链", value: "内链" },
          { label: "外链", value: "外链" },
        ],
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "permissionKey",
      label: "权限标识",
      interComProps: {
        placeholder: "请输入权限标识",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "route",
      label: "路由地址",
      interComProps: {
        placeholder: "请输入路由地址",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "routeParam",
      label: "路由参数",
      interComProps: {
        placeholder: "请输入路由参数",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "link",
      label: "链接地址",
      interComProps: {
        placeholder: "请输入链接地址",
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
      type: "Select",
      name: "cache",
      label: "是否缓存",
      interComProps: {
        placeholder: "请选择是否缓存",
        options: [
          { label: "是", value: true },
          { label: "否", value: false },
        ],
        allowClear: true,
      },
    },
    {
      type: "Select",
      name: "visible",
      label: "是否显示",
      interComProps: {
        placeholder: "请选择是否显示",
        options: [
          { label: "是", value: true },
          { label: "否", value: false },
        ],
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "enterAnimate",
      label: "进场动画",
      interComProps: {
        placeholder: "请输入进场动画",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "leaveAnimate",
      label: "离场动画",
      interComProps: {
        placeholder: "请输入离场动画",
        allowClear: true,
      },
    },
    {
      type: "Select",
      name: "showAnimate",
      label: "是否显示动画",
      interComProps: {
        placeholder: "请选择是否显示动画",
        options: [
          { label: "是", value: true },
          { label: "否", value: false },
        ],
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
      fixed: "left",
      render: (_, __, index) => {
        return (pageInfo.pageNum - 1) * pageInfo.pageSize + index + 1;
      },
    },
    {
      title: "名称",
      dataIndex: "name",
      key: "name",
      width: 300,
      render: (data: string, record: VO) => {
        return (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Icon icon={record.icon} size={24} />
              <span>{data}</span>
              <Tag
                color={SysModulePermissionUtil.GetTagStyle(record).color}
                variant={SysModulePermissionUtil.GetTagStyle(record).variants}
              >
                <SysDictTitleText
                  dictCode={SysDictTitleEnum.PermissionType}
                  dictValue={record.type}
                />
              </Tag>
            </div>
          </>
        );
      },
      align: "start",
      fixed: "left",
    },

    // {
    //   title: "类型",
    //   dataIndex: "type",
    //   key: "type",
    //   width: 150,
    //   render: (data: string, record: VO) => {
    //     return (
    //       <Tag
    //         color={SysModulePermissionUtil.GetTagStyle(record).color}
    //         variant={SysModulePermissionUtil.GetTagStyle(record).variants}
    //       >
    //         <SysDictTitleText
    //           dictCode={SysDictTitleEnum.PermissionType}
    //           dictValue={data}
    //         />
    //       </Tag>
    //     );
    //   },
    //   align: "center",
    // },
    {
      title: "模块名称",
      dataIndex: "module",
      key: "module",
      width: 200,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "权限",
      dataIndex: "permission",
      key: "permission",
      width: 200,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "路由地址",
      dataIndex: "route",
      key: "route",
      width: 200,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "路由参数",
      dataIndex: "routeParam",
      key: "routeParam",
      width: 200,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "链接地址",
      dataIndex: "link",
      key: "link",
      width: 250,
      render: (data: string) => data,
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
      title: "是否缓存",
      dataIndex: "cache",
      key: "cache",
      width: 150,
      align: "center",
      render: (data: boolean) => (data ? "是" : "否"),
    },
    {
      title: "是否显示",
      dataIndex: "visible",
      key: "visible",
      width: 150,
      align: "center",
      render: (data: boolean) => (data ? "是" : "否"),
    },
    {
      title: "进场动画",
      dataIndex: "enterAnimate",
      key: "enterAnimate",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "离场动画",
      dataIndex: "leaveAnimate",
      key: "leaveAnimate",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "是否显示动画",
      dataIndex: "showAnimate",
      key: "showAnimate",
      width: 150,
      align: "center",
      render: (data: boolean) => (data ? "是" : "否"),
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
        <>
          <OperateButton
            moduleKey={moduleOption.module}
            onEditButtonClick={() => {
              modulePageRef.current?.edit(record);
            }}
            onDeleteButtonClick={() => {
              modulePageRef.current?.delete(record);
            }}
          />
          <Button
            type="link"
            onClick={async () => {
              await SysModulePermissionApi.createCommonPermission(record);
              modulePageRef.current?.queryRefresh();
            }}
          >
            添加通用权限
          </Button>
        </>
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
              <SysModulePermissionForm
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
