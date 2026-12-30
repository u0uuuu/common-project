import {
  DrawerModal,
  type DrawerModalType,
} from "@/sysbase/common/components/DrawerModal";
import { sysRoleOption as moduleOption } from "../options/SysRoleOption";
import { Row, Col, Form, Input } from "antd";
import { useImperativeHandle, useState } from "react";
import { SysFieldPermissionFormItem } from "../../field/components/SysFieldPermissionFormItem";
import { MessageUtil } from "@/sysbase/common/utils/MessageUtil";
import { SysRoleApi } from "../api/SysRoleApi";
import { SysDictTitleSelect } from "@/sysbase/modules/system/dict/title/components/SysDictTitleSelect";
import { SysDictTitleEnum } from "@/sysbase/modules/system/dict/title/types/SysDictTitleEnum";
import { SysDeptTreeSelect } from "@/sysbase/modules/system/dept/components/SysDeptTreeSelect";

export interface SysRoleDataScopeModalRef {
  update: (roleId: string) => void;
}

export interface SysRoleDataScopeModalProps {
  ref?: React.Ref<SysRoleDataScopeModalRef>;
}

export function SysRoleDataScopeModal(props: SysRoleDataScopeModalProps) {
  const { ref } = props;
  const [formInstance] = Form.useForm();
  const [visible, setVisible] = useState(false);
  const modalType = "drawer" as DrawerModalType;
  const [modalLoading, setModalLoading] = useState(false);

  const modalCancelHandler = () => {
    setVisible(false);
  };

  const handleSubmit = async (values: object) => {
    console.log(values);
    setModalLoading(true);
    const ret = await SysRoleApi.updateDataScope(values);
    MessageUtil.showApiResult(ret);
    setModalLoading(false);
    if (ret.code == 200) {
      setVisible(false);
    }
  };

  //对外暴露方法
  useImperativeHandle(ref, () => ({
    update: async (roleId: string) => {
      // 重置表单
      formInstance.resetFields();
      // 显示窗口
      setVisible(true);
      // 显示loading
      setModalLoading(true);

      // 查询数据范围
      const ret = await SysRoleApi.queryDataScope(roleId);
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
        title="角色数据范围"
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
            name="sysRoleDataScopeEdit"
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
                  name="dataScope"
                  label="数据范围"
                  rules={[{ required: true, message: "请选择数据范围" }]}
                >
                  <SysDictTitleSelect
                    dictCode={SysDictTitleEnum.DataScope}
                    placeholder="请选择数据范围"
                  />
                </SysFieldPermissionFormItem>
              </Col>
              <Col span={24}>
                <SysFieldPermissionFormItem
                  module={moduleOption.module}
                  name="deptIds"
                  label="部门列表"
                  rules={[{ required: false, message: "请选择部门" }]}
                >
                  <SysDeptTreeSelect
                    placeholder="请选择部门"
                    allowClear
                    treeCheckStrictly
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
