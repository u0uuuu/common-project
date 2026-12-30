import { sysFieldPermissionOption as moduleOption } from "../options/SysFieldPermissionOption";
import {
  Col,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
  Switch,
  type FormInstance,
} from "antd";
import { SysFieldPermissionFormItem } from "./SysFieldPermissionFormItem";

interface SysFieldPermissionFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function SysFieldPermissionForm(props: SysFieldPermissionFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="sysFieldPermissionEdit"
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
              name="targetType"
              label="目标类型"
              rules={[{ required: true, message: "请选择目标类型" }]}
            >
              <Select
                placeholder="请选择目标类型"
                options={[
                  { value: "tenant", label: "租户" },
                  { value: "user", label: "用户" },
                  { value: "role", label: "角色" },
                  { value: "dept", label: "部门" },
                  { value: "post", label: "岗位" },
                ]}
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="targetId"
              label="目标ID"
              rules={[{ required: true, message: "请输入目标ID" }]}
            >
              <Input placeholder="请输入目标ID" />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="module"
              label="模块名称"
              rules={[{ required: true, message: "请输入模块名称" }]}
            >
              <Input placeholder="请输入模块名称" showCount maxLength={50} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="field"
              label="模块字段名称"
              rules={[{ required: true, message: "请输入模块字段名称" }]}
            >
              <Input
                placeholder="请输入模块字段名称"
                showCount
                maxLength={50}
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="strategy"
              label="脱敏类型"
              rules={[{ required: true, message: "请选择脱敏类型" }]}
            >
              <Select
                placeholder="请选择脱敏类型"
                options={[
                  { value: "NONE", label: "不脱敏" },
                  { value: "PART", label: "部分脱敏" },
                  { value: "HIDE", label: "不显示" },
                  { value: "STAR", label: "全部星号" },
                  { value: "MD5", label: "MD5" },
                  { value: "SHA1", label: "SHA1" },
                  { value: "SHA256", label: "SHA256" },
                  { value: "SHA512", label: "SHA512" },
                  { value: "BASE64", label: "Base64" },
                  { value: "HEX", label: "Hex" },
                  { value: "URL", label: "URL" },
                  { value: "EMAIL", label: "Email" },
                  { value: "PHONE", label: "Phone" },
                  { value: "IDCARD", label: "身份证" },
                  { value: "ADDRESS", label: "地址" },
                ]}
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="pattern"
              label="脱敏规则"
              rules={[{ required: false, message: "请输入脱敏规则" }]}
            >
              <Input placeholder="请输入脱敏规则" showCount maxLength={100} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={12}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="editable"
              label="是否可编辑"
              valuePropName="checked"
            >
              <Switch />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="priority"
              label="优先级"
              rules={[{ required: true, message: "请输入优先级" }]}
            >
              <InputNumber
                style={{ width: "100%" }}
                placeholder="请输入优先级"
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="status"
              label="是否启用"
              rules={[{ required: true, message: "请选择是否启用" }]}
            >
              <Select
                placeholder="请选择是否启用"
                options={[
                  { value: 1, label: "启用" },
                  { value: 0, label: "停用" },
                ]}
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="description"
              label="描述"
              rules={[{ required: false, message: "请输入描述" }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="请输入描述"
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
