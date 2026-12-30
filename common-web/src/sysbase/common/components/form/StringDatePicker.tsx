import { DatePicker, type DatePickerProps } from "antd";
import dayjs from "dayjs";

export interface StringDatePickerProps extends Omit<
  DatePickerProps,
  "value" | "defaultValue" | "onChange" | "format"
> {
  value?: string;
  defaultValue?: string;
  format?: string;
  onChange?: (value?: string) => void;
}

export function StringDatePicker({
  value,
  defaultValue,
  format = "YYYY-MM-DD",
  onChange,
  ...restProps
}: StringDatePickerProps) {
  const valueDayjs = value ? dayjs(value, format) : undefined;

  const defaultValueDayjs = defaultValue
    ? dayjs(defaultValue, format)
    : undefined;

  const handleChange: DatePickerProps["onChange"] = (date) => {
    if (!date || Array.isArray(date)) {
      onChange?.(undefined);
      return;
    }

    onChange?.(date.format(format));
  };

  return (
    <DatePicker
      {...restProps}
      value={valueDayjs}
      defaultValue={defaultValueDayjs}
      format={format}
      onChange={handleChange}
    />
  );
}
