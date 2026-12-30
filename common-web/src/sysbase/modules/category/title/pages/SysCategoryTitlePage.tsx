import { Link } from "react-router-dom";
import { Icon } from "@/sysbase/common/components/Icon";
import { isHiddenSysField } from "@/sysbase/modules/permission/field/stores/useSysFieldPermissionStore";
import {
  sysCategoryTitleOption as moduleOption,
  VO,
} from "../options/SysCategoryTitleOption";
import { Switch, type TableColumnsType } from "antd";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { SysCategoryTitleForm } from "../components/SysCategoryTitleForm";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/module/stores/useViewPermissionStore";
export function SysCategoryTitlePage() {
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
      label: "分类标题名称",
      interComProps: {
        placeholder: "请输入分类标题名称",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "code",
      label: "分类标题编码",
      interComProps: {
        placeholder: "请输入分类标题编码",
        allowClear: true,
      },
    },
    {
      type: "FilterButtons",
      name: "buttons",
    },
    {
      type: "Select",
      name: "status",
      label: "分类标题状态",
      interComProps: {
        placeholder: "请选择分类标题状态",
        options: [
          { label: "启用", value: 1 },
          { label: "停用", value: 0 },
        ],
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
      title: "分类标题名称",
      dataIndex: "name",
      key: "name",
      width: 200,
      render: (name: string, record) => {
        // 图标与名称共用一列，未配置或无查看权限时只显示名称。
        return (
          <span
            style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
          >
            {record.icon && !isHiddenSysField(moduleOption.module, "icon") && (
              <Icon icon={record.icon} size={20} style={{ flexShrink: 0 }} />
            )}
            {/* 仅标题文字可跳转，图标独立展示。 */}
            {record.code?.trim() ? (
              <Link to={`/category/content/${encodeURIComponent(record.code)}`}>
                {name}
              </Link>
            ) : (
              name
            )}
          </span>
        );
      },
      align: "start",
      fixed: "left",
    },
    {
      title: "分类标题编码",
      dataIndex: "code",
      key: "code",
      width: 150,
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
      title: "是否启用",
      dataIndex: "status",
      key: "status",
      width: 150,
      align: "center",
      render: (status: number, record: VO) => {
        return (
          <Switch
            checkedChildren="启用"
            unCheckedChildren="停用"
            checked={status === 1}
            loading={statusLoadingIds.includes(record.id)}
            onChange={() => {
              modulePageRef.current?.toggleStatus(record);
            }}
          />
        );
      },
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
      title: "更新时间",
      dataIndex: "updateTime",
      key: "updateTime",
      width: 200,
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
      width: 350,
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
              <SysCategoryTitleForm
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
