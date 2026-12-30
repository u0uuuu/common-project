import { getRequestPath } from "@/sysbase/modules/config/stores/useServerConfigStore";

export class FileUtil {
  public static GetFileUrl(filePath: string) {
    return getRequestPath("/api/v1/file/download/01/" + filePath);
  }

  /**
   * 格式化文件大小
   * @param bytes 文件大小，单位：字节
   */
  public static formatFileSize(bytes: number): string {
    if (!Number.isFinite(bytes) || bytes < 0) {
      return "-";
    }

    const units = ["B", "KB", "MB", "GB"];
    let size = bytes;
    let index = 0;

    while (size >= 1024 && index < units.length - 1) {
      size /= 1024;
      index++;
    }

    return `${Number(size.toFixed(2))} ${units[index]}`;
  }
}
