import { deptOption as moduleOption } from "../options/DeptOption";
import { DeptTreeSelect } from "@/sysbase/modules/system/dept/components/DeptTreeSelect";
import { Col, Form, Input, InputNumber, Row, type FormInstance } from "antd";
import { DictTitleSelect } from "../../dict/title/components/DictTitleSelect";
import { DictTitleEnum } from "../../dict/title/types/DictTitleEnum";
import { FieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/FieldPermissionFormItem";
import { SaasTenantSelect } from "@/sysbase/modules/saas/tenant/components/SaasTenantSelect";

interface DeptFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function DeptForm(props: DeptFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="deptEdit"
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
              name="parentId"
              label="父级部门"
              rules={[{ required: true, message: "请选择父级部门" }]}
            >
              <DeptTreeSelect
                placeholder="请选择父级部门"
                allowClear
                showRootNode={true}
              />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="name"
              label="部门名称"
              rules={[{ required: true, message: "请输入部门名称" }]}
            >
              <Input placeholder="请输入部门名称" showCount maxLength={20} />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="code"
              label="部门编码"
              rules={[{ required: true, message: "请输入部门编码" }]}
            >
              <Input placeholder="请输入部门编码" showCount maxLength={20} />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="sort"
              label="排序"
              rules={[{ required: true, message: "请输入排序" }]}
            >
              <InputNumber style={{ width: "100%" }} placeholder="请输入排序" />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="header"
              label="负责人"
              rules={[{ required: false, message: "请输入部门负责人" }]}
            >
              <Input placeholder="请输入部门负责人" showCount maxLength={20} />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="phone"
              label="联系电话"
              rules={[{ required: false, message: "请输入部门联系电话" }]}
            >
              <Input
                placeholder="请输入部门联系电话"
                showCount
                maxLength={20}
              />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="mail"
              label="邮箱地址"
              rules={[{ required: false, message: "请输入部门邮箱地址" }]}
            >
              <Input
                placeholder="请输入部门邮箱地址"
                showCount
                maxLength={50}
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
              name="description"
              label="部门描述"
              rules={[{ required: false, message: "请输入部门描述" }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="请输入部门描述"
                showCount
                maxLength={100}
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
