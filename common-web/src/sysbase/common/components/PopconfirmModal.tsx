import { Popconfirm, type GetProps } from "antd";
import { useState } from "react";

interface PopconfirmModalProps {
  title?: GetProps<typeof Popconfirm>["title"];
  description?: GetProps<typeof Popconfirm>["description"];
  okText?: GetProps<typeof Popconfirm>["okText"];
  cancelText?: GetProps<typeof Popconfirm>["cancelText"];
  isHidden?: () => boolean;
  children?: React.ReactNode;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export function PopconfirmModal(props: PopconfirmModalProps) {
  const {
    title,
    description,
    okText,
    cancelText,
    isHidden = () => false,
    children,
    onConfirm,
    onCancel,
  } = props;

  const [open, setOpen] = useState(false);

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      //如果弹出框关闭，则直接关闭弹出框
      setOpen(newOpen);
      return;
    }

    if (isHidden()) {
      onConfirm?.();
    } else {
      setOpen(newOpen);
    }
  };

  return (
    <Popconfirm
      title={title}
      description={description}
      open={open}
      onOpenChange={handleOpenChange}
      onConfirm={() => {
        onConfirm?.();
      }}
      onCancel={() => {
        onCancel?.();
      }}
      okText={okText}
      cancelText={cancelText}
    >
      {children}
    </Popconfirm>
  );
}
