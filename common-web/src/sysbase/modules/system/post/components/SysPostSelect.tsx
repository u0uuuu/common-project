import { Select, type SelectProps } from "antd";
import { useSysPostStore } from "../stores/SysPostStore";
import { useEffect } from "react";

export function SysPostSelect({ ...props }: SelectProps) {
  const isLoading = useSysPostStore((state) => state.isLoading);
  const sysPostSelectData = useSysPostStore((state) => state.sysPostSelectData);
  const tryRefreshPostData = useSysPostStore(
    (state) => state.tryRefreshPostData,
  );

  useEffect(() => {
    tryRefreshPostData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Select {...props} options={sysPostSelectData ?? []} loading={isLoading} />
  );
}
