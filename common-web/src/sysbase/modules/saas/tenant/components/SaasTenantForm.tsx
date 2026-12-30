import { saasTenantOption as moduleOption } from "../options/SaasTenantOption";
import { SysDictTitleSelect } from "@/sysbase/modules/system/dict/title/components/SysDictTitleSelect";
import { SysDictTitleEnum } from "@/sysbase/modules/system/dict/title/types/SysDictTitleEnum";
import { Col, Form, Input, Row, type FormInstance } from "antd";
import { SaasPlanSelect } from "../../plan/components/SaasPlanSelect";
import { SingleFileUpload } from "@/sysbase/common/components/form/SingleFileUpload";
import { SysFieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/SysFieldPermissionFormItem";
import { StringDatePicker } from "@/sysbase/common/components/form/StringDatePicker";

interface SaasTenantFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function SaasTenantForm(props: SaasTenantFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="saasTenantEdit"
        colon={true}
        onFinish={(values) => {
          console.log(values);
          handleSubmit(values);
        }}
        labelAlign={"left"}
      >
        <Row gutter={16}>
          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="name"
              label="Saas租户名称"
              rules={[{ required: true, message: "请输入Saas租户名称" }]}
            >
              <Input placeholder="请输入Saas租户名称" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="code"
              label="Saas租户编码"
              rules={[{ required: true, message: "请输入Saas租户编码" }]}
            >
              <Input placeholder="请输入Saas租户编码" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="contactName"
              label="联系人"
              rules={[{ required: true, message: "请输入联系人" }]}
            >
              <Input placeholder="请输入联系人" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="contactPhone"
              label="联系电话"
              rules={[{ required: false, message: "请输入联系电话" }]}
            >
              <Input placeholder="请输入联系电话" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="contactEmail"
              label="联系邮箱"
              rules={[
                { required: false, message: "请输入联系邮箱" },
                { type: "email", message: "请输入正确的邮箱地址" },
              ]}
            >
              <Input placeholder="请输入联系邮箱" showCount maxLength={50} />
            </SysFieldPermissionFormItem>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="logo"
              label="Logo"
              rules={[{ required: false, message: "请上传Logo" }]}
            >
              <SingleFileUpload
                action="http://127.0.0.1:8081/api/v1/file/upload"
                listType="picture-card"
              >
                上传Logo
              </SingleFileUpload>
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="companyName"
              label="企业名称"
              rules={[{ required: true, message: "请输入企业名称" }]}
            >
              <Input placeholder="请输入企业名称" showCount maxLength={50} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="companyShortName"
              label="企业简称"
              rules={[{ required: false, message: "请输入企业简称" }]}
            >
              <Input placeholder="请输入企业简称" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="creditCode"
              label="社会信用代码"
              rules={[{ required: false, message: "请输入社会信用代码" }]}
            >
              <Input
                placeholder="请输入社会信用代码"
                showCount
                maxLength={50}
              />
            </SysFieldPermissionFormItem>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="expireTime"
              label="过期时间"
              rules={[{ required: true, message: "请选择过期时间" }]}
            >
              <StringDatePicker
                style={{ width: "100%" }}
                showTime
                format="YYYY-MM-DD HH:mm:ss"
                placeholder="请选择过期时间"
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
                allowClear
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="reason"
              label="停用原因"
              rules={[{ required: false, message: "请输入停用原因" }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="请输入停用原因"
                showCount
                maxLength={100}
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="planId"
              label="Saas套餐"
              rules={[{ required: false, message: "请选择Saas套餐" }]}
            >
              <SaasPlanSelect placeholder="请选择Saas套餐" allowClear />
            </SysFieldPermissionFormItem>
          </Col>
        </Row>
      </Form>
    </>
  );
}
