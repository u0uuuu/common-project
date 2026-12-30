import { DatePicker, Form, Input, InputNumber, Select } from "antd";

interface FilterFormItemProps {
  type: string;
  name: string;
  label: string;
  interComProps?: object;
  formItemProps?: object;
}

const getItemComponents = (type: string, interComProps?: object) => {
  if (type == "Input") {
    return <Input {...interComProps} />;
  } else if (type == "Select") {
    return <Select {...interComProps} />;
  } else if (type == "DatePicker") {
    return <DatePicker {...interComProps} />;
  } else if (type == "DatePicker.RangePicker") {
    return <DatePicker.RangePicker {...interComProps} />;
  } else if (type == "InputNumber") {
    return <InputNumber {...interComProps} />;
  } else {
    return null;
  }
};

export function FilterFormItem({
  type,
  name,
  label,
  interComProps,
  formItemProps,
}: FilterFormItemProps) {
  return (
    <Form.Item
      name={name}
      label={label}
      labelAlign="left"
      labelCol={{ style: { width: 70 } }}
      style={{ marginBottom: 16 }}
      {...formItemProps}
    >
      {getItemComponents(type, interComProps)}
    </Form.Item>
  );
}
