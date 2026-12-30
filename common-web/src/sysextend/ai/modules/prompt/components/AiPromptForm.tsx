import { aiPromptOption as moduleOption } from "../options/AiPromptOption";
import { FieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/FieldPermissionFormItem";
import { DictTitleSelect } from "@/sysbase/modules/system/dict/title/components/DictTitleSelect";
import { DictTitleTreeSelect } from "@/sysbase/modules/system/dict/title/components/DictTitleTreeSelect";
import { DictTitleEnum } from "@/sysbase/modules/system/dict/title/types/DictTitleEnum";
import { Col, Form, Input, Row, type FormInstance } from "antd";

interface AiPromptFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function AiPromptForm(props: AiPromptFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="aiPromptEdit"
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
              name="name"
              label="名称"
              rules={[{ required: true, message: "请输入名称" }]}
            >
              <Input placeholder="请输入名称" showCount maxLength={20} />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="code"
              label="编码"
              rules={[{ required: true, message: "请输入编码" }]}
            >
              <Input placeholder="请输入编码" showCount maxLength={20} />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="categoryId"
              label="分类"
              rules={[{ required: true, message: "请选择分类" }]}
            >
              <DictTitleTreeSelect
                dictCode={DictTitleEnum.AiPromptCategory}
                valueKey="id"
                placeholder="请选择分类"
                allowClear
                showRootNode={false}
              />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="tagIds"
              label="关联标签"
              rules={[{ required: false, message: "请选择关联标签" }]}
            >
              <DictTitleSelect
                dictCode={DictTitleEnum.AiPromptTag}
                valueKey="id"
                placeholder="请选择标签"
                allowClear
                mode="multiple"
              />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="type"
              label="类型"
              rules={[{ required: true, message: "请输入类型" }]}
            >
              <Input placeholder="请输入类型" showCount maxLength={20} />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="content"
              label="内容"
              rules={[{ required: true, message: "请输入内容" }]}
            >
              <Input.TextArea
                rows={4}
                placeholder="请输入内容"
                showCount
                maxLength={500}
              />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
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
