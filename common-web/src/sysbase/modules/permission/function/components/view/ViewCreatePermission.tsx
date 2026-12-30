import { getCreateViewPermissionKey } from "../../stores/useViewPermissionStore";
import { Permission } from "./ViewPermission";

export interface ViewCreatePermissionProps {
  moduleKey: string;
  children: React.ReactNode;
}

export function ViewCreatePermission(props: ViewCreatePermissionProps) {
  const { moduleKey, children } = props;
  const permissionKey = getCreateViewPermissionKey(moduleKey);
  return <Permission permissionKey={permissionKey}>{children}</Permission>;
}
