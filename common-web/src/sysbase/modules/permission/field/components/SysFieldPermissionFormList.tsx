import { Form } from "antd";
import type { FormListProps } from "antd/es/form";

interface SysFieldPermissionFormListProps extends FormListProps {
  module?: string;
  label?: string;
}

export function SysFieldPermissionFormList(
  props: SysFieldPermissionFormListProps,
) {
  const { module, name, label, ...restProps } = props;

  const hasFieldPermission = (module: string, name: string) => {
    if (module == "SysUser" && name == "username") {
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
