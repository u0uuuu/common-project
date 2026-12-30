import {
  sysOnlineUserOption as moduleOption,
  VO,
} from "../options/SysOnlineUserOption";
import { type TableColumnsType } from "antd";
import { ModulePage } from "@/sysbase/common/components/page/ModulePage";
import { useModulePage } from "@/sysbase/common/hooks/useModulePage";
import { OperateButton } from "@/sysbase/common/components/page/OperateButton";
import { hasOperateViewPermission } from "@/sysbase/modules/permission/function/stores/useViewPermissionStore";

export function SysOnlineUserPage() {
  //模板数据
  const { modulePageRef, pageInfo, setPageInfo } = useModulePage<VO>();

  //筛选表单配置
  // const filterFormItems = [];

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
      render: (data: string) => data,
      align: "start",
      fixed: "left",
    },
    {
      title: "用户昵称",
      dataIndex: "nickname",
      key: "nickname",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "Token",
      dataIndex: "token",
      key: "token",
      width: 300,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "登录IP",
      dataIndex: "ip",
      key: "ip",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "登录地点",
      dataIndex: "location",
      key: "location",
      width: 200,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "浏览器",
      dataIndex: "browser",
      key: "browser",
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
      title: "客户端类型",
      dataIndex: "clientType",
      key: "clientType",
      width: 150,
      render: (data: string) => data,
      align: "center",
    },
    {
      title: "登录时间",
      dataIndex: "loginTime",
      key: "loginTime",
      width: 200,
      align: "center",
    },
    {
      title: "最后活动时间",
      dataIndex: "lastActiveTime",
      key: "lastActiveTime",
      width: 200,
      align: "center",
    },
    {
      title: "Token过期时间",
      dataIndex: "expireTime",
      key: "expireTime",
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
          // filterFormItems={filterFormItems}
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
