import { roleOption as moduleOption } from "../options/RoleOption";
import { Col, Form, Input, InputNumber, Row, type FormInstance } from "antd";
import { DictTitleSelect } from "../../../system/dict/title/components/DictTitleSelect";
import { DictTitleEnum } from "../../../system/dict/title/types/DictTitleEnum";
import { FieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/FieldPermissionFormItem";

interface RoleFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function RoleForm(props: RoleFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="roleEdit"
        colon={true}
        onFinish={(values) => {
          console.log(values);
          handleSubmit({ ...values });
        }}
        labelAlign={"left"}
      >
        <Row gutter={16}>
          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="name"
              label="角色名称"
              rules={[{ required: true, message: "请输入角色名称" }]}
            >
              <Input placeholder="请输入角色名称" showCount maxLength={20} />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="code"
              label="角色编码"
              rules={[{ required: true, message: "请输入角色编码" }]}
            >
              <Input placeholder="请输入角色编码" showCount maxLength={20} />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="type"
              label="角色类型"
              rules={[{ required: true, message: "请选择角色类型" }]}
            >
              <DictTitleSelect
                dictCode={DictTitleEnum.RoleType}
                placeholder="请选择数据范围"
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
