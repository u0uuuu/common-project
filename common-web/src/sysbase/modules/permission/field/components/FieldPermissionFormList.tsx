import { Form } from "antd";
import type { FormListProps } from "antd/es/form";

interface FieldPermissionFormListProps extends FormListProps {
  module?: string;
  label?: string;
}

export function FieldPermissionFormList(
  props: FieldPermissionFormListProps,
) {
  const { module, name, label, ...restProps } = props;

  const hasFieldPermission = (module: string, name: string) => {
    if (module == "User" && name == "username") {
      return false;
    } else {
      return true;
    }
  };

  const hasPermission = module
    ? hasFieldPermission(module, name as string)
    : false;

  if (hasPermission) {
    return (
      <Form.Item label={label}>
        <Form.List {...restProps} name={name} />
      </Form.Item>
    );
  } else {
    return undefined;
  }
}
