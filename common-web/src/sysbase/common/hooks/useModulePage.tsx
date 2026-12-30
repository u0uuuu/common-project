import { useRef, useState } from "react";
import { Form } from "antd";
import type { ModulePageRef } from "../components/page/ModulePage";
import type { BaseVO } from "../types/BaseVO";

export function useModulePage<VO extends BaseVO>() {
  const [editFormInstance] = Form.useForm();
  const modulePageRef = useRef<ModulePageRef<VO>>(null);
  const [pageInfo, setPageInfo] = useState({ pageNum: 0, pageSize: 0 });
  const [statusLoadingIds, setStatusLoadingIds] = useState<React.Key[]>([]);

  const addStatusLoadingId = (id: React.Key) => {
    setStatusLoadingIds((prev) => [...prev, id]);
  };

  const removeStatusLoadingId = (id: React.Key) => {
    setStatusLoadingIds((prev) => prev.filter((item) => item !== id));
  };

  return {
    editFormInstance,
    modulePageRef,
    pageInfo,
    setPageInfo,
    statusLoadingIds,
    setStatusLoadingIds,
    addStatusLoadingId,
    removeStatusLoadingId,
  };
}
