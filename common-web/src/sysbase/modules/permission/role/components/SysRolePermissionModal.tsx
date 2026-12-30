import {
  DrawerModal,
  type DrawerModalType,
} from "@/sysbase/common/components/DrawerModal";
import { sysRoleOption as moduleOption } from "../options/SysRoleOption";
import { Row, Col, Form, Input } from "antd";
import { useImperativeHandle, useState } from "react";
import { SysFieldPermissionFormItem } from "../../field/components/SysFieldPermissionFormItem";
import { SysModulePermissionTree } from "../../module/components/SysModulePermissionTree";
import { MessageUtil } from "@/sysbase/common/utils/MessageUtil";
import { SysRoleApi } from "../api/SysRoleApi";

export interface SysRolePermissionModalRef {
  assign: (roleId: string) => void;
}

export interface SysRolePermissionModalProps {
  ref?: React.Ref<SysRolePermissionModalRef>;
}

export function SysRolePermissionModal(props: SysRolePermissionModalProps) {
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
    const ret = await SysRoleApi.assignPermission(values);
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
      const ret = await SysRoleApi.queryPermission(roleId);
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
            name="sysRolePermissionEdit"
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
                <SysFieldPermissionFormItem
                  module={moduleOption.module}
                  name="permissionIds"
                  // label="模块权限"
                  rules={[{ required: false, message: "请选择权限" }]}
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
          </Form>
        </div>
      </DrawerModal>
    </>
  );
}
