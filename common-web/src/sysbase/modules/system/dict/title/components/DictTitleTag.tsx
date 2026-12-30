import { Tag, type TagProps } from "antd";
import { DictTitleText, type DictTitleTextProps } from "./DictTitleText";

interface DictTitleTagProps extends DictTitleTextProps, TagProps {}

export function DictTitleTag(props: DictTitleTagProps) {
  const { dictCode, valueType, dictValue, dictId, ...restProps } = props;
  return (
    <>
      <Tag
        style={{ fontSize: "13px", padding: "3px 6px" }}
        color="blue"
        variant="outlined"
        {...restProps}
      >
        <DictTitleText
          dictCode={dictCode}
          valueType={valueType}
          dictValue={dictValue}
          dictId={dictId}
        />
      </Tag>
    </>
  );
}
