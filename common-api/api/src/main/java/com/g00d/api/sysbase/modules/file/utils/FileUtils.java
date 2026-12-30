package com.g00d.api.sysbase.modules.file.utils;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.io.UncheckedIOException;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.util.Locale;
import java.util.UUID;
import java.util.regex.Pattern;
import org.springframework.web.multipart.MultipartFile;

public class FileUtils {

  private static final Pattern EXTENSION_PATTERN = Pattern.compile("[a-z0-9]+(?:\\.[a-z0-9]+)*");

  /**
   * 生成一个Hash文件路径，不创建目录和文件。
   *
   * @param fileExtension 扩展名，例如 jpg、.pdf、tar.gz；
   *                      null 或空字符串表示没有扩展名
   * @return 例如 91/13/9113ce85-691a-4f5c-a8e0-2182da5232a0.json
   */
  public static String generateHashFilePath(String fileExtension) {
    // 扩展名
    String ext = (fileExtension == null) ? "" : fileExtension.trim().toLowerCase(Locale.ROOT);

    // 兼容 ".jpg" 这种输入。
    if (ext.startsWith(".")) {
      ext = ext.substring(1);
    }

    // 限制扩展名，阻止路径分隔符、路径穿越等非法输入。
    if (!ext.isEmpty() && (ext.length() > 32 || !EXTENSION_PATTERN.matcher(ext).matches())) {
      throw new IllegalArgumentException("文件扩展名不合法");
    }

    // UUID作为文件名，避免重复
    String uuidFilename = UUID.randomUUID().toString();

    // UUID 前四位具有随机性，分别作为两级目录。
    String firstDirectory = uuidFilename.substring(0, 2);
    String secondDirectory = uuidFilename.substring(2, 4);

    return firstDirectory + "/" + secondDirectory + "/" + uuidFilename + (ext.isEmpty() ? "" : "." + ext);
  }

  /**
   * 获取上传文件的扩展名，不读取文件内容。
   * 先校验上传文件并取得原始文件名，去掉可能携带的Windows或Unix目录部分；
   * 再提取最后一个点后的内容，转为小写并按Hash路径的扩展名规则校验。
   * 原始文件名为空、没有点、只有末尾的点或只有隐藏文件名前缀（如.env）时返回空字符串。
   * 多段扩展名只取最后一段，例如archive.tar.gz返回gz。
   *
   * @param file 上传文件，不能为空
   * @return 不带点的小写扩展名；没有扩展名时返回空字符串
   * @throws IllegalArgumentException 上传文件为空或扩展名不合法
   */
  public static String getUploadFileExtension(MultipartFile file) {
    // 1. 校验上传文件，避免访问空对象。
    if (file == null) {
      throw new IllegalArgumentException("上传文件不能为空");
    }

    // 2. 获取客户端提供的原始文件名，未提供文件名时按没有扩展名处理。
    String originalFilename = file.getOriginalFilename();
    if (originalFilename == null || originalFilename.isBlank()) {
      return "";
    }

    // 3. 同时识别两种路径分隔符，只保留最后一段文件名，避免把目录中的点当作扩展名。
    int separatorIndex = Math.max(originalFilename.lastIndexOf('/'), originalFilename.lastIndexOf('\\'));
    String filename = originalFilename.substring(separatorIndex + 1).trim();

    // 4. 查找最后一个点，无点、点在开头或点在结尾时按没有扩展名处理。
    int dotIndex = filename.lastIndexOf('.');
    if (dotIndex <= 0 || dotIndex == filename.length() - 1) {
      return "";
    }

    // 5. 提取最后一段扩展名，使用固定区域规则转换为小写，避免受系统语言影响。
    String extension = filename.substring(dotIndex + 1).toLowerCase(Locale.ROOT);

    // 6. 沿用Hash路径的长度和字符限制，确保结果可以用于生成存储路径。
    if (extension.length() > 32 || !EXTENSION_PATTERN.matcher(extension).matches()) {
      throw new IllegalArgumentException("文件扩展名不合法");
    }

    // 7. 返回不带点的小写扩展名，供生成Hash路径或保存文件元数据使用。
    return extension;
  }

  /**
   * 将上传文件保存到指定绝对目录下的两级Hash子目录中，并返回保存后的文件绝对路径。
   * 从上传文件的原始文件名提取扩展名，以UUID生成存储文件名，自动创建所需目录。
   * 使用CREATE_NEW原子创建文件，路径冲突时重新生成，支持多线程及多进程并发调用，避免覆盖已有文件。
   * 通过流写入文件内容，仅在写入及关闭流均成功后返回；失败时尝试删除本次创建的未完成文件，并抛出异常。
   * 
   * @param parentPath 文件存放的绝对父目录，不能为空或空白字符串
   * @param file       要写入的上传文件，不能为空，扩展名从其原始文件名提取
   * @return 创建成功的文件绝对路径
   * @throws IllegalArgumentException 父目录或上传文件参数不合法
   * @throws UncheckedIOException     创建目录、创建文件或写入内容失败
   */
  public static String createUploadFile(String parentPath, MultipartFile file) {
    // 1. 校验父目录和上传文件，避免缺少必要参数时执行文件操作。
    if (parentPath == null || parentPath.isBlank() || file == null) {
      throw new IllegalArgumentException("父目录和上传文件不能为空");
    }

    // 2. 转换并校验绝对父目录，确保返回的文件路径也是绝对路径。
    Path parent = Path.of(parentPath);
    if (!parent.isAbsolute()) {
      throw new IllegalArgumentException("父目录必须是绝对路径");
    }

    // 3. 复用上传文件扩展名方法，在创建目录和文件之前完成扩展名提取与校验。
    String fileExtension = getUploadFileExtension(file);

    // 4. 统一处理文件系统的IO异常，保留原始异常供调用方定位失败原因。
    try {
      // 5. 循环生成候选路径，仅在文件重名时重试。
      while (true) {
        // 6. 使用从上传文件提取的扩展名生成Hash相对路径，并拼接父目录。
        Path filePath = parent.resolve(generateHashFilePath(fileExtension));

        // 7. 创建Hash路径的父目录，目录已存在时可安全重复调用。
        Files.createDirectories(filePath.getParent());

        // 8. 使用CREATE_NEW原子创建并打开文件，确保不会覆盖其他线程或进程的文件。
        OutputStream output;
        try {
          output = Files.newOutputStream(filePath, StandardOpenOption.CREATE_NEW, StandardOpenOption.WRITE);
        } catch (FileAlreadyExistsException e) {
          // 9. 候选路径已被占用，重新生成路径后再尝试创建。
          continue;
        }

        // 10. 通过流复制上传内容，并自动关闭输入输出流，避免将整个文件载入内存。
        try (OutputStream target = output; InputStream input = file.getInputStream()) {
          input.transferTo(target);
        } catch (IOException | RuntimeException e) {
          // 11. 读取、写入或关闭流失败时，尝试删除本次创建的未完成文件。
          try {
            Files.deleteIfExists(filePath);
          } catch (IOException | RuntimeException cleanupException) {
            // 12. 清理失败时保留清理异常，同时不丢失最初的写入异常。
            e.addSuppressed(cleanupException);
          }
          // 13. 将原始失败继续向外传递，避免把未完成的文件当作成功结果。
          throw e;
        }

        // 14. 内容写入且所有流关闭成功后，返回已创建文件的绝对路径。
        return filePath.toString();
      }
    } catch (IOException e) {
      // 15. 将IO异常包装为非受检异常，调用方无需声明受检异常。
      throw new UncheckedIOException("创建或写入Hash文件失败", e);
    }
  }

}
