package com.g00d.api.sysbase.modules.saas.tenant.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.saas.tenant.model.dto.SaasTenantCreateDTO;
import com.g00d.api.sysbase.modules.saas.tenant.model.dto.SaasTenantUpdateDTO;
import com.g00d.api.sysbase.modules.saas.tenant.model.entity.SaasTenantEntity;
import com.g00d.api.sysbase.modules.saas.tenant.mapper.SaasTenantMapper;
import com.g00d.api.sysbase.modules.saas.tenant.model.query.SaasTenantQuery;
import com.g00d.api.sysbase.modules.saas.tenant.service.ISaasTenantService;
import com.g00d.api.sysbase.modules.saas.tenant.model.vo.SaasTenantVO;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-Saas租户
 */
@Service
@AllArgsConstructor
public class SaasTenantServiceImpl extends
    BaseService<SaasTenantCreateDTO, SaasTenantUpdateDTO, SaasTenantVO, SaasTenantQuery, SaasTenantEntity, SaasTenantMapper>
    implements ISaasTenantService {

}
