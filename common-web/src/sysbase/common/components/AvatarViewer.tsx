import { Avatar, Image, type AvatarProps } from "antd";
import { useState } from "react";
import { FileUtil } from "../utils/FileUtil";

interface AvatarViewerProps extends AvatarProps {
  src?: string;
}

export function AvatarViewer(props: AvatarViewerProps) {
  const { src, ...restProps } = props;
  const [open, setOpen] = useState(false);
  const [scaleStep] = useState(0.5);
  return (
    <>
      <Image
        width={200}
        style={{ display: "none", position: "absolute" }}
        alt="basic image"
        preview={{
          open,
          scaleStep,
          src: src ? FileUtil.GetFileUrl(src) : undefined,
          onOpenChange: (value) => {
            setOpen(value);
          },
        }}
      />
      <Avatar
        style={{ cursor: "pointer" }}
        {...restProps}
        src={src ? FileUtil.GetFileUrl(src) : undefined}
        onClick={() => {
          setOpen(true);
        }}
      />
    </>
  );
}
