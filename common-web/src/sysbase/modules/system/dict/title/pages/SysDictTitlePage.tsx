import { sysDictTitleOption as moduleOption, VO } from "../options/SysDictTitleOption";
import { Button, Switch, Tag, type TableColumnsType } from "antd";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { SysDictTitleForm } from "../components/SysDictTitleForm";
import { useNavigate } from "react-router-dom";
import { SysDictTitleText } from "../components/SysDictTitleText";
import { SysDictTitleEnum } from "../types/SysDictTitleEnum";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/module/stores/useViewPermissionStore";

export function SysDictTitlePage() {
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

  //路由
  const navigate = useNavigate();

  //筛选表单配置
  const filterFormItems = [
    {
      type: "Input",
      name: "name",
      label: "字典标题名称",
      interComProps: {
        placeholder: "请输入字典标题名称",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "code",
      label: "字典标题编码",
      interComProps: {
        placeholder: "请输入字典标题编码",
        allowClear: true,
      },
    },
    {
      type: "Input",
      name: "type",
      label: "字典标题类型",
      interComProps: {
        placeholder: "请输入字典标题类型",
        allowClear: true,
      },
    },
    {
      type: "FilterButtons",
      name: "buttons",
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
      label: "字典标题描述",
      interComProps: {
        placeholder: "请输入字典标题描述",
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
      title: "字典标题名称",
      dataIndex: "name",
      key: "name",
      width: 200,
      render: (_, record: VO) => {
        return (
          <Button
            type="link"
            onClick={() => {
              navigate(`/system/dict/content/${record.code}`);
            }}
          >
            {record.name}
          </Button>
        );
      },
      align: "start",
      fixed: "left",
    },
    {
      title: "字典标题编码",
      dataIndex: "code",
      key: "code",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "字典标题类型",
      dataIndex: "type",
      key: "type",
      width: 150,
      render: (data: string) => {
        return (
          <Tag
            style={{ fontSize: "14px", padding: "3px 6px" }}
            color="blue"
            variant="outlined"
          >
            <SysDictTitleText dictCode={SysDictTitleEnum.DictType} dictValue={data} />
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
      title: "字典标题描述",
      dataIndex: "description",
      key: "description",
      width: 200,
      render: (data: string) => data,
      align: "left",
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
              <SysDictTitleForm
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
