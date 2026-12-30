import { aiModelOption as moduleOption } from "../options/AiModelOption";
import { SysFieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/SysFieldPermissionFormItem";
import { SysDictTitleSelect } from "@/sysbase/modules/system/dict/title/components/SysDictTitleSelect";
import { SysDictTitleEnum } from "@/sysbase/modules/system/dict/title/types/SysDictTitleEnum";
import {
  Col,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
  type FormInstance,
} from "antd";
import { AiProviderSelect } from "../../provider/components/AiProviderSelect";

interface AiModelFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function AiModelForm(props: AiModelFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="aiModelEdit"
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
              name="providerId"
              label="厂商"
              rules={[{ required: false, message: "请选择厂商" }]}
            >
              <AiProviderSelect placeholder="请选择厂商" allowClear />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="maxToken"
              label="最大Token"
              rules={[{ required: true, message: "请输入最大Token" }]}
            >
              <InputNumber
                style={{ width: "100%" }}
                placeholder="请输入最大Token"
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="defaultFlag"
              label="是否默认"
              rules={[{ required: true, message: "请选择是否默认" }]}
            >
              <Select
                placeholder="请选择是否默认"
                options={[
                  {
                    label: "是",
                    value: 1,
                  },
                  {
                    label: "否",
                    value: 0,
                  },
                ]}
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
