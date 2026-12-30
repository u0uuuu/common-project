package com.g00d.api.sysbase.modules.saas.tenant.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.saas.tenant.model.dto.SaasTenantCreateDTO;
import com.g00d.api.sysbase.modules.saas.tenant.model.dto.SaasTenantUpdateDTO;
import com.g00d.api.sysbase.modules.saas.tenant.model.query.SaasTenantQuery;
import com.g00d.api.sysbase.modules.saas.tenant.model.vo.SaasTenantVO;

/**
 * 服务接口-Saas租户
 */

public interface ISaasTenantService
    extends IBaseService<SaasTenantCreateDTO, SaasTenantUpdateDTO, SaasTenantVO, SaasTenantQuery> {

}
