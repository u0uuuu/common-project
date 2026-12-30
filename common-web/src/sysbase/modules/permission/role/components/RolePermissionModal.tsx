import {
  DrawerModal,
  type DrawerModalType,
} from "@/sysbase/common/components/DrawerModal";
import { roleOption as moduleOption } from "../options/RoleOption";
import { Row, Col, Form, Input } from "antd";
import { useImperativeHandle, useState } from "react";
import { FieldPermissionFormItem } from "../../field/components/FieldPermissionFormItem";
import { FunctionPermissionTree } from "../../function/components/FunctionPermissionTree";
import { MessageUtil } from "@/sysbase/common/utils/MessageUtil";
import { RoleApi } from "../api/RoleApi";

export interface RolePermissionModalRef {
  assign: (roleId: string) => void;
}

export interface RolePermissionModalProps {
  ref?: React.Ref<RolePermissionModalRef>;
}

export function RolePermissionModal(props: RolePermissionModalProps) {
  const { ref } = props;
  const [formInstance] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const modalType = "drawer" as DrawerModalType;
  const [modalLoading, setModalLoading] = useState(false);

  const modalCancelHandler = () => {
    setVisible(false);
  };

  const handleSubmit = async (values: object) => {
    setModalLoading(true);
    const ret = await RoleApi.assignPermission(values);
    MessageUtil.showApiResult(ret);
    setModalLoading(false);
    if (ret.code == 200) {
      setVisible(false);
    }
  };

  //对外暴露方法
  useImperativeHandle(ref, () => ({
    assign: async (roleId: string) => {
      // 重置表单
      formInstance.resetFields();
      // 显示窗口
      setVisible(true);
      // 显示loading
      setModalLoading(true);

      // 查询权限
      const ret = await RoleApi.queryPermission(roleId);
      if (ret.code == 200) {
        // 设置表单值
        formInstance.setFieldsValue(ret.data);
      } else {
        // 显示错误信息
        MessageUtil.showApiResult(ret);
      }
      // 隐藏loading
      setModalLoading(false);
    },
  }));

  return (
    <>
      <DrawerModal
        open={visible}
        title="角色权限"
        width={600}
        loading={modalLoading}
        loadingText=""
        onOk={() => formInstance.submit()}
        onCancel={modalCancelHandler}
        drawerStyles={{
          wrapper: {
            borderTopLeftRadius: 16,
            borderBottomLeftRadius: 16,
            overflow: "hidden",
          },
        }}
      >
        <div style={{ paddingTop: modalType == "drawer" ? 0 : "30px" }}>
          <Form
            form={formInstance}
            layout="vertical"
            name="rolePermissionEdit"
            colon={true}
            onFinish={handleSubmit}
            labelAlign={"left"}
          >
            <Row gutter={16}>
              <Col span={24}>
                <Form.Item name="roleId" hidden>
                  <Input />
                </Form.Item>
              </Col>
              <Col span={24}>
                <FieldPermissionFormItem
                  module={moduleOption.module}
                  name="permissionIds"
                  // label="功能权限"
                  rules={[{ required: false, message: "请选择权限" }]}
                >
                  <FunctionPermissionTree
                    showRootNode={false}
                    checkable
                    selectable={false}
                    style={{ userSelect: "none" }}
                  />
                </FieldPermissionFormItem>
              </Col>
            </Row>
          </Form>
        </div>
      </DrawerModal>
    </>
  );
}
