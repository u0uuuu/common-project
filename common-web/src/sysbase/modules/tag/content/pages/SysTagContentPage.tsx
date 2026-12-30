import { isHiddenSysField } from "@/sysbase/modules/permission/field/stores/useSysFieldPermissionStore";
import { Link, useParams } from "react-router-dom";
import { Icon } from "@/sysbase/common/components/Icon";
import { useQuery } from "@tanstack/react-query";
import { SysTagTitleApi } from "../../title/api/SysTagTitleApi";
import {
  sysTagContentOption as moduleOption,
  VO,
} from "../options/SysTagContentOption";
import { Switch, Tag, type TableColumnsType } from "antd";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { SysTagContentForm } from "../components/SysTagContentForm";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/module/stores/useViewPermissionStore";
export function SysTagContentPage() {
  // 路由切换时重建表单和选中状态，避免将前一个标题的操作带入新页面。
  const { titleCode } = useParams();
  if (titleCode !== undefined && !titleCode.trim()) {
    return <Link to="/tag/title">标题编码无效，返回标签标题</Link>;
  }
  return <TagContentList key={titleCode} titleCode={titleCode} />;
}

/** 路由指定标题时固定查询与写入范围，独立入口保留标题筛选。 */
function TagContentList({ titleCode }: { titleCode?: string }) {
  // 固定参数在公共页面合并筛选字段之后生效，重置筛选也不会清除编码。
  const scope = titleCode ? { titleCode } : undefined;

  //模板数据
  const {
    editFormInstance,
    modulePageRef,
    statusLoadingIds,
    addStatusLoadingId,
    removeStatusLoadingId,
  } = useModulePage<VO>();

  //一次加载标题，供筛选、表格和编辑共用，离开页面即释放选项。
  const {
    data: titleOptions = [],
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["SysTagTitle", "options"],
    queryFn: SysTagTitleApi.listOptions,
    gcTime: 0,
  });
  //按编码匹配标题，无法读取名称时展示编码。
  const titles = new Map(
    titleOptions.map(({ value, label }) => [value, label]),
  );

  //筛选表单配置项
  const filterFormItems = [
    {
      type: "Select",
      name: "titleCode",
      label: "所属标签标题",
      interComProps: {
        placeholder: "请选择标签标题",
        allowClear: true,
        options: titleOptions,
        loading: isFetching,
        onOpenChange: (open: boolean) => {
          if (open) void refetch();
        },
      },
    },
    {
      type: "Input",
      name: "name",
      label: "标签内容名称",
      interComProps: {
        placeholder: "请输入标签内容名称",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "code",
      label: "标签内容编码",
      interComProps: {
        placeholder: "请输入标签内容编码",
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
      label: "标签内容状态",
      interComProps: {
        placeholder: "请选择标签内容状态",
        options: [
          { label: "启用", value: 1 },
          { label: "停用", value: 0 },
        ],
        allowClear: true,
      },
    },
  ].filter((item) => !titleCode || item.name !== "titleCode");

  //表格列配置
  const tableColumns: TableColumnsType<VO> = [
    {
      title: "标签内容名称",
      dataIndex: "name",
      key: "name",
      width: 200,
      // 图标放在树形缩进之后、内容名称之前，保持普通展示并遵守字段权限。
      render: (name: string, record) => (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
          {record.icon && !isHiddenSysField(moduleOption.module, "icon") && (
            <Icon icon={record.icon} size={20} style={{ flexShrink: 0 }} />
          )}
          {/* 隐藏颜色字段时按普通文本展示，避免通过样式泄露颜色。 */}
          {record.color && !isHiddenSysField(moduleOption.module, "color") ? (
            <Tag color={record.color}>{name}</Tag>
          ) : (
            name
          )}
        </span>
      ),
      align: "start",
      fixed: "left",
    },
    {
      title: "所属标签标题",
      dataIndex: "titleCode",
      key: "titleCode",
      width: 200,
      render: (code: string) => titles.get(code) ?? code,
    },
    {
      title: "标签内容编码",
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
        {isError && (
          <button type="button" onClick={() => void refetch()}>
            标题加载失败，点击重试
          </button>
        )}
        <ModulePage<VO>
          ref={modulePageRef}
          moduleOption={moduleOption}
          extraQueryParam={scope}
          extraCreateParam={scope}
          extraUpdateParam={scope}
          title={
            titleCode ? (
              <span>
                <Link to="/tag/title">标签标题</Link>
                {" / "}
                {titles.get(titleCode) || titleCode}
              </span>
            ) : undefined
          }
          //==================================================
          //顶部筛选
          filterFormItems={filterFormItems}
          //==================================================
          //表格
          tableColumns={tableColumns}
          onTableItemStatusChangeStart={addStatusLoadingId}
          onTableItemStatusChangeFinish={removeStatusLoadingId}
          //==================================================
          //编辑窗口
          editFormInstance={editFormInstance}
          editModalForm={(handleSubmit: (values: object) => void) => {
            return (
              <SysTagContentForm
                fixedTitleCode={titleCode}
                titleOptions={titleOptions}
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
