package com.g00d.api.sysbase.modules.file.service;

import java.io.IOException;

import org.springframework.http.ResponseEntity;
import org.springframework.web.multipart.MultipartFile;
import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.file.model.dto.FileCopyDTO;
import com.g00d.api.sysbase.modules.file.model.dto.FileCreateDTO;
import com.g00d.api.sysbase.modules.file.model.dto.FileMoveDTO;
import com.g00d.api.sysbase.modules.file.model.dto.FileRenameDTO;
import com.g00d.api.sysbase.modules.file.model.dto.FileUpdateDTO;
import com.g00d.api.sysbase.modules.file.enums.FileUploadResult;
import com.g00d.api.sysbase.modules.file.model.vo.FileVO;
import com.g00d.api.sysbase.modules.file.model.query.FileQuery;

/**
 * 服务接口-文件管理
 */

public interface IFileService extends IBaseService<FileCreateDTO, FileUpdateDTO, FileVO, FileQuery> {

  /**
   * 重命名
   */
  void rename(FileRenameDTO fileRenameDTO);

  /**
   * 复制
   */
  void copy(FileCopyDTO fileCopyDTO);

  /**
   * 移动
   */
  void move(FileMoveDTO fileMoveDTO);

  /**
   * 上传
   */
  FileUploadResult upload(String storageKey, MultipartFile file);

  /**
   * 下载
   */
  ResponseEntity<?> download(String storageKey, String objectKey) throws IOException;

}