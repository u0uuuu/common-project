import { Select, type SelectProps } from "antd";
import { useSaasPlanStore } from "../stores/SaasPlanStore";
import { useEffect } from "react";

/** Saas套餐选择框，与其他表单共用已缓存的选项。 */
export function SaasPlanSelect(props: SelectProps) {
  // 订阅加载状态和选项，数据更新后自动刷新下拉列表。
  const isLoading = useSaasPlanStore((state) => state.isLoading);
  const saasPlanSelectData = useSaasPlanStore(
    (state) => state.saasPlanSelectData,
  );
  const tryRefreshSaasPlanData = useSaasPlanStore(
    (state) => state.tryRefreshSaasPlanData,
  );

  // 挂载时由 Store 判断缓存是否过期，避免重复请求。
  useEffect(() => {
    tryRefreshSaasPlanData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 首次加载完成前提供空列表，保留调用方传入的表单属性。
  return (
    <Select
      {...props}
      options={saasPlanSelectData ?? []}
      loading={isLoading}
    />
  );
}
