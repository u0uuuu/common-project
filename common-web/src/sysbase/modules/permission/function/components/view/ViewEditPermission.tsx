import { getEditViewPermissionKey } from "../../stores/useViewPermissionStore";
import { Permission } from "./ViewPermission";

interface ViewEditPermissionProps {
  moduleKey: string;
  children: React.ReactNode;
}
export function ViewEditPermission(props: ViewEditPermissionProps) {
  const { moduleKey, children } = props;
  const permissionKey = getEditViewPermissionKey(moduleKey);
  return <Permission permissionKey={permissionKey}>{children}</Permission>;
}
