import { Select, type SelectProps } from "antd";
import { useSaasTenantStore } from "../stores/SaasTenantStore";
import { useEffect } from "react";

/** Saas租户选择框，与其他表单共用已缓存的选项。 */
export function SaasTenantSelect(props: SelectProps) {
  // 订阅加载状态和选项，数据更新后自动刷新下拉列表。
  const isLoading = useSaasTenantStore((state) => state.isLoading);
  const saasTenantSelectData = useSaasTenantStore(
    (state) => state.saasTenantSelectData,
  );
  const tryRefreshSaasTenantData = useSaasTenantStore(
    (state) => state.tryRefreshSaasTenantData,
  );

  // 挂载时由 Store 判断缓存是否过期，避免重复请求。
  useEffect(() => {
    tryRefreshSaasTenantData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 首次加载完成前提供空列表，保留调用方传入的表单属性。
  return (
    <Select
      {...props}
      options={saasTenantSelectData ?? []}
      loading={isLoading}
    />
  );
}
