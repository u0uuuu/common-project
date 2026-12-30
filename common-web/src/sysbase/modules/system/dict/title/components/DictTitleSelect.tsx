import { Select, type SelectProps } from "antd";
import { useDictTitleStore } from "../stores/DictTitleStore";
import { useEffect } from "react";

export interface DictTitleSelectProps extends SelectProps {
  dictCode: string;
  valueKey?: "value" | "id";
  valueType?: "string" | "number";
}

export function DictTitleSelect(props: DictTitleSelectProps) {
  const {
    dictCode,
    valueKey = "value",
    valueType = "string",
    ...selectProps
  } = props;

  const isLoading = useDictTitleStore((state) =>
    state.isLoadingMap.get(dictCode),
  );
  const tryRefreshDictData = useDictTitleStore(
    (state) => state.tryRefreshDictData,
  );
  const dictTitleIdSelectData = useDictTitleStore((state) =>
    state.dictTitleIdSelectDataMap?.get(dictCode),
  );
  const dictTitleValueSelectData = useDictTitleStore((state) =>
    state.dictTitleValueSelectDataMap?.get(dictCode),
  );

  useEffect(() => {
    tryRefreshDictData(dictCode, valueType);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectData =
    valueKey == "id" ? dictTitleIdSelectData : dictTitleValueSelectData;

  return <Select {...selectProps} options={selectData} loading={isLoading} />;
}
