package com.g00d.api.sysbase.modules.system.post.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.system.post.model.dto.SysPostCreateDTO;
import com.g00d.api.sysbase.modules.system.post.model.dto.SysPostUpdateDTO;
import com.g00d.api.sysbase.modules.system.post.model.query.SysPostQuery;
import com.g00d.api.sysbase.modules.system.post.service.ISysPostService;
import com.g00d.api.sysbase.modules.system.post.model.vo.SysPostVO;

/**
 * 控制器类-岗位
 */

@ApiController(value = "/system/post")
public class SysPostController
    extends BaseController<SysPostCreateDTO, SysPostUpdateDTO, SysPostVO, SysPostQuery, ISysPostService> {

}
