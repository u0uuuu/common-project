import { StorageProviderPage } from "../modules/storage/provider/pages/StorageProviderPage";
import { StoragePolicyPage } from "../modules/storage/policy/pages/StoragePolicyPage";
import { ConfigPage } from "../modules/config/pages/ConfigPage";
import { TagTitlePage } from "../modules/tag/title/pages/TagTitlePage";
import { TagContentPage } from "../modules/tag/content/pages/TagContentPage";
import { CategoryTitlePage } from "../modules/category/title/pages/CategoryTitlePage";
import { CategoryContentPage } from "../modules/category/content/pages/CategoryContentPage";
import { LayoutPage } from "../layout/pages/LayoutPage";
import { LoginPage } from "../modules/auth/pages/LoginPage";
import { SysOnlineUserPage } from "../modules/monitor/onlineuser/pages/SysOnlineUserPage";
import { SysServerInfoPage } from "../modules/monitor/serverinfo/pages/SysServerInfoPage";
import { RouterPermission } from "../modules/permission/function/components/view/RouterPermission";
import { DictTitlePage } from "../modules/system/dict/title/pages/DictTitlePage";
import { DictContentPage } from "../modules/system/dict/content/pages/DictContentPage";
import DataDashboard from "../modules/dashboard/DataDashboard";
import WorkbenchDashboard from "../modules/dashboard/WorkbenchDashboard";
import SalesWorkspace from "../modules/dashboard/SalesWorkspace";
import { PostPage } from "../modules/system/post/pages/PostPage";
import { DeptPage } from "../modules/system/dept/pages/DeptPage";
import { UserPage } from "../modules/system/user/pages/UserPage";
import { RolePage } from "../modules/permission/role/pages/RolePage";
import { SaasTenantPage } from "../modules/saas/tenant/pages/SaasTenantPage";
import { SaasPlanPage } from "../modules/saas/plan/pages/SaasPlanPage";
import { FunctionPermissionPage } from "../modules/permission/function/pages/FunctionPermissionPage";
import { FieldPermissionPage } from "../modules/permission/field/pages/FieldPermissionPage";
import { LoginLogPage } from "../modules/log/login/pages/LoginLogPage";
import { OperateLogPage } from "../modules/log/operate/pages/OperateLogPage";
import { SysDesignThemePage } from "../modules/theme/design/pages/SysDesignThemePage";
import { SysSystemThemePage } from "../modules/theme/system/pages/SysSystemThemePage";
import { Home } from "../modules/dashboard/Home";
import { ProfilePage } from "../modules/profile/pages/ProfilePage";
import { FilePage } from "../modules/file/pages/FilePage";
// import React from "react";

// const UserPage = React.lazy(() =>
//   import("../modules/system/user/pages/UserPage").then((module) => ({
//     default: module.UserPage,
//   })),
// );

export const sysBaseRoutes = [
  {
    path: "/home",
    element: <LayoutPage />,
    children: [
      {
        path: "",
        element: <RouterPermission page={<Home />} />,
      },
    ],
  },
  //仪表盘
  {
    path: "/dashboard",
    element: <LayoutPage />,
    children: [
      //工作台
      {
        path: "console",
        element: <WorkbenchDashboard />,
      },
      //分析页
      {
        path: "analysis",
        element: <SalesWorkspace />,
      },
      //数据屏
      {
        path: "data/screen",
        element: <DataDashboard />,
      },
    ],
  },
  //登录页面
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/:name/login",
    element: <LoginPage />,
  },
  //租户管理
  {
    path: "/saas",
    element: <LayoutPage />,
    children: [
      {
        path: "tenant",
        element: <RouterPermission page={<SaasTenantPage />} />,
      },
      {
        path: "plan",
        element: <RouterPermission page={<SaasPlanPage />} />,
      },
    ],
  },
  //存储管理
  {
    path: "/storage",
    element: <LayoutPage />,
    children: [
      { path: "provider", element: <RouterPermission page={<StorageProviderPage />} /> },
      { path: "policy", element: <RouterPermission page={<StoragePolicyPage />} /> },
    ],
  },
  //配置管理
  {
    path: "/config",
    element: <LayoutPage />,
    children: [
      {
        index: true,
        element: <RouterPermission page={<ConfigPage />} />,
      },
    ],
  },
  //通用标签
  {
    path: "/tag",
    element: <LayoutPage />,
    children: [
      {
        path: "title",
        element: <RouterPermission page={<TagTitlePage />} />,
      },
      {
        // 从标签标题页进入时携带标题编码，直接进入时可管理全部标签。
        path: "content/:titleCode?",
        element: <RouterPermission page={<TagContentPage />} />,
      },
    ],
  },
  //通用分类
  {
    path: "/category",
    element: <LayoutPage />,
    children: [
      {
        path: "title",
        element: <RouterPermission page={<CategoryTitlePage />} />,
      },
      {
        // 从标题进入时携带编码，直接进入原地址仍可管理全部分类。
        path: "content/:titleCode?",
        element: <RouterPermission page={<CategoryContentPage />} />,
      },
    ],
  },
  //系统管理
  {
    path: "/system",
    element: <LayoutPage />,
    children: [
      {
        path: "user",
        element: <RouterPermission page={<UserPage />} />,
      },
      {
        path: "post",
        element: <RouterPermission page={<PostPage />} />,
      },
      {
        path: "dept",
        element: <RouterPermission page={<DeptPage />} />,
      },
      {
        path: "role",
        element: <RouterPermission page={<RolePage />} />,
      },
      {
        path: "dict/title",
        element: <RouterPermission page={<DictTitlePage />} />,
      },
      {
        path: "dict/content/:dictCode",
        element: <RouterPermission page={<DictContentPage />} />,
      },
    ],
  },
  //权限管理
  {
    path: "/permission",
    element: <LayoutPage />,
    children: [
      {
        path: "function",
        element: <RouterPermission page={<FunctionPermissionPage />} />,
      },
      {
        path: "field",
        element: <RouterPermission page={<FieldPermissionPage />} />,
      },
    ],
  },
  //文件管理
  {
    path: "/file",
    element: <LayoutPage />,
    children: [
      {
        path: "",
        element: <RouterPermission page={<FilePage />} />,
      },
    ],
  },
  //日志管理
  {
    path: "/log",
    element: <LayoutPage />,
    children: [
      {
        path: "login",
        element: <RouterPermission page={<LoginLogPage />} />,
      },
      {
        path: "operate",
        element: <RouterPermission page={<OperateLogPage />} />,
      },
    ],
  },
  //系统监控
  {
    path: "/monitor",
    element: <LayoutPage />,
    children: [
      {
        path: "online-user",
        element: <RouterPermission page={<SysOnlineUserPage />} />,
      },
      {
        path: "server-info",
        element: <RouterPermission page={<SysServerInfoPage />} />,
      },
    ],
  },
  //主题管理
  {
    path: "/theme",
    element: <LayoutPage />,
    children: [
      {
        path: "design",
        element: <RouterPermission page={<SysDesignThemePage />} />,
      },
      {
        path: "system",
        element: <RouterPermission page={<SysSystemThemePage />} />,
      },
    ],
  },
  //个人中心
  {
    path: "/profile",
    element: <LayoutPage />,
    children: [
      {
        path: "",
        element: <RouterPermission page={<ProfilePage />} />,
      },
    ],
  },
];
