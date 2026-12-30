import { aiConversationOption as moduleOption } from "../options/AiConversationOption";
import { SysFieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/SysFieldPermissionFormItem";
import { Col, Form, Input, Row, type FormInstance } from "antd";

interface AiConversationFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function AiConversationForm(props: AiConversationFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="aiConversationEdit"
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
              name="title"
              label="标题"
              rules={[{ required: true, message: "请输入标题" }]}
            >
              <Input placeholder="请输入标题" showCount maxLength={50} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="appId"
              label="应用"
              rules={[{ required: false, message: "请选择应用" }]}
            >
              <Input placeholder="请输入应用id" showCount maxLength={50} />
            </SysFieldPermissionFormItem>
          </Col>
        </Row>
      </Form>
    </>
  );
}
