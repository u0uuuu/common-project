import { Select } from "antd";
import { SysDictTitleStyleNone } from "./styles/SysDictTitleStyleNone";
import { SysDictTitleStyle1 } from "./styles/SysDictTitleStyle1";
import { SysDictTitleStyle3 } from "./styles/SysDictTitleStyle3";
import { SysDictTitleStyle2 } from "./styles/SysDictTitleStyle2";

export function SysDictTitleStyleSelect() {
  const icon = "flowbite:bell-active-alt-solid";
  return (
    <Select
      style={{ width: 500 }}
      options={[
        {
          value: "NONE",
          label: <SysDictTitleStyleNone value="无" icon={icon} />,
        },
        {
          value: "STYLE1",
          label: (
            <SysDictTitleStyle1 value="样式1" icon={icon} style={{ fontSize: 12 }} />
          ),
        },
        {
          value: "STYLE2",
          label: (
            <SysDictTitleStyle2 value="样式2" icon={icon} style={{ fontSize: 12 }} />
          ),
        },
        {
          value: "STYLE3",
          label: (
            <SysDictTitleStyle3 value="样式3" icon={icon} style={{ fontSize: 12 }} />
          ),
        },
      ]}
    />
  );
}
