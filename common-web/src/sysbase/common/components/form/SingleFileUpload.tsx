import { Upload, type UploadFile, type UploadProps } from "antd";
import { useEffect, useState } from "react";
import { FileUtil } from "../../utils/FileUtil";

export interface SingleFileUploadProps extends Omit<
  UploadProps,
  "value" | "fileList" | "onChange"
> {
  value?: string;
  onChange?: (value?: string) => void;
}

export function SingleFileUpload({
  value,
  onChange,
  ...restProps
}: SingleFileUploadProps) {
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  /**
   * Form value -> Upload fileList
   *
   * 处理：
   * - initialValues
   * - Form.setFieldsValue
   * - Form.resetFields
   * - 外部 value 变化
   */
  useEffect(() => {
    if (!value) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFileList([]);
      return;
    }

    setFileList([
      {
        uid: `single-file-${value}`,
        name: value.split("/").pop() || value,
        url: FileUtil.GetFileUrl(value),
        status: "done",
      },
    ]);
  }, [value]);

  const handleChange: UploadProps["onChange"] = (info) => {
    const { file, fileList: nextFileList } = info;

    /**
     * 删除
     */
    if (file.status === "removed") {
      setFileList([]);
      onChange?.(undefined);
      return;
    }

    /**
     * 上传中
     */
    if (file.status === "uploading") {
      setFileList(nextFileList);
      return;
    }

    /**
     * 上传成功
     */
    if (file.status === "done") {
      const url = file.response?.data?.path;

      if (url) {
        onChange?.(url);

        setFileList([
          {
            ...file,
            url,
            status: "done",
          },
        ]);
      }

      return;
    }

    /**
     * 上传失败
     */
    if (file.status === "error") {
      setFileList(nextFileList);
    }
  };

  return (
    <Upload
      {...restProps}
      fileList={fileList}
      maxCount={1}
      multiple={false}
      onChange={handleChange}
    />
  );
}
