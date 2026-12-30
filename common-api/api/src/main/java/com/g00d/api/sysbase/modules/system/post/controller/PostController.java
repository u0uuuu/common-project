package com.g00d.api.sysbase.modules.system.post.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.system.post.model.dto.PostCreateDTO;
import com.g00d.api.sysbase.modules.system.post.model.dto.PostUpdateDTO;
import com.g00d.api.sysbase.modules.system.post.model.query.PostQuery;
import com.g00d.api.sysbase.modules.system.post.service.IPostService;
import com.g00d.api.sysbase.modules.system.post.model.vo.PostVO;

/**
 * 控制器类-岗位
 */

@ApiController(value = "/system/post")
public class PostController
    extends BaseController<PostCreateDTO, PostUpdateDTO, PostVO, PostQuery, IPostService> {

}
