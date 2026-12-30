import { Button } from "antd";
import { Icon } from "@/sysbase/common/components/Icon";

export function Home() {
  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontSize: 24, display: "flex", alignItems: "center" }}>
          <Icon icon="material-icon-theme:autohotkey" size={36} />
          Home
        </div>
        <div>
          {/* <SysDeptTreeSelect style={{ width: 500 }} placeholder="请选择部门" /> */}
        </div>
        <div>
          <Button type="primary">刷新数据</Button>
        </div>
        <div style={{ width: 500 }}>{/* <SysDictTitleStyleSelect /> */}</div>
        {/* <div>
          <SysModulePermissionTree
            showRootNode={false}
            checkable
            selectable={false}
            style={{ userSelect: "none" }}
          />
        </div> */}
      </div>
    </>
  );
}
