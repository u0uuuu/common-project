import { SysFieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/SysFieldPermissionFormItem";
import { saasPlanOption as moduleOption } from "../options/SaasPlanOption";
import { SysDictTitleSelect } from "@/sysbase/modules/system/dict/title/components/SysDictTitleSelect";
import { SysDictTitleEnum } from "@/sysbase/modules/system/dict/title/types/SysDictTitleEnum";
import {
  Col,
  Form,
  Input,
  InputNumber,
  Row,
  Tabs,
  type FormInstance,
} from "antd";
import { SysModulePermissionTree } from "@/sysbase/modules/permission/module/components/SysModulePermissionTree";

interface SaasPlanFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function SaasPlanForm(props: SaasPlanFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="saasPlanEdit"
        colon={true}
        onFinish={(values) => {
          handleSubmit({ ...values });
        }}
        labelAlign={"left"}
      >
        <Tabs
          style={{
            height: "100%",
          }}
          defaultActiveKey="1"
          animated
          items={[
            {
              key: "1",
              label: "基本信息",
              children: (
                <>
                  <Row gutter={16}>
                    <Col span={24}>
                      <SysFieldPermissionFormItem
                        module={moduleOption.module}
                        name="name"
                        label="Saas套餐名称"
                        rules={[{ required: true, message: "请输入Saas套餐名称" }]}
                      >
                        <Input
                          placeholder="请输入Saas套餐名称"
                          showCount
                          maxLength={20}
                        />
                      </SysFieldPermissionFormItem>
                    </Col>

                    <Col span={24}>
                      <SysFieldPermissionFormItem
                        module={moduleOption.module}
                        name="code"
                        label="Saas套餐编码"
                        rules={[{ required: true, message: "请输入Saas套餐编码" }]}
                      >
                        <Input
                          placeholder="请输入Saas套餐编码"
                          showCount
                          maxLength={20}
                        />
                      </SysFieldPermissionFormItem>
                    </Col>

                    <Col span={24}>
                      <SysFieldPermissionFormItem
                        module={moduleOption.module}
                        name="type"
                        label="Saas套餐类型"
                        rules={[{ required: true, message: "请选择Saas套餐类型" }]}
                      >
                        <SysDictTitleSelect
                          dictCode={SysDictTitleEnum.TenantPlanType}
                          placeholder="请选择Saas套餐类型"
                          allowClear
                        />
                      </SysFieldPermissionFormItem>
                    </Col>

                    <Col span={24}>
                      <SysFieldPermissionFormItem
                        module={moduleOption.module}
                        name="userLimit"
                        label="用户数限制"
                        rules={[
                          { required: true, message: "请输入用户数限制" },
                        ]}
                      >
                        <InputNumber
                          style={{ width: "100%" }}
                          placeholder="请输入用户数限制"
                        />
                      </SysFieldPermissionFormItem>
                    </Col>

                    <Col span={24}>
                      <SysFieldPermissionFormItem
                        module={moduleOption.module}
                        name="deptLimit"
                        label="部门数限制"
                        rules={[
                          { required: true, message: "请输入部门数限制" },
                        ]}
                      >
                        <InputNumber
                          style={{ width: "100%" }}
                          placeholder="请输入部门数限制"
                        />
                      </SysFieldPermissionFormItem>
                    </Col>

                    <Col span={24}>
                      <SysFieldPermissionFormItem
                        module={moduleOption.module}
                        name="postLimit"
                        label="岗位数限制"
                        rules={[
                          { required: true, message: "请输入岗位数限制" },
                        ]}
                      >
                        <InputNumber
                          style={{ width: "100%" }}
                          placeholder="请输入岗位数限制"
                        />
                      </SysFieldPermissionFormItem>
                    </Col>

                    <Col span={24}>
                      <SysFieldPermissionFormItem
                        module={moduleOption.module}
                        name="roleLimit"
                        label="角色数限制"
                        rules={[
                          { required: true, message: "请输入角色数限制" },
                        ]}
                      >
                        <InputNumber
                          style={{ width: "100%" }}
                          placeholder="请输入角色数限制"
                        />
                      </SysFieldPermissionFormItem>
                    </Col>

                    <Col span={24}>
                      <SysFieldPermissionFormItem
                        module={moduleOption.module}
                        name="price"
                        label="Saas套餐价格"
                        rules={[{ required: true, message: "请输入Saas套餐价格" }]}
                      >
                        <InputNumber
                          style={{ width: "100%" }}
                          placeholder="请输入Saas套餐价格"
                          min={0}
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
                </>
              ),
            },
            {
              key: "2",
              label: "菜单权限",
              children: (
                <>
                  <Row gutter={16}>
                    <Col span={24}>
                      <SysFieldPermissionFormItem
                        module={moduleOption.module}
                        name="permissions"
                        // label="模块权限"
                        rules={[{ required: false, message: "请选择模块权限" }]}
                      >
                        <SysModulePermissionTree
                          showRootNode={false}
                          checkable
                          selectable={false}
                          style={{ userSelect: "none" }}
                        />
                      </SysFieldPermissionFormItem>
                    </Col>
                  </Row>
                </>
              ),
            },
          ]}
        />
      </Form>
    </>
  );
}
