import { useSysNavStore } from "@/sysbase/modules/permission/function/stores/SysNavStore";
import { Breadcrumb as AntdBreadcrumb } from "antd";

export function Breadcrumb() {
  const breadcrumbData = useSysNavStore((s) => s.breadcrumbData);

  return (
    <>
      <AntdBreadcrumb
        separator=">"
        items={breadcrumbData}
        // items={[
        //   {
        //     title: (
        //       <>
        //         <HomeOutlined />
        //         <span>主页</span>
        //       </>
        //     ),
        //     // href: "",
        //   },
        //   {
        //     title: "系统管理",
        //     // href: "",
        //   },
        //   {
        //     title: "用户管理",
        //     // href: "",
        //   },
        // ]}
      />
    </>
  );
}
