package com.g00d.api.sysbase.modules.file.service;

import java.io.IOException;

import org.springframework.http.ResponseEntity;
import org.springframework.web.multipart.MultipartFile;
import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.file.model.dto.SysFileCopyDTO;
import com.g00d.api.sysbase.modules.file.model.dto.SysFileCreateDTO;
import com.g00d.api.sysbase.modules.file.model.dto.SysFileMoveDTO;
import com.g00d.api.sysbase.modules.file.model.dto.SysFileRenameDTO;
import com.g00d.api.sysbase.modules.file.model.dto.SysFileUpdateDTO;
import com.g00d.api.sysbase.modules.file.enums.SysFileUploadResult;
import com.g00d.api.sysbase.modules.file.model.vo.SysFileVO;
import com.g00d.api.sysbase.modules.file.model.query.SysFileQuery;

/**
 * 服务接口-文件管理
 */

public interface ISysFileService extends IBaseService<SysFileCreateDTO, SysFileUpdateDTO, SysFileVO, SysFileQuery> {

  /**
   * 重命名
   */
  void rename(SysFileRenameDTO sysFileRenameDTO);

  /**
   * 复制
   */
  void copy(SysFileCopyDTO sysFileCopyDTO);

  /**
   * 移动
   */
  void move(SysFileMoveDTO sysFileMoveDTO);

  /**
   * 上传
   */
  SysFileUploadResult upload(String storageKey, MultipartFile file);

  /**
   * 下载
   */
  ResponseEntity<?> download(String storageKey, String objectKey) throws IOException;

}