import { hasViewPermission } from "../../stores/useViewPermissionStore";

interface PermissionProps {
  permissionKey?: string;
  children: React.ReactNode;
}

export function Permission(props: PermissionProps) {
  // return <>{props.children}</>;
  const { permissionKey, children } = props;

  if (!permissionKey || !hasViewPermission(permissionKey)) {
    return null;
  }

  return <>{children}</>;
}
