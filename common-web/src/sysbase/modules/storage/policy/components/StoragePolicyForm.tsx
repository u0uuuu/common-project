import { storagePolicyOption as moduleOption } from "../options/StoragePolicyOption";
import { Form, Input, InputNumber, Select, type FormInstance } from "antd";
import { FieldPermissionFormItem as Item } from "@/sysbase/modules/permission/field/components/FieldPermissionFormItem";
import { StorageProviderApi } from "../../provider/api/StorageProviderApi";
import { useRequest } from "ahooks";

interface StoragePolicyFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function StoragePolicyForm({
  formInstance,
  handleSubmit,
}: StoragePolicyFormProps) {
  // 每次打开表单时获取当前可访问的存储位置。
  const { data, loading, error, refresh } = useRequest(
    StorageProviderApi.options,
  );
  return (
    <Form
      form={formInstance}
      layout="vertical"
      name="storagePolicyEdit"
      onFinish={handleSubmit}
      initialValues={{ sort: 0 }}
    >
      <Item
        module={moduleOption.module}
        name="name"
        label="存储策略名称"
        rules={[{ required: true, message: "请填写存储策略名称" }]}
      >
        <Input maxLength={100} placeholder="请输入存储策略名称" />
      </Item>
      <Item
        module={moduleOption.module}
        name="code"
        label="存储策略编码"
        rules={[{ required: true, message: "请填写存储策略编码" }]}
      >
        <Input maxLength={64} placeholder="请输入存储策略编码" />
      </Item>
      <Item
        module={moduleOption.module}
        name="storageProviderId"
        label="存储位置"
        rules={[{ required: true, message: "请填写存储位置" }]}
      >
        <Select
          showSearch
          optionFilterProp="label"
          placeholder="请选择存储位置"
          options={data}
          loading={loading}
          onOpenChange={(open) => {
            if (open) refresh();
          }}
        />
      </Item>
      {error && (
        <button type="button" onClick={refresh}>
          存储位置加载失败，点击重试
        </button>
      )}
      <Item
        module={moduleOption.module}
        name="pathTemplate"
        label="路径模板"
        rules={[{ required: true, message: "请填写路径模板" }]}
      >
        <Input maxLength={512} placeholder="例如 uploads/{yyyy}/{MM}" />
      </Item>
      <Item
        module={moduleOption.module}
        name="maxFileSize"
        label="单文件最大字节数"
        rules={[{ required: true, message: "请填写单文件最大字节数" }]}
      >
        <InputNumber
          stringMode
          precision={0}
          min="1"
          max="9223372036854775807"
          style={{ width: "100%" }}
          placeholder="以字节为单位，如 10485760"
        />
      </Item>
      <Item
        module={moduleOption.module}
        name="allowedExtensions"
        label="允许的扩展名"
      >
        <Input maxLength={1024} placeholder="例如 jpg,png,pdf" />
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
