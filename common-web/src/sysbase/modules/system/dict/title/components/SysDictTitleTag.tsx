import { Tag, type TagProps } from "antd";
import { SysDictTitleText, type SysDictTitleTextProps } from "./SysDictTitleText";

interface SysDictTitleTagProps extends SysDictTitleTextProps, TagProps {}

export function SysDictTitleTag(props: SysDictTitleTagProps) {
  const { dictCode, valueType, dictValue, dictId, ...restProps } = props;
  return (
    <>
      <Tag
        style={{ fontSize: "13px", padding: "3px 6px" }}
        color="blue"
        variant="outlined"
        {...restProps}
      >
        <SysDictTitleText
          dictCode={dictCode}
          valueType={valueType}
          dictValue={dictValue}
          dictId={dictId}
        />
      </Tag>
    </>
  );
}
