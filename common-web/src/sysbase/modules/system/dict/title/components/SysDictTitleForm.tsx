import { sysDictTitleOption as moduleOption } from "../options/SysDictTitleOption";
import { Col, Form, Input, InputNumber, Row, type FormInstance } from "antd";
import { SysDictTitleSelect } from "./SysDictTitleSelect";
import { SysDictTitleEnum } from "../types/SysDictTitleEnum";
import { SysFieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/SysFieldPermissionFormItem";
import { SaasTenantSelect } from "@/sysbase/modules/saas/tenant/components/SaasTenantSelect";

interface SysDictTitleFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function SysDictTitleForm(props: SysDictTitleFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="sysDictTitleEdit"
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
              name="name"
              label="字典标题名称"
              rules={[{ required: true, message: "请输入字典标题名称" }]}
            >
              <Input placeholder="请输入字典标题名称" showCount maxLength={50} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="code"
              label="字典标题编码"
              rules={[{ required: true, message: "请输入字典标题编码" }]}
            >
              <Input placeholder="请输入字典标题编码" showCount maxLength={50} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="type"
              label="字典标题类型"
              rules={[{ required: true, message: "请输入字典标题类型" }]}
            >
              <SysDictTitleSelect
                dictCode={SysDictTitleEnum.DictType}
                placeholder="请选择字典标题类型"
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="sort"
              label="显示顺序"
              rules={[{ required: true, message: "请输入显示顺序" }]}
            >
              <InputNumber
                style={{ width: "100%" }}
                placeholder="请输入显示顺序"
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
              label="字典标题描述"
              rules={[{ required: false, message: "请输入字典标题描述" }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="请输入字典标题描述"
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
