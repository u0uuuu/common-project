import { SingleFileUpload } from "@/sysbase/common/components/form/SingleFileUpload";
import { aiProviderOption as moduleOption } from "../options/AiProviderOption";
import { SysFieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/SysFieldPermissionFormItem";
import { SysDictTitleSelect } from "@/sysbase/modules/system/dict/title/components/SysDictTitleSelect";
import { SysDictTitleEnum } from "@/sysbase/modules/system/dict/title/types/SysDictTitleEnum";
import { Col, Form, Input, Row, type FormInstance } from "antd";
import { getRequestPath } from "@/sysbase/modules/config/stores/useServerConfigStore";

interface AiProviderFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function AiProviderForm(props: AiProviderFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="aiProviderEdit"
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
              label="名称"
              rules={[{ required: true, message: "请输入名称" }]}
            >
              <Input placeholder="请输入名称" showCount maxLength={50} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="code"
              label="编码"
              rules={[{ required: true, message: "请输入编码" }]}
            >
              <Input placeholder="请输入编码" showCount maxLength={50} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="apiUrl"
              label="API地址"
              rules={[{ required: true, message: "请输入API地址" }]}
            >
              <Input placeholder="请输入API地址" showCount maxLength={200} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="protocol"
              label="协议"
              rules={[{ required: true, message: "请选择协议" }]}
            >
              <SysDictTitleSelect
                dictCode={SysDictTitleEnum.AiProtocolType}
                placeholder="请选择协议"
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="type"
              label="类型"
              rules={[{ required: true, message: "请选择类型" }]}
            >
              <SysDictTitleSelect
                dictCode={SysDictTitleEnum.AiProviderType}
                placeholder="请选择类型"
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="website"
              label="官网"
              rules={[{ required: false, message: "请输入官网" }]}
            >
              <Input placeholder="请输入官网" showCount maxLength={200} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="logo"
              label="Logo"
              rules={[{ required: false, message: "请输入Logo" }]}
            >
              <SingleFileUpload
                action={getRequestPath("/api/v1/file/upload")}
                listType="picture-card"
              >
                上传Logo
              </SingleFileUpload>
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
