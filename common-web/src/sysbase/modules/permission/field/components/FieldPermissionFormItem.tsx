import { Form, type FormItemProps } from "antd";
import { isHiddenSysField } from "../stores/useFieldPermissionStore";

interface FieldPermissionFormItemProps extends FormItemProps {
  module?: string;
}

export function FieldPermissionFormItem(
  props: FieldPermissionFormItemProps,
) {
  const { module, name, ...restProps } = props;

  const hasPermission = module ? !isHiddenSysField(module, name) : true;

  if (hasPermission) {
    return <Form.Item {...restProps} name={name}></Form.Item>;
  } else {
    return undefined;
  }
}
