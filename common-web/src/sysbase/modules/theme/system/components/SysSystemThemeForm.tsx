import { sysSystemThemeOption as moduleOption } from "../options/SysSystemThemeOption";
import { SysFieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/SysFieldPermissionFormItem";
import { Col, Form, Input, Row, type FormInstance } from "antd";

interface SysSystemThemeFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function SysSystemThemeForm(props: SysSystemThemeFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="sysSystemThemeEdit"
        colon={true}
        onFinish={(values) => {
          handleSubmit({ ...values });
        }}
        labelAlign={"left"}
      >
        <Row gutter={16}>
          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="name"
              label="主题名称"
              rules={[{ required: true, message: "请输入主题名称" }]}
            >
              <Input placeholder="请输入主题名称" showCount maxLength={50} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="category"
              label="分类"
              rules={[{ required: true, message: "请输入分类" }]}
            >
              <Input placeholder="请输入分类" showCount maxLength={50} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="content"
              label="主题内容"
              rules={[{ required: true, message: "请输入主题内容" }]}
            >
              <Input.TextArea
                rows={6}
                placeholder="请输入主题内容"
                showCount
                maxLength={2000}
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="remark"
              label="备注"
              rules={[{ required: false, message: "请输入备注" }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="请输入备注"
                showCount
                maxLength={200}
              />
            </SysFieldPermissionFormItem>
          </Col>
        </Row>
      </Form>
    </>
  );
}
