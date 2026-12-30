import { sysTagContentOption as moduleOption } from "../options/SysTagContentOption";
import {
  Col,
  ColorPicker,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
  TreeSelect,
  type FormInstance,
} from "antd";
import { SysFieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/SysFieldPermissionFormItem";

import { useQuery } from "@tanstack/react-query";
import { SysTagContentApi } from "../api/SysTagContentApi";
import type { VO } from "../options/SysTagContentOption";

interface ParentOption {
  title: string;
  value: string;
  children?: ParentOption[];
}

/** 过滤当前节点及整个子树，避免选择自己或后代作为上级。 */
function parentOptions(nodes: VO[], currentId?: string): ParentOption[] {
  // 跳过当前节点后只递归处理仍可选的分支。
  return nodes
    .filter((node) => node.id !== currentId)
    .map((node) => ({
      title: node.name || node.code || node.id,
      value: node.id,
      children: node.children?.length
        ? parentOptions(node.children, currentId)
        : undefined,
    }));
}

interface SysTagContentFormProps {
  /** 从标题页进入时锁定归属，直接打开时允许选择标题。 */
  fixedTitleCode?: string;
  titleOptions: { label: string; value: string }[];
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function SysTagContentForm(props: SysTagContentFormProps) {
  const { formInstance, handleSubmit } = props;

  // 按当前标题加载整棵树，编辑时读取表单里未注册的主键。
  const selectedTitle = Form.useWatch("titleCode", formInstance);
  const titleCode = props.fixedTitleCode ?? selectedTitle;
  const currentId = Form.useWatch("id", { form: formInstance, preserve: true });
  const {
    data: nodes = [],
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["SysTagContent", "parents", titleCode],
    queryFn: () => SysTagContentApi.tree(titleCode),
    enabled: !!titleCode,
    gcTime: 0,
  });

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        initialValues={{
          titleCode: props.fixedTitleCode,
          color: "#1677FF",
          sort: 0,
          status: 1,
          parentId: "0",
        }}
        name="sysTagContentEdit"
        colon={true}
        onFinish={(values) => {
          handleSubmit({ ...values });
        }}
        labelAlign={"left"}
      >
        <Row gutter={16}>
          {/* 标题与筛选框共用可见选项，编辑时按原编码回显。 */}
          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="titleCode"
              label="所属标签标题"
              rules={[{ required: true, message: "请选择标签标题" }]}
            >
              <Select
                disabled={!!props.fixedTitleCode}
                options={props.titleOptions}
                onChange={() => formInstance.setFieldValue("parentId", "0")}
                placeholder="请选择标签标题"
                showSearch={{ optionFilterProp: "label" }}
              />
            </SysFieldPermissionFormItem>
          </Col>
          {/* 切换标题后回到顶层，不能沿用其他标题的上级。 */}
          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="parentId"
              label="上级标签"
            >
              <TreeSelect
                disabled={!titleCode}
                loading={isFetching}
                placeholder="请选择上级标签"
                treeDefaultExpandAll
                onOpenChange={(open) => {
                  if (open && titleCode) void refetch();
                }}
                treeData={[
                  {
                    title: "顶级标签",
                    value: "0",
                    children: parentOptions(nodes, currentId),
                  },
                ]}
              />
            </SysFieldPermissionFormItem>
          </Col>
          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="name"
              label="标签内容名称"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: "请输入标签内容名称",
                },
              ]}
            >
              <Input
                placeholder="请输入标签内容名称"
                showCount
                maxLength={64}
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="code"
              label="标签内容编码"
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: "请输入标签内容编码",
                },
              ]}
            >
              <Input
                placeholder="请输入标签内容编码"
                showCount
                maxLength={64}
              />
            </SysFieldPermissionFormItem>
          </Col>

          {/* 将选色器返回的颜色对象转成接口使用的六位 RGB 字符串。 */}
          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="color"
              label="标签颜色"
              getValueFromEvent={(color) => color.toHexString()}
              rules={[{ required: true, message: "请选择标签颜色" }]}
            >
              <ColorPicker disabledAlpha showText format="hex" />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="icon"
              label="图标"
            >
              <Input
                allowClear
                placeholder="例如 mdi:folder-outline"
                maxLength={128}
                showCount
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
                min={0}
                max={2147483647}
                precision={0}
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
              <Select
                options={[
                  { label: "启用", value: 1 },
                  { label: "停用", value: 0 },
                ]}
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
                maxLength={255}
              />
            </SysFieldPermissionFormItem>
          </Col>
        </Row>
      </Form>
    </>
  );
}
