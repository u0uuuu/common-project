import { Modal } from "antd";
import FileViewer from "@file-viewer/react-full";

export interface FilePreviewProps {
  open?: boolean;
  ext?: string;
  title?: string;
  filePath?: string;
  onClose?: () => void;
}

export function FilePreview(props: FilePreviewProps) {
  const { open, ext, title, onClose } = props;
  let url = "";
  if (ext == "dxf") {
    url = "http://www.g00d-x.com:8881/api/v1/file/download/01/cad.dxf";
  } else if (ext == "pdf") {
    url = "http://127.0.0.1:8081/api/v1/file/download/01/28181.pdf";
  } else if (ext == "zip") {
    url = "http://127.0.0.1:8081/api/v1/file/download/01/tool.zip";
  } else if (ext == "doc") {
    url = "http://127.0.0.1:8081/api/v1/file/download/1.doc";
  } else if (ext == "docx") {
    url = "http://127.0.0.1:8081/api/v1/file/download/01/1.docx";
  } else if (ext == "xlsx") {
    url = "http://127.0.0.1:8081/api/v1/file/download/01/1.xlsx";
  } else if (ext == "mp4") {
    url = "http://127.0.0.1:8081/api/v1/file/download/01/1.mp4";
  } else if (ext == "pptx") {
    url = "http://127.0.0.1:8081/api/v1/file/download/01/1.pptx";
  } else if (ext == "md") {
    url = "http://127.0.0.1:8081/api/v1/file/download/01/1.md";
  }
  return (
    <Modal
      open={open}
      centered={true}
      title={title}
      onCancel={onClose}
      footer={null}
      width={"60vw"}
    >
      <div style={{ height: "80vh" }}>
        <FileViewer
          url={url}
          options={{
            theme: "light",
            // toolbar: false,
            // toolbar: { position: "bottom-right" },
          }}
        />
      </div>
    </Modal>
  );
}
