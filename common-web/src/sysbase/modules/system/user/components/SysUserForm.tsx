import { sysUserOption as moduleOption } from "../options/SysUserOption";
import { SysDictTitleSelect } from "@/sysbase/modules/system/dict/title/components/SysDictTitleSelect";
import { Button, Col, Form, Input, Row, type FormInstance } from "antd";
import { SysDictTitleEnum } from "../../dict/title/types/SysDictTitleEnum";
import { SysPostSelect } from "../../post/components/SysPostSelect";
import { SysUserRoleTreeSelect } from "../../../permission/role/components/SysUserRoleTreeSelect";
import { MinusCircleOutlined, PlusOutlined } from "@ant-design/icons";
import { SysDeptTreeSelect } from "../../dept/components/SysDeptTreeSelect";
import { SingleFileUpload } from "@/sysbase/common/components/form/SingleFileUpload";
import { StringDatePicker } from "@/sysbase/common/components/form/StringDatePicker";
import { SysFieldPermissionFormItem } from "@/sysbase/modules/permission/field/components/SysFieldPermissionFormItem";
import { SysFieldPermissionFormList } from "@/sysbase/modules/permission/field/components/SysFieldPermissionFormList";
import { getRequestPath } from "@/sysbase/modules/config/stores/useServerConfigStore";
import { SaasTenantSelect } from "@/sysbase/modules/saas/tenant/components/SaasTenantSelect";

interface SysUserFormProps {
  formInstance: FormInstance;
  handleSubmit: (values: object) => void;
}

export function SysUserForm(props: SysUserFormProps) {
  const { formInstance, handleSubmit } = props;

  return (
    <>
      <Form
        form={formInstance}
        layout="vertical"
        name="sysUserEdit"
        colon={true}
        onFinish={(values) => {
          console.log(values);
          handleSubmit({ ...values });
        }}
        labelAlign={"left"}
      >
        <Row gutter={16}>
          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="tenantId"
              label="Saas租户"
              rules={[{ required: false, message: "请选择Saas租户" }]}
            >
              <SaasTenantSelect placeholder="请选择Saas租户" allowClear />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="username"
              label="用户名"
              rules={[{ required: true, message: "请输入用户名" }]}
            >
              <Input placeholder="请输入用户名" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="type"
              label="用户类型"
              rules={[{ required: true, message: "请选择用户类型" }]}
            >
              <SysDictTitleSelect
                dictCode={SysDictTitleEnum.UserType}
                placeholder="请选择用户类型"
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="password"
              label="密码"
              rules={[{ required: true, message: "请输入密码" }]}
            >
              <Input.Password
                placeholder="请输入密码"
                showCount
                maxLength={20}
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="nickname"
              label="昵称"
              rules={[{ required: true, message: "请输入昵称" }]}
            >
              <Input placeholder="请输入昵称" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="avatar"
              label="用户头像"
              rules={[{ required: false, message: "请上传用户头像" }]}
            >
              <SingleFileUpload
                action={getRequestPath("/api/v1/file/upload")}
                listType="picture-card"
              >
                上传头像
              </SingleFileUpload>
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="sex"
              label="性别"
              rules={[{ required: true, message: "请选择性别" }]}
            >
              <SysDictTitleSelect
                dictCode={SysDictTitleEnum.Sex}
                valueType="number"
                placeholder="请选择性别"
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="mail"
              label="邮箱"
              rules={[
                { required: false, message: "请输入邮箱" },
                { type: "email", message: "请输入正确的邮箱地址" },
              ]}
            >
              <Input placeholder="请输入邮箱" showCount maxLength={50} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="mobile"
              label="手机号"
              rules={[{ required: false, message: "请输入手机号" }]}
            >
              <Input placeholder="请输入手机号" showCount maxLength={20} />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="birthday"
              label="出生日期"
              rules={[{ required: false, message: "请选择出生日期" }]}
            >
              <StringDatePicker
                style={{ width: "100%" }}
                placeholder="请选择出生日期"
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

          <Col span={24}>
            <SysFieldPermissionFormItem
              module={moduleOption.module}
              name="roles"
              label="用户角色"
              rules={[{ required: false, message: "请选择用户角色" }]}
            >
              <SysUserRoleTreeSelect
                placeholder="请选择用户角色"
                treeCheckable
                allowClear
              />
            </SysFieldPermissionFormItem>
          </Col>

          <Col span={24}>
            <SysFieldPermissionFormList
              module={moduleOption.module}
              name="deptPosts"
              label="部门岗位"
            >
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Row gutter={12} key={key}>
                      <Col span={11}>
                        <SysFieldPermissionFormItem
                          {...restField}
                          name={[name, "deptId"]}
                          rules={[{ required: true, message: "请选择部门" }]}
                        >
                          <SysDeptTreeSelect placeholder="选择部门" />
                        </SysFieldPermissionFormItem>
                      </Col>

                      <Col span={11}>
                        <SysFieldPermissionFormItem
                          {...restField}
                          name={[name, "postId"]}
                          rules={[{ required: true, message: "请选择岗位" }]}
                        >
                          <SysPostSelect placeholder="选择岗位" />
                        </SysFieldPermissionFormItem>
                      </Col>

                      <Col span={2}>
                        <Button
                          type="default"
                          onClick={() => remove(name)}
                          icon={<MinusCircleOutlined />}
                        ></Button>
                      </Col>
                    </Row>
                  ))}
                  <SysFieldPermissionFormItem>
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                    >
                      添加部门岗位
                    </Button>
                  </SysFieldPermissionFormItem>
                </>
              )}
            </SysFieldPermissionFormList>
          </Col>
        </Row>
      </Form>
    </>
  );
}
