import { Select, type SelectProps } from "antd";
import { useSysDictTitleStore } from "../stores/SysDictTitleStore";
import { useEffect } from "react";

export interface SysDictTitleSelectProps extends SelectProps {
  dictCode: string;
  valueKey?: "value" | "id";
  valueType?: "string" | "number";
}

export function SysDictTitleSelect(props: SysDictTitleSelectProps) {
  const {
    dictCode,
    valueKey = "value",
    valueType = "string",
    ...selectProps
  } = props;

  const isLoading = useSysDictTitleStore((state) =>
    state.isLoadingMap.get(dictCode),
  );
  const tryRefreshDictData = useSysDictTitleStore(
    (state) => state.tryRefreshDictData,
  );
  const sysDictTitleIdSelectData = useSysDictTitleStore((state) =>
    state.sysDictTitleIdSelectDataMap?.get(dictCode),
  );
  const sysDictTitleValueSelectData = useSysDictTitleStore((state) =>
    state.sysDictTitleValueSelectDataMap?.get(dictCode),
  );

  useEffect(() => {
    tryRefreshDictData(dictCode, valueType);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectData =
    valueKey == "id" ? sysDictTitleIdSelectData : sysDictTitleValueSelectData;

  return <Select {...selectProps} options={selectData} loading={isLoading} />;
}
