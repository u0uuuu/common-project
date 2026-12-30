import { postOption as moduleOption } from "../options/PostOption";
import { Col, Form, Input, InputNumber, Row, type FormInstance } from "antd";
import { DictTitleSelect } from "../../dict/title/components/DictTitleSelect";
import { DictTitleEnum } from "../../dict/title/types/DictTitleEnum";
import { FieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/FieldPermissionFormItem";
import { SaasTenantSelect } from "@/sysbase/modules/saas/tenant/components/SaasTenantSelect";

interface PostFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function PostForm(props: PostFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="postEdit"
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
              name="tenantId"
              label="Saas租户名称"
              rules={[{ required: false, message: "请选择Saas租户" }]}
            >
              <SaasTenantSelect placeholder="请选择Saas租户" allowClear />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="name"
              label="岗位名称"
              rules={[{ required: true, message: "请输入岗位名称" }]}
            >
              <Input placeholder="请输入岗位名称" showCount maxLength={20} />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="code"
              label="岗位编码"
              rules={[{ required: true, message: "请输入岗位编码" }]}
            >
              <Input placeholder="请输入岗位编码" showCount maxLength={20} />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="type"
              label="岗位类型"
              rules={[{ required: true, message: "请输入岗位类型" }]}
            >
              <DictTitleSelect
                dictCode={DictTitleEnum.PostType}
                valueType="number"
                placeholder="请选择岗位类型"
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
              <DictTitleSelect
                dictCode={DictTitleEnum.Status}
                valueType="number"
                placeholder="请选择状态"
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
                maxLength={50}
              />
            </FieldPermissionFormItem>
          </Col>
        </Row>
      </Form>
    </>
  );
}
