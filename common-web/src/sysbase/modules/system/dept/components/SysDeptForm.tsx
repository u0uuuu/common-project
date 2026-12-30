import { sysDeptOption as moduleOption } from "../options/SysDeptOption";
import { SysDeptTreeSelect } from "@/sysbase/modules/system/dept/components/SysDeptTreeSelect";
import { Col, Form, Input, InputNumber, Row, type FormInstance } from "antd";
import { SysDictTitleSelect } from "../../dict/title/components/SysDictTitleSelect";
import { SysDictTitleEnum } from "../../dict/title/types/SysDictTitleEnum";
import { SysFieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/SysFieldPermissionFormItem";
import { SaasTenantSelect } from "@/sysbase/modules/saas/tenant/components/SaasTenantSelect";

interface SysDeptFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function SysDeptForm(props: SysDeptFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="sysDeptEdit"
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
              name="tenantId"
              label="Saas租户名称"
              rules={[{ required: false, message: "请选择Saas租户" }]}
            >
              <SaasTenantSelect placeholder="请选择Saas租户" allowClear />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="parentId"
              label="父级部门"
              rules={[{ required: true, message: "请选择父级部门" }]}
            >
              <SysDeptTreeSelect
                placeholder="请选择父级部门"
                allowClear
                showRootNode={true}
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="name"
              label="部门名称"
              rules={[{ required: true, message: "请输入部门名称" }]}
            >
              <Input placeholder="请输入部门名称" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="code"
              label="部门编码"
              rules={[{ required: true, message: "请输入部门编码" }]}
            >
              <Input placeholder="请输入部门编码" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="sort"
              label="排序"
              rules={[{ required: true, message: "请输入排序" }]}
            >
              <InputNumber style={{ width: "100%" }} placeholder="请输入排序" />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="header"
              label="负责人"
              rules={[{ required: false, message: "请输入部门负责人" }]}
            >
              <Input placeholder="请输入部门负责人" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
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
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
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
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="status"
              label="状态"
              rules={[{ required: true, message: "请选择状态" }]}
            >
              <SysDictTitleSelect
                dictCode={SysDictTitleEnum.Status}
                valueType="number"
                placeholder="请选择状态"
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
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
                maxLength={50}
              />
            </SysFieldPermissionFormItem>
          </Col>
        </Row>
      </Form>
    </>
  );
}
