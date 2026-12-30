import { categoryTitleOption as moduleOption } from "../options/CategoryTitleOption";
import {
  Col,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
  type FormInstance,
} from "antd";
import { FieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/FieldPermissionFormItem";

interface CategoryTitleFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function CategoryTitleForm(props: CategoryTitleFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        initialValues={{ sort: 0, status: 1 }}
        name="categoryTitleEdit"
        colon={true}
        onFinish={(values) => {
          handleSubmit({ ...values });
        }}
        labelAlign={"left"}
      >
        <Row gutter={16}>
          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="name"
              label="分类标题名称"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: "请输入分类标题名称",
                },
              ]}
            >
              <Input
                placeholder="请输入分类标题名称"
                showCount
                maxLength={64}
              />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="code"
              label="分类标题编码"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: "请输入分类标题编码",
                },
              ]}
            >
              <Input
                placeholder="请输入分类标题编码"
                showCount
                maxLength={64}
              />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="icon"
              label="图标"
            >
              <Input
                allowClear
                placeholder="例如 mdi:folder-outline"
                maxLength={128}
                showCount
              />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="sort"
              label="显示顺序"
              rules={[{ required: true, message: "请输入显示顺序" }]}
            >
              <InputNumber
                min={0}
                max={2147483647}
                precision={0}
                style={{ width: "100%" }}
                placeholder="请输入显示顺序"
              />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="status"
              label="状态"
              rules={[{ required: true, message: "请选择状态" }]}
            >
              <Select
                options={[
                  { label: "启用", value: 1 },
                  { label: "停用", value: 0 },
                ]}
              />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="remark"
              label="备注"
              rules={[{ required: false, message: "请输入备注" }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="请输入备注"
                showCount
                maxLength={255}
              />
            </FieldPermissionFormItem>
          </Col>
        </Row>
      </Form>
    </>
  );
}
