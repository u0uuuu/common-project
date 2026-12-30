import { Icon } from "@/sysbase/common/components/Icon";
import { ExeFileIcon } from "./icon/ExeFileIcon";
import { MacosFileIcon } from "./icon/MacosFileIcon";
import { SvgFileIcon } from "./icon/SvgFileIcon";
import { ZipFileIcon } from "./icon/ZipFileIcon";
import type { SysFileVO } from "../types/SysFileVO";

export interface FileIconProps {
  vo: SysFileVO;
  size?: number;
}

export function FileIcon(props: FileIconProps) {
  const { vo, size = 30 } = props;
  if (vo.type == "FOLDER") {
    return <Icon icon="flat-color-icons:folder" size={size} />;
  } else {
    const ext = vo.extension.toLowerCase();
    if (ext == "pdf") {
      // PDF 文档。
      return <Icon icon="material-icon-theme:pdf" size={size} />;
    } else if (["doc", "docx", "odt", "rtf", "wps", "pages"].includes(ext)) {
      // 文字处理文档，共用文档图标。
      return <Icon icon="vscode-icons:file-type-word" size={size} />;
    } else if (
      ["xls", "xlsx", "csv", "ods", "et", "numbers", "tsv"].includes(ext)
    ) {
      // 电子表格及分隔数据文件，共用表格图标。
      return <Icon icon="vscode-icons:file-type-excel" size={size} />;
    } else if (["ppt", "pptx", "odp", "dps", "key"].includes(ext)) {
      // 演示文稿，共用幻灯片图标。
      return <Icon icon="vscode-icons:file-type-powerpoint" size={size} />;
    } else if (
      [
        "jpg",
        "jpeg",
        "png",
        "gif",
        "bmp",
        "webp",
        "ico",
        "tif",
        "tiff",
        "heic",
        "heif",
        "avif",
        "raw",
      ].includes(ext)
    ) {
      // 位图及相机原始图片，共用图片图标。
      return <Icon icon="fluent-color:image-28" size={size} />;
    } else if (ext == "svg") {
      // SVG 矢量图片。
      return (
        <SvgFileIcon width={size} height={size} style={{ color: "#4d34cf" }} />
      );
    } else if (
      [
        "mp3",
        "wav",
        "aac",
        "flac",
        "ogg",
        "m4a",
        "wma",
        "aiff",
        "opus",
      ].includes(ext)
    ) {
      // 音频文件，共用耳机图标。
      return <Icon icon="fluent-color:headphones-28" size={size} />;
    } else if (
      [
        "mp4",
        "avi",
        "mov",
        "mkv",
        "webm",
        "flv",
        "wmv",
        "m4v",
        "mpeg",
        "mpg",
      ].includes(ext)
    ) {
      // 视频文件，共用视频图标。
      return <Icon icon="fluent-color:video-28" size={size} />;
    } else if (
      ["txt", "log", "tex", "rst", "srt", "ass", "ssa", "vtt", "sub"].includes(
        ext,
      )
    ) {
      // 纯文本、日志、文本标记文档及字幕，共用文本图标。
      return <Icon icon="fluent-color:document-text-28" size={size} />;
    } else if (
      ["zip", "rar", "7z", "tar", "gz", "tgz", "bz2", "xz", "zst"].includes(ext)
    ) {
      // 归档及压缩文件，共用压缩包图标。
      return <ZipFileIcon width={size} height={size} />;
    } else if (ext == "md") {
      // Markdown 文档。
      return (
        <Icon icon="bxs:file-md" size={size} style={{ color: "#4d34cf" }} />
      );
    } else if (
      [
        "java",
        "js",
        "ts",
        "tsx",
        "h",
        "cpp",
        "c",
        "html",
        "htm",
        "css",
        "scss",
        "sass",
        "less",
        "jsx",
        "vue",
        "svelte",
        "py",
        "go",
        "rs",
        "cs",
        "php",
        "rb",
        "swift",
        "kt",
        "kts",
        "hpp",
        "sh",
        "bash",
        "bat",
        "cmd",
        "ps1",
        "sql",
      ].includes(ext)
    ) {
      // 程序源码、网页、样式、前端组件及脚本，共用代码图标。
      return <Icon icon="vscode-icons:file-type-vscode" size={size} />;
    } else if (
      [
        "xml",
        "yaml",
        "yml",
        "toml",
        "ini",
        "conf",
        "cfg",
        "properties",
        "env",
        "json",
      ].includes(ext)
    ) {
      // 标记语言及配置文件，预留配置图标。
      return <Icon icon="vscode-icons:file-type-vscode" size={size} />;
    } else if (["db", "sqlite", "sqlite3", "mdb", "accdb"].includes(ext)) {
      // SQL 脚本及数据库文件，预留数据库图标。
      return <Icon icon="fluent-color:database-32" size={size} />;
    } else if (["psd"].includes(ext)) {
      // 设计源文件，预留设计图标。
      return <Icon icon="devicon:photoshop" size={size} />;
    } else if (["xd"].includes(ext)) {
      return <Icon icon="devicon:xd" size={size} />;
    } else if (["fig"].includes(ext)) {
      return <Icon icon="devicon:figma" size={size} />;
    } else if (["ai", "eps"].includes(ext)) {
      return <Icon icon="devicon:illustrator" size={size} />;
    } else if (["sketch"].includes(ext)) {
      return <Icon icon="devicon:sketch" size={size} />;
    } else if (["epub", "mobi", "azw", "azw3"].includes(ext)) {
      // 电子书文件，预留电子书图标。
      return <Icon icon="fluent-emoji-flat:blue-book" size={size} />;
    } else if (["ttf", "otf", "woff", "woff2", "eot"].includes(ext)) {
      // 字体文件，预留字体图标。
      return <Icon icon="fluent-color:question-circle-28" size={size} />;
    } else if (["ipa"].includes(ext)) {
      // 应用程序及安装包，预留应用图标。
      return <Icon icon="logos:apple-app-store" size={size} />;
    } else if (["dmg", "pkg"].includes(ext)) {
      return <MacosFileIcon width={size} height={size} />;
    } else if (ext == "exe") {
      // Windows 应用程序，预留应用图标。
      return <ExeFileIcon width={size} height={size} />;
    } else if (["msi", "msix"].includes(ext)) {
      return <Icon icon="emojione-v1:laptop-computer" size={size} />;
    } else if (["deb", "rpm", "appimage"].includes(ext)) {
      return <Icon icon="devicon:linux" size={size} />;
    } else if (["aab", "apk"].includes(ext)) {
      // Android 应用包，预留应用图标。
      return <Icon icon="logos:google-play-icon" size={size} />;
    } else if (["iso", "img", "vhd", "vhdx", "vmdk", "qcow2"].includes(ext)) {
      // 光盘镜像及虚拟磁盘，预留磁盘图标。
      return <Icon icon="emojione:dvd" size={size} />;
    } else if (
      ["dwg", "dxf", "dwt", "dwf", "dws", "dgn", "max"].includes(ext)
    ) {
      // CAD 图纸及工程模型，预留 CAD 图标。
      return <Icon icon="skill-icons:autocad-light" size={size} />;
    } else if (
      [
        "stl",
        "obj",
        "fbx",
        "gltf",
        "glb",
        "blend",
        "step",
        "stp",
        "iges",
        "igs",
        "3mf",
      ].includes(ext)
    ) {
      // 三维模型及 Blender 工程，预留三维模型图标。
      return <Icon icon="logos:cube-icon" size={size} />;
    } else if (["pem", "crt", "cer", "p12", "pfx", "jks"].includes(ext)) {
      // 证书及密钥库，预留证书图标。
      return <Icon icon="fluent-color:certificate-32" size={size} />;
    } else {
      return <Icon icon="fluent-color:question-circle-28" size={size} />;
    }
  }
}
