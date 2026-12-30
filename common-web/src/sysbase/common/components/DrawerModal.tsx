import {
  Button,
  Drawer,
  Modal,
  Spin,
  type DrawerProps,
  type ModalProps,
} from "antd";
import type { ReactNode } from "react";

export type DrawerModalType = "drawer" | "modal";

export interface DrawerModalProps {
  /**
   * 抽屉类型
   */
  type?: DrawerModalType;

  open?: boolean;
  onCancel?: () => void;
  onOk?: () => void;
  title?: ReactNode;
  footer?: ReactNode;

  width?: string | number;

  loading?: boolean;
  loadingText?: string;

  drawerContainer?: DrawerProps["getContainer"];

  afterOpenChange?: (open: boolean) => void;

  forceRender?: boolean;

  drawerStyles?: DrawerProps["styles"];
  modalStyles?: ModalProps["styles"];

  modalCentered?: boolean;
  drawerMask?: DrawerProps["mask"];

  children?: React.ReactNode;
}

export function DrawerModal(props: DrawerModalProps) {
  const {
    type = "drawer",
    open = false,
    onCancel,
    onOk,
    title,
    footer,
    width,
    loading = false,
    loadingText = "加载中...",
    drawerContainer,
    drawerStyles,
    modalStyles,
    modalCentered = true,
    drawerMask = { blur: false },
    afterOpenChange,
    forceRender = false,
    children,
  } = props;
  return (
    <>
      {type == "drawer" && (
        <Drawer
          title={title}
          open={open}
          getContainer={drawerContainer}
          forceRender={forceRender}
          styles={drawerStyles}
          onClose={onCancel}
          afterOpenChange={afterOpenChange}
          size={width}
          mask={drawerMask}
          footer={
            footer ?? (
              <div style={{ textAlign: "right" }}>
                <Button onClick={onCancel} style={{ marginRight: 8 }}>
                  取消
                </Button>
                <Button type="primary" loading={loading} onClick={onOk}>
                  确定
                </Button>
              </div>
            )
          }
        >
          <Spin spinning={loading} description={loadingText}>
            {children}
          </Spin>
        </Drawer>
      )}

      {type == "modal" && (
        <>
          <Modal
            title={title}
            open={open}
            forceRender={forceRender}
            styles={modalStyles}
            onCancel={onCancel}
            onOk={onOk}
            afterOpenChange={afterOpenChange}
            mask={{ blur: false }}
            centered={modalCentered}
            width={width}
            footer={footer}
          >
            <Spin spinning={loading} description={loadingText}>
              {children}
            </Spin>
          </Modal>
        </>
      )}
    </>
  );
}
