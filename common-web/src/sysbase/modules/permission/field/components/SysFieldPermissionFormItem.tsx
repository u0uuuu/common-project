import { Form, type FormItemProps } from "antd";
import { isHiddenSysField } from "../stores/useSysFieldPermissionStore";

interface SysFieldPermissionFormItemProps extends FormItemProps {
  module?: string;
}

export function SysFieldPermissionFormItem(
  props: SysFieldPermissionFormItemProps,
) {
  const { module, name, ...restProps } = props;

  const hasPermission = module ? !isHiddenSysField(module, name) : true;

  if (hasPermission) {
    return <Form.Item {...restProps} name={name}></Form.Item>;
  } else {
    return undefined;
  }
}
