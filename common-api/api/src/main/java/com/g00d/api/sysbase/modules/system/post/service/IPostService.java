package com.g00d.api.sysbase.modules.system.post.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.system.post.model.dto.PostCreateDTO;
import com.g00d.api.sysbase.modules.system.post.model.dto.PostUpdateDTO;
import com.g00d.api.sysbase.modules.system.post.model.query.PostQuery;
import com.g00d.api.sysbase.modules.system.post.model.vo.PostVO;

/**
 * 服务接口-岗位
 */

public interface IPostService extends IBaseService<PostCreateDTO, PostUpdateDTO, PostVO, PostQuery> {

}
