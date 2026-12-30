import { sysModulePermissionOption as moduleOption } from "../options/SysModulePermissionOption";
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
import { SysModulePermissionTreeSelect } from "./SysModulePermissionTreeSelect";
import { SysFieldPermissionFormItem } from "../../field/components/SysFieldPermissionFormItem";

interface SysModulePermissionFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function SysModulePermissionForm(props: SysModulePermissionFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="sysModulePermissionEdit"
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
              name="parentId"
              label="父级模块"
              rules={[{ required: false, message: "请选择父级模块" }]}
            >
              <SysModulePermissionTreeSelect
                showRootNode
                placeholder="请选择父级模块"
                allowClear
              />
            </SysFieldPermissionFormItem>
          </Col>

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
              name="icon"
              label="图标"
              rules={[{ required: false, message: "请输入图标" }]}
            >
              <Input placeholder="请输入图标" showCount maxLength={50} />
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
                dictCode={SysDictTitleEnum.PermissionType}
                placeholder="请选择类型"
                allowClear
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="module"
              label="模块名称"
              rules={[{ required: false, message: "请输入模块名称" }]}
            >
              <Input placeholder="请输入模块名称" showCount maxLength={100} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="permission"
              label="权限"
              rules={[{ required: false, message: "请输入权限" }]}
            >
              <Input placeholder="请输入权限" showCount maxLength={100} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="route"
              label="路由地址"
              rules={[{ required: false, message: "请输入路由地址" }]}
            >
              <Input placeholder="请输入路由地址" showCount maxLength={100} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="routeParam"
              label="路由参数"
              rules={[{ required: false, message: "请输入路由参数" }]}
            >
              <Input placeholder="请输入路由参数" showCount maxLength={100} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="link"
              label="链接地址"
              rules={[{ required: false, message: "请输入链接地址" }]}
            >
              <Input placeholder="请输入链接地址" showCount maxLength={200} />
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
              name="cache"
              label="是否缓存"
              valuePropName="checked"
            >
              <Select
                placeholder="请选择是否缓存"
                options={[
                  { value: 1, label: "是" },
                  { value: 0, label: "否" },
                ]}
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="visible"
              label="是否显示"
              valuePropName="checked"
            >
              <Select
                placeholder="请选择是否显示"
                options={[
                  { value: 1, label: "是" },
                  { value: 0, label: "否" },
                ]}
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="enterAnimate"
              label="进场动画"
              rules={[{ required: false, message: "请输入进场动画" }]}
            >
              <SysDictTitleSelect
                dictCode={SysDictTitleEnum.EnterAnimation}
                placeholder="请选择进场动画"
                allowClear
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="leaveAnimate"
              label="离场动画"
              rules={[{ required: false, message: "请输入离场动画" }]}
            >
              <SysDictTitleSelect
                dictCode={SysDictTitleEnum.ExitAnimation}
                placeholder="请选择离场动画"
                allowClear
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="showAnimate"
              label="是否显示动画"
              valuePropName="checked"
            >
              <Select
                placeholder="请选择是否显示动画"
                options={[
                  { value: 1, label: "是" },
                  { value: 0, label: "否" },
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
                allowClear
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
