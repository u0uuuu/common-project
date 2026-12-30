import { Select } from "antd";
import { DictTitleStyleNone } from "./styles/DictTitleStyleNone";
import { DictTitleStyle1 } from "./styles/DictTitleStyle1";
import { DictTitleStyle3 } from "./styles/DictTitleStyle3";
import { DictTitleStyle2 } from "./styles/DictTitleStyle2";

export function DictTitleStyleSelect() {
  const icon = "flowbite:bell-active-alt-solid";
  return (
    <Select
      style={{ width: 500 }}
      options={[
        {
          value: "NONE",
          label: <DictTitleStyleNone value="无" icon={icon} />,
        },
        {
          value: "STYLE1",
          label: (
            <DictTitleStyle1 value="样式1" icon={icon} style={{ fontSize: 12 }} />
          ),
        },
        {
          value: "STYLE2",
          label: (
            <DictTitleStyle2 value="样式2" icon={icon} style={{ fontSize: 12 }} />
          ),
        },
        {
          value: "STYLE3",
          label: (
            <DictTitleStyle3 value="样式3" icon={icon} style={{ fontSize: 12 }} />
          ),
        },
      ]}
    />
  );
}
