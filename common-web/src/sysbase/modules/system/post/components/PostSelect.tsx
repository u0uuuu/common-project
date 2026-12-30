import { Select, type SelectProps } from "antd";
import { usePostStore } from "../stores/PostStore";
import { useEffect } from "react";

export function PostSelect({ ...props }: SelectProps) {
  const isLoading = usePostStore((state) => state.isLoading);
  const postSelectData = usePostStore((state) => state.postSelectData);
  const tryRefreshPostData = usePostStore(
    (state) => state.tryRefreshPostData,
  );

  useEffect(() => {
    tryRefreshPostData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Select {...props} options={postSelectData ?? []} loading={isLoading} />
  );
}
