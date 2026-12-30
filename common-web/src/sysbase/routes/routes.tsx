import { SysTagTitlePage } from "../modules/tag/title/pages/SysTagTitlePage";
import { SysTagContentPage } from "../modules/tag/content/pages/SysTagContentPage";
import { SysCategoryTitlePage } from "../modules/category/title/pages/SysCategoryTitlePage";
import { SysCategoryContentPage } from "../modules/category/content/pages/SysCategoryContentPage";
import { LayoutPage } from "../layout/pages/LayoutPage";
import { SysLoginPage } from "../modules/auth/pages/SysLoginPage";
import { SysOnlineUserPage } from "../modules/monitor/onlineuser/pages/SysOnlineUserPage";
import { SysServerInfoPage } from "../modules/monitor/serverinfo/pages/SysServerInfoPage";
import { RouterPermission } from "../modules/permission/module/components/view/RouterPermission";
import { SysDictTitlePage } from "../modules/system/dict/title/pages/SysDictTitlePage";
import { SysDictContentPage } from "../modules/system/dict/content/pages/SysDictContentPage";
import DataDashboard from "../modules/dashboard/DataDashboard";
import WorkbenchDashboard from "../modules/dashboard/WorkbenchDashboard";
import SalesWorkspace from "../modules/dashboard/SalesWorkspace";
import { SysPostPage } from "../modules/system/post/pages/SysPostPage";
import { SysDeptPage } from "../modules/system/dept/pages/SysDeptPage";
import { SysUserPage } from "../modules/system/user/pages/SysUserPage";
import { SysRolePage } from "../modules/permission/role/pages/SysRolePage";
import { SaasTenantPage } from "../modules/saas/tenant/pages/SaasTenantPage";
import { SaasPlanPage } from "../modules/saas/plan/pages/SaasPlanPage";
import { SysModulePermissionPage } from "../modules/permission/module/pages/SysModulePermissionPage";
import { SysFieldPermissionPage } from "../modules/permission/field/pages/SysFieldPermissionPage";
import { SysLoginLogPage } from "../modules/log/login/pages/SysLoginLogPage";
import { SysOperateLogPage } from "../modules/log/operate/pages/SysOperateLogPage";
import { SysDesignThemePage } from "../modules/theme/design/pages/SysDesignThemePage";
import { SysSystemThemePage } from "../modules/theme/system/pages/SysSystemThemePage";
import { Home } from "../modules/dashboard/Home";
import { ProfilePage } from "../modules/profile/pages/ProfilePage";
import { SysFilePage } from "../modules/file/pages/SysFilePage";
// import React from "react";

// const SysUserPage = React.lazy(() =>
//   import("../modules/system/user/pages/SysUserPage").then((module) => ({
//     default: module.SysUserPage,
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
    element: <SysLoginPage />,
  },
  {
    path: "/:name/login",
    element: <SysLoginPage />,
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
  //通用标签
  {
    path: "/tag",
    element: <LayoutPage />,
    children: [
      {
        path: "title",
        element: <RouterPermission page={<SysTagTitlePage />} />,
      },
      {
        // 从标签标题页进入时携带标题编码，直接进入时可管理全部标签。
        path: "content/:titleCode?",
        element: <RouterPermission page={<SysTagContentPage />} />,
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
        element: <RouterPermission page={<SysCategoryTitlePage />} />,
      },
      {
        // 从标题进入时携带编码，直接进入原地址仍可管理全部分类。
        path: "content/:titleCode?",
        element: <RouterPermission page={<SysCategoryContentPage />} />,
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
        element: <RouterPermission page={<SysUserPage />} />,
      },
      {
        path: "post",
        element: <RouterPermission page={<SysPostPage />} />,
      },
      {
        path: "dept",
        element: <RouterPermission page={<SysDeptPage />} />,
      },
      {
        path: "role",
        element: <RouterPermission page={<SysRolePage />} />,
      },
      {
        path: "dict/title",
        element: <RouterPermission page={<SysDictTitlePage />} />,
      },
      {
        path: "dict/content/:dictCode",
        element: <RouterPermission page={<SysDictContentPage />} />,
      },
    ],
  },
  //权限管理
  {
    path: "/permission",
    element: <LayoutPage />,
    children: [
      {
        path: "module",
        element: <RouterPermission page={<SysModulePermissionPage />} />,
      },
      {
        path: "field",
        element: <RouterPermission page={<SysFieldPermissionPage />} />,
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
        element: <RouterPermission page={<SysFilePage />} />,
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
        element: <RouterPermission page={<SysLoginLogPage />} />,
      },
      {
        path: "operate",
        element: <RouterPermission page={<SysOperateLogPage />} />,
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
