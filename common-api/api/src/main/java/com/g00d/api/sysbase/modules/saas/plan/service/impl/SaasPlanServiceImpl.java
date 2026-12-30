package com.g00d.api.sysbase.modules.saas.plan.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.saas.plan.model.dto.SaasPlanCreateDTO;
import com.g00d.api.sysbase.modules.saas.plan.model.dto.SaasPlanUpdateDTO;
import com.g00d.api.sysbase.modules.saas.plan.model.entity.SaasPlanEntity;
import com.g00d.api.sysbase.modules.saas.plan.mapper.SaasPlanMapper;
import com.g00d.api.sysbase.modules.saas.plan.model.query.SaasPlanQuery;
import com.g00d.api.sysbase.modules.saas.plan.service.ISaasPlanService;
import com.g00d.api.sysbase.modules.saas.plan.model.vo.SaasPlanVO;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-Saas套餐
 */
@Service
@AllArgsConstructor
public class SaasPlanServiceImpl extends
        BaseService<SaasPlanCreateDTO, SaasPlanUpdateDTO, SaasPlanVO, SaasPlanQuery, SaasPlanEntity, SaasPlanMapper>
        implements ISaasPlanService {

}
