import { dictContentOption as moduleOption } from "../options/DictContentOption";
import {
  Col,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
  type FormInstance,
} from "antd";
import { DictTitleSelect } from "../../title/components/DictTitleSelect";
import { DictTitleEnum } from "../../title/types/DictTitleEnum";
import { DictTitleTreeSelect } from "../../title/components/DictTitleTreeSelect";
import { FieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/FieldPermissionFormItem";

interface DictContentFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
  dictCode?: string;
}

export function DictContentForm(props: DictContentFormProps) {
  const { formInstance, handleSubmit, dictCode = "" } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="dictContentEdit"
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
              name="parentId"
              label="父级"
              rules={[{ required: false, message: "请选择父级" }]}
            >
              <DictTitleTreeSelect
                dictCode={dictCode}
                valueKey="id"
                showRootNode={true}
                placeholder="请选择父级"
                allowClear
              />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="name"
              label="字典内容名称"
              rules={[{ required: true, message: "请输入字典内容名称" }]}
            >
              <Input placeholder="请输入字典内容名称" showCount maxLength={50} />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="value"
              label="字典内容值"
              rules={[{ required: true, message: "请输入字典内容值" }]}
            >
              <Input placeholder="请输入字典内容值" showCount maxLength={50} />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="code"
              label="字典内容编码"
              rules={[{ required: true, message: "请输入字典内容编码" }]}
            >
              <Input placeholder="请输入字典内容编码" showCount maxLength={50} />
            </FieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <FieldPermissionFormItem
              module={moduleOption.module}
              name="style"
              label="字典内容样式"
              rules={[{ required: false, message: "请输入字典内容样式" }]}
            >
              <DictTitleSelect
                dictCode={DictTitleEnum.DictStyle}
                placeholder="请选择字典内容样式"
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
              name="defaultFlag"
              label="是否默认"
              rules={[{ required: true, message: "请选择是否默认" }]}
            >
              <Select
                placeholder="请选择是否默认"
                options={[
                  { value: 1, label: "是" },
                  { value: 0, label: "否" },
                ]}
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
                maxLength={200}
              />
            </FieldPermissionFormItem>
          </Col>
        </Row>
      </Form>
    </>
  );
}
