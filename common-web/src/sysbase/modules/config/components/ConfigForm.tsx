import { Form, Input, type FormInstance } from "antd";
import { FieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/FieldPermissionFormItem";
import { configOption as moduleOption } from "../options/ConfigOption";

interface ConfigFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

/** 新增和编辑共用配置表单，编辑主键由 ModulePage 补充。 */
export function ConfigForm({ formInstance, handleSubmit }: ConfigFormProps) {
  return (
    <Form
      form={formInstance}
      name="configEdit"
      layout="vertical"
      initialValues={{ configValue: "" }}
      onFinish={handleSubmit}
    >
      <FieldPermissionFormItem
        module={moduleOption.module}
        name="configKey"
        label="配置键"
        rules={[
          { required: true, whitespace: true, message: "请输入配置键" },
          { max: 128, message: "配置键最多 128 个字符" },
        ]}
      >
        <Input placeholder="请输入配置键" maxLength={128} showCount />
      </FieldPermissionFormItem>

      {/* 空字符串是有效配置值，提交时保留空格和换行。 */}
      <FieldPermissionFormItem
        module={moduleOption.module}
        name="configValue"
        label="配置值"
        rules={[{ max: 4096, message: "配置值最多 4096 个字符" }]}
      >
        <Input.TextArea
          autoSize={{ minRows: 5, maxRows: 12 }}
          placeholder="请输入配置值，可留空"
          maxLength={4096}
          showCount
        />
      </FieldPermissionFormItem>
    </Form>
  );
}
