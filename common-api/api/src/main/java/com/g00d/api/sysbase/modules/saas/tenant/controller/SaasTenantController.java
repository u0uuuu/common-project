package com.g00d.api.sysbase.modules.saas.tenant.controller;

import java.io.File;
import java.io.IOException;
import java.util.UUID;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.multipart.MultipartFile;
import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.common.enums.CommonApiResultCode;
import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.modules.saas.tenant.model.dto.SaasTenantCreateDTO;
import com.g00d.api.sysbase.modules.saas.tenant.model.dto.SaasTenantUpdateDTO;
import com.g00d.api.sysbase.modules.saas.tenant.model.query.SaasTenantQuery;
import com.g00d.api.sysbase.modules.saas.tenant.service.ISaasTenantService;
import com.g00d.api.sysbase.modules.saas.tenant.model.vo.SaasTenantVO;

/**
 * 控制器类-Saas租户
 */

@ApiController(value = "/saas/tenant")
public class SaasTenantController
    extends BaseController<SaasTenantCreateDTO, SaasTenantUpdateDTO, SaasTenantVO, SaasTenantQuery, ISaasTenantService> {

  private static final String UPLOAD_DIR = "d:/file/tenant/logo/";

  /**
   * Saas租户Logo上传
   */
  @PostMapping("/upload-logo")
  public ApiResult<String> uploadLogo(MultipartFile file) {

    // 拒绝空文件，避免写入无效的Saas租户Logo。
    if (file.isEmpty()) {
      return ApiResult.builder(CommonApiResultCode.IdNotFound);
    }

    try {
      // 确保目录存在
      File dir = new File(UPLOAD_DIR);
      if (!dir.exists()) {
        dir.mkdirs();
      }

      // 获取原文件名并生成新文件名（防止重名覆盖）
      String originalFilename = file.getOriginalFilename();
      String extension = originalFilename != null && originalFilename.contains(".")
          ? originalFilename.substring(originalFilename.lastIndexOf("."))
          : "";
      String newFilename = originalFilename + "_" + UUID.randomUUID().toString() + extension;

      // 保存文件
      File dest = new File(UPLOAD_DIR + newFilename);
      file.transferTo(dest);

      // 上传成功后返回保存的文件名。
      return ApiResult.success(newFilename);

    } catch (IOException e) {
      // 记录写入异常并返回原有失败结果。
      e.printStackTrace();
      return ApiResult.builder(CommonApiResultCode.IdNotFound);
    }
  }

}
