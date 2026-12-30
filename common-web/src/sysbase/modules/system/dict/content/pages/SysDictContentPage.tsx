import {
  sysDictContentOption as moduleOption,
  VO,
} from "../options/SysDictContentOption";
import { Button, Switch, Tooltip, type TableColumnsType } from "antd";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { SysDictContentForm } from "../components/SysDictContentForm";
import { useParams } from "react-router-dom";
import { sysDictTitleStore } from "../../title/stores/SysDictTitleStore";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { RouterUtil } from "@/sysbase/common/utils/RouterUtil";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/module/stores/useViewPermissionStore";
import { useEffect, useState } from "react";
import { SysDictTitleApi } from "../../title/api/SysDictTitleApi";

export function SysDictContentPage() {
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

  // 字典标题编码
  const { dictCode } = useParams();
  // 字典标题名称
  const [dictName, setDictName] = useState("");

  useEffect(() => {
    if (dictCode) {
      SysDictTitleApi.getDictName(dictCode).then((name) => {
        setDictName(name);
      });
    }
  }, [dictCode]);

  //筛选表单配置项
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
      name: "value",
      label: "值",
      interComProps: {
        placeholder: "请输入值",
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
      type: "FilterButtons",
      name: "buttons",
    },
    {
      type: "Input",
      name: "style",
      label: "样式",
      interComProps: {
        placeholder: "请输入样式",
        allowClear: true,
      },
    },
    {
      type: "InputNumber",
      name: "sort",
      label: "顺序",
      interComProps: {
        placeholder: "请输入顺序",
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
      type: "Select",
      name: "defaultFlag",
      label: "是否默认",
      interComProps: {
        placeholder: "请选择是否默认",
        options: [
          { label: "是", value: 1 },
          { label: "否", value: 0 },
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
      title: "值",
      dataIndex: "value",
      key: "value",
      width: 150,
      render: (data: string) => data,
      align: "center",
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
      title: "样式",
      dataIndex: "style",
      key: "style",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "顺序",
      dataIndex: "sort",
      key: "sort",
      width: 150,
      align: "center",
      render: (data: number) => data,
    },
    {
      title: "是否默认",
      dataIndex: "defaultFlag",
      key: "defaultFlag",
      width: 150,
      align: "center",
      render: (data: number) => (data === 1 ? "是" : "否"),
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

  // 标题
  const title = (
    <>
      <div
        style={{
          paddingLeft: 0,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <Tooltip title="返回">
          <Button
            type="text"
            style={{ aspectRatio: "1/1", padding: 0 }}
            onClick={() => {
              RouterUtil.back();
            }}
          >
            <ArrowLeftOutlined style={{ transform: "scale(1.2)" }} />
          </Button>
        </Tooltip>
        <span>{dictName}</span>
      </div>
    </>
  );

  return (
    <>
      <div style={{ height: "100%", width: "100%" }}>
        <ModulePage<VO>
          ref={modulePageRef}
          moduleOption={moduleOption}
          //==================================================
          //额外查询参数
          extraQueryParam={{ dictCode: dictCode }}
          //额外业务参数
          extraCreateParam={{ dictCode: dictCode }}
          extraUpdateParam={{ dictCode: dictCode }}
          //==================================================
          //顶部筛选
          filterFormItems={filterFormItems}
          //==================================================
          //标题
          title={title}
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
              <SysDictContentForm
                formInstance={editFormInstance}
                handleSubmit={handleSubmit}
                dictCode={dictCode}
              />
            );
          }}
          onEditModalAfterOpenChange={(open) => {
            if (open) {
              sysDictTitleStore.refreshDictData(dictCode ?? "");
            }
          }}
        />
      </div>
    </>
  );
}
