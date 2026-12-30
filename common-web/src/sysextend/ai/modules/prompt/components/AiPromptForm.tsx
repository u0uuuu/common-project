import { aiPromptOption as moduleOption } from "../options/AiPromptOption";
import { SysFieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/SysFieldPermissionFormItem";
import { SysDictTitleSelect } from "@/sysbase/modules/system/dict/title/components/SysDictTitleSelect";
import { SysDictTitleTreeSelect } from "@/sysbase/modules/system/dict/title/components/SysDictTitleTreeSelect";
import { SysDictTitleEnum } from "@/sysbase/modules/system/dict/title/types/SysDictTitleEnum";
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
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="name"
              label="名称"
              rules={[{ required: true, message: "请输入名称" }]}
            >
              <Input placeholder="请输入名称" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="code"
              label="编码"
              rules={[{ required: true, message: "请输入编码" }]}
            >
              <Input placeholder="请输入编码" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="categoryId"
              label="分类"
              rules={[{ required: true, message: "请选择分类" }]}
            >
              <SysDictTitleTreeSelect
                dictCode={SysDictTitleEnum.AiPromptCategory}
                valueKey="id"
                placeholder="请选择分类"
                allowClear
                showRootNode={false}
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="tagIds"
              label="关联标签"
              rules={[{ required: false, message: "请选择关联标签" }]}
            >
              <SysDictTitleSelect
                dictCode={SysDictTitleEnum.AiPromptTag}
                valueKey="id"
                placeholder="请选择标签"
                allowClear
                mode="multiple"
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="type"
              label="类型"
              rules={[{ required: true, message: "请输入类型" }]}
            >
              <Input placeholder="请输入类型" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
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
