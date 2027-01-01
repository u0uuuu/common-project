import {
  storagePolicyOption as moduleOption,
  VO,
} from "../options/StoragePolicyOption";
import { type TableColumnsType } from "antd";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { StoragePolicyForm } from "../components/StoragePolicyForm";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/function/stores/useViewPermissionStore";
export function StoragePolicyPage() {
  //模板数据
  const { editFormInstance, modulePageRef, pageInfo, setPageInfo } =
    useModulePage<VO>();

  //筛选表单配置项
  const filterFormItems = [
    {
      type: "Input",
      name: "name",
      label: "存储策略名称",
      interComProps: { allowClear: true, placeholder: "请输入存储策略名称" },
    },
    {
      type: "Input",
      name: "code",
      label: "存储策略编码",
      interComProps: { allowClear: true, placeholder: "请输入存储策略编码" },
    },
    {
      type: "Input",
      name: "storageProviderId",
      label: "存储位置ID",
      interComProps: { allowClear: true, placeholder: "请输入存储位置ID" },
    },
    {
      type: "Input",
      name: "pathTemplate",
      label: "路径模板",
      interComProps: { allowClear: true, placeholder: "请输入路径模板" },
    },
    {
      type: "Input",
      name: "remark",
      label: "备注",
      interComProps: { allowClear: true, placeholder: "请输入备注" },
    },
    { type: "FilterButtons", name: "buttons" },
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
      title: "存储策略名称",
      dataIndex: "name",
      key: "name",
      width: 190,
      ellipsis: true,
    },
    {
      title: "存储策略编码",
      dataIndex: "code",
      key: "code",
      width: 190,
      ellipsis: true,
    },
    {
      title: "存储位置",
      dataIndex: "storageProviderName",
      key: "storageProviderName",
      width: 190,
      ellipsis: true,
    },
    {
      title: "路径模板",
      dataIndex: "pathTemplate",
      key: "pathTemplate",
      width: 190,
      ellipsis: true,
    },
    {
      title: "单文件最大字节数",
      dataIndex: "maxFileSize",
      key: "maxFileSize",
      width: 190,
      ellipsis: true,
    },
    {
      title: "允许的扩展名",
      dataIndex: "allowedExtensions",
      key: "allowedExtensions",
      width: 190,
      ellipsis: true,
    },
    {
      title: "排序",
      dataIndex: "sort",
      key: "sort",
      width: 110,
      ellipsis: true,
    },
    {
      title: "备注",
      dataIndex: "remark",
      key: "remark",
      width: 220,
      ellipsis: true,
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
      width: 180,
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
          //==================================================
          //分页
          onPaginationChange={setPageInfo}
          //==================================================
          //编辑窗口
          editFormInstance={editFormInstance}
          editModalForm={(handleSubmit: (values: object) => void) => {
            return (
              <StoragePolicyForm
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
