import { Form, Input, Modal, type InputRef } from "antd";
import { useEffect, useRef } from "react";
import type { SysFileVO } from "../types/SysFileVO";

export type FilenameInputOperateType =
  "createFile" | "createFolder" | "renameFile" | "renameFolder";

export interface FilenameInputModalProps {
  open?: boolean;
  operateType?: FilenameInputOperateType;
  record?: SysFileVO;
  onCancel?: () => void;
  onOk?: (
    operateType: FilenameInputOperateType,
    newFilename: string,
    record?: SysFileVO,
  ) => void;
}

export function FilenameInputModal(props: FilenameInputModalProps) {
  const { open, operateType = "createFolder", record, onCancel, onOk } = props;
  const [form] = Form.useForm<{ filename: string }>();
  const inputRef = useRef<InputRef>(null);
  const isFolder =
    operateType === "createFolder" || operateType === "renameFolder";
  const nameLabel = isFolder ? "文件夹名称" : "文件名称";
  const title = `${operateType.startsWith("create") ? "新建" : "重命名"}${isFolder ? "文件夹" : "文件"}`;

  useEffect(() => {
    if (open) {
      form.resetFields();
      form.setFieldsValue({ filename: record?.name ?? "" });
    }
  }, [open, operateType, record, form]);

  return (
    <Modal
      title={title}
      open={open}
      forceRender={true}
      centered={true}
      onCancel={onCancel}
      onOk={() => form.submit()}
      afterOpenChange={(visible) => {
        if (!visible) return;

        const input = inputRef.current?.input;
        if (!input) return;

        input.focus({ preventScroll: true });
        const extensionIndex = input.value.lastIndexOf(".");
        const selectionEnd =
          !isFolder && extensionIndex > 0 ? extensionIndex : input.value.length;
        input.setSelectionRange(0, selectionEnd);
      }}
      okText="确定"
      cancelText="取消"
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={(values: { filename: string }) =>
          onOk?.(operateType, values.filename, record ?? undefined)
        }
        style={{ marginTop: 20 }}
      >
        <Form.Item
          name="filename"
          label={nameLabel}
          validateFirst
          rules={[
            { required: true, whitespace: true, message: `请输入${nameLabel}` },
            { max: 255, message: "名称不能超过 255 个字符" },
            {
              pattern: /^[^\\/:*?"<>|]+$/,
              message: '名称不能包含以下字符：\\ / : * ? " < > |',
            },
            {
              validator: (_: unknown, value: string = "") => {
                if (Array.from(value).some((char) => char.charCodeAt(0) < 32)) {
                  return Promise.reject(new Error("名称不能包含控制字符"));
                }
                if (value !== value.trim()) {
                  return Promise.reject(new Error("名称首尾不能包含空白字符"));
                }
                if (value === "." || value === ".." || value.endsWith(".")) {
                  return Promise.reject(
                    new Error("名称不能为 .、.. 或以句点结尾"),
                  );
                }
                if (
                  /^(con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(
                    value,
                  )
                ) {
                  return Promise.reject(new Error("名称不能使用系统保留名称"));
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <Input
            ref={inputRef}
            placeholder={`请输入${nameLabel}`}
            autoComplete="off"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}
