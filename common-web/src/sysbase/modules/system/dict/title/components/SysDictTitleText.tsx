import { useEffect } from "react";
import { useSysDictTitleStore } from "../stores/SysDictTitleStore";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

export interface SysDictTitleTextProps {
  dictCode: string;
  valueType?: "string" | "number";
  dictValue?: string | number;
  dictId?: string;
}

export function SysDictTitleText(props: SysDictTitleTextProps) {
  const { dictCode, valueType = "string", dictValue = "", dictId = "" } = props;

  const isLoading = useSysDictTitleStore((state) =>
    state.isLoadingMap.get(dictCode),
  );
  const tryRefreshDictData = useSysDictTitleStore(
    (state) => state.tryRefreshDictData,
  );
  const sysDictTitleIdToItemMap = useSysDictTitleStore((state) =>
    state.sysDictTitleIdToItemMap?.get(dictCode),
  );
  const sysDictTitleValueToItemMap = useSysDictTitleStore((state) =>
    state.sysDictTitleValueToItemMap?.get(dictCode),
  );

  const nameByValue = sysDictTitleValueToItemMap?.get(dictValue)?.name;
  const nameById = sysDictTitleIdToItemMap?.get(dictId)?.name;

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
