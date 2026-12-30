import { useEffect } from "react";
import { useDictTitleStore } from "../stores/DictTitleStore";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

export interface DictTitleTextProps {
  dictCode: string;
  valueType?: "string" | "number";
  dictValue?: string | number;
  dictId?: string;
}

export function DictTitleText(props: DictTitleTextProps) {
  const { dictCode, valueType = "string", dictValue = "", dictId = "" } = props;

  const isLoading = useDictTitleStore((state) =>
    state.isLoadingMap.get(dictCode),
  );
  const tryRefreshDictData = useDictTitleStore(
    (state) => state.tryRefreshDictData,
  );
  const dictTitleIdToItemMap = useDictTitleStore((state) =>
    state.dictTitleIdToItemMap?.get(dictCode),
  );
  const dictTitleValueToItemMap = useDictTitleStore((state) =>
    state.dictTitleValueToItemMap?.get(dictCode),
  );

  const nameByValue = dictTitleValueToItemMap?.get(dictValue)?.name;
  const nameById = dictTitleIdToItemMap?.get(dictId)?.name;

  const showText = nameByValue ?? nameById;

  useEffect(() => {
    tryRefreshDictData(dictCode, valueType);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {isLoading ? (
        <Spin indicator={<LoadingOutlined spin />} size="small" />
      ) : (
        showText
      )}
    </>
  );
}
