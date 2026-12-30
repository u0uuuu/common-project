import { DatePicker } from "antd";
import type { RangePickerProps } from "antd/es/date-picker";
import dayjs, { type Dayjs } from "dayjs";

const { RangePicker } = DatePicker;

export interface StringRangePickerProps extends Omit<
  RangePickerProps,
  "value" | "defaultValue" | "onChange"
> {
  value?: [string, string];
  defaultValue?: [string, string];
  onChange?: (value?: [string, string]) => void;
}

export function StringRangePicker({
  value,
  defaultValue,
  onChange,
  format = "YYYY-MM-DD",
  ...restProps
}: StringRangePickerProps) {
  const stringFormat = typeof format === "string" ? format : "YYYY-MM-DD";

  const dateValue = value
    ? ([dayjs(value[0], stringFormat), dayjs(value[1], stringFormat)] as [
        Dayjs,
        Dayjs,
      ])
    : undefined;

  const defaultDateValue = defaultValue
    ? ([
        dayjs(defaultValue[0], stringFormat),
        dayjs(defaultValue[1], stringFormat),
      ] as [Dayjs, Dayjs])
    : undefined;

  const handleChange: RangePickerProps["onChange"] = (dates) => {
    if (!dates || !dates[0] || !dates[1]) {
      onChange?.(undefined);
      return;
    }

    onChange?.([dates[0].format(stringFormat), dates[1].format(stringFormat)]);
  };

  return (
    <RangePicker
      {...restProps}
      format={format}
      value={dateValue}
      defaultValue={defaultDateValue}
      onChange={handleChange}
    />
  );
}
