import { storageProviderOption as moduleOption } from "../options/StorageProviderOption";
import {
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  type FormInstance,
} from "antd";
import { FieldPermissionFormItem as Item } from "@/sysbase/modules/permission/field/components/FieldPermissionFormItem";

interface StorageProviderFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function StorageProviderForm({
  formInstance,
  handleSubmit,
}: StorageProviderFormProps) {
  // 仅 S3 显示连接参数，卸载时清除输入的密钥。
  const isS3 = Form.useWatch("type", formInstance) === "S3";
  return (
    <Form
      form={formInstance}
      layout="vertical"
      name="storageProviderEdit"
      onFinish={handleSubmit}
      initialValues={{ sort: 0, type: "LOCAL", status: 1, pathStyle: false }}
    >
      <Item
        module={moduleOption.module}
        name="name"
        label="存储位置名称"
        rules={[{ required: true, message: "请填写存储位置名称" }]}
      >
        <Input maxLength={100} placeholder="请输入存储位置名称" />
      </Item>
      <Item
        module={moduleOption.module}
        name="code"
        label="存储位置编码"
        rules={[{ required: true, message: "请填写存储位置编码" }]}
      >
        <Input maxLength={64} placeholder="请输入存储位置编码" />
      </Item>
      <Item
        module={moduleOption.module}
        name="type"
        label="存储类型"
        rules={[{ required: true, message: "请填写存储类型" }]}
      >
        <Select
          options={[
            { label: "本地存储（LOCAL）", value: "LOCAL" },
            { label: "对象存储（S3）", value: "S3" },
          ]}
        />
      </Item>
      {isS3 && (
        <>
          <Item
            module={moduleOption.module}
            name="endpoint"
            label="服务端点"
            rules={[{ required: true, message: "请填写服务端点" }]}
          >
            <Input maxLength={512} placeholder="http://192.168.1.10:9000" />
          </Item>
          <Item
            module={moduleOption.module}
            name="accessKey"
            label="访问密钥 ID"
            rules={[{ required: true, message: "请填写访问密钥 ID" }]}
          >
            <Input maxLength={256} placeholder="请输入访问密钥 ID" />
          </Item>
          <Item
            module={moduleOption.module}
            name="secretKey"
            label="访问密钥"
            preserve={false}
            rules={[
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (
                    value?.trim() ||
                    (getFieldValue("id") && getFieldValue("type") === "S3")
                  )
                    return Promise.resolve();
                  return Promise.reject(new Error("请输入访问密钥"));
                },
              }),
            ]}
          >
            <Input.Password
              autoComplete="new-password"
              maxLength={512}
              placeholder="编辑原 S3 存储位置时留空保留，变更密钥 ID 时请重填"
            />
          </Item>
          <Item
            module={moduleOption.module}
            name="bucket"
            label="存储桶名称"
            rules={[{ required: true, message: "请填写存储桶名称" }]}
          >
            <Input maxLength={128} placeholder="请输入存储桶名称" />
          </Item>
          <Item module={moduleOption.module} name="region" label="存储区域">
            <Input maxLength={128} placeholder="us-east-1" />
          </Item>
          <Item
            module={moduleOption.module}
            name="pathStyle"
            label="路径访问模式"
            valuePropName="checked"
          >
            <Switch />
          </Item>
        </>
      )}
      <Item
        module={moduleOption.module}
        name="basePath"
        label="基础路径"
        rules={[{ required: !isS3, message: "请填写基础路径" }]}
      >
        <Input maxLength={512} placeholder="请输入基础路径" />
      </Item>
      <Item
        module={moduleOption.module}
        name="sort"
        label="排序"
        rules={[{ required: true, message: "请填写排序" }]}
      >
        <InputNumber
          precision={0}
          min={-2147483648}
          max={2147483647}
          style={{ width: "100%" }}
        />
      </Item>
      <Item
        module={moduleOption.module}
        name="status"
        label="状态"
        rules={[{ required: true, message: "请填写状态" }]}
      >
        <Select
          options={[
            { label: "启用", value: 1 },
            { label: "停用", value: 0 },
          ]}
        />
      </Item>
      <Item module={moduleOption.module} name="remark" label="备注">
        <Input.TextArea
          rows={3}
          maxLength={500}
          showCount
          placeholder="请输入备注"
        />
      </Item>
    </Form>
  );
}
