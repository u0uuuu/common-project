import type { ComponentProps } from "@ant-design/x-markdown";
import React from "react";

export const Video = React.memo((props: ComponentProps) => {
  // console.log("props", props);
  return (
    <>
      <div>{props.children}</div>
      <video width="100%" height="100%" controls {...props} />
    </>
  );
});
