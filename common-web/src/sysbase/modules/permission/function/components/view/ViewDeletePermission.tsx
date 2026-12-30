import { getDeleteViewPermissionKey } from "../../stores/useViewPermissionStore";
import { Permission } from "./ViewPermission";

interface ViewDeletePermissionProps {
  moduleKey: string;
  children: React.ReactNode;
}
export function ViewDeletePermission(props: ViewDeletePermissionProps) {
  const { moduleKey, children } = props;
  const permissionKey = getDeleteViewPermissionKey(moduleKey);
  return <Permission permissionKey={permissionKey}>{children}</Permission>;
}
