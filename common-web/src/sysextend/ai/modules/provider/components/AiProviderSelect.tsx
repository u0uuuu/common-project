import { Select, type SelectProps } from "antd";
import { useAiProviderStore } from "../stores/AiProviderStore";
import { useEffect } from "react";

export function AiProviderSelect(props: SelectProps) {
  const isLoading = useAiProviderStore((state) => state.isLoading);
  const aiProviderSelectData = useAiProviderStore(
    (state) => state.aiProviderSelectData,
  );
  const tryRefreshProviderData = useAiProviderStore(
    (state) => state.tryRefreshProviderData,
  );

  useEffect(() => {
    tryRefreshProviderData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Select
      {...props}
      options={aiProviderSelectData ?? []}
      loading={isLoading}
    />
  );
}
