package com.g00d.api.sysbase.modules.saas.plan.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.saas.plan.model.dto.SaasPlanCreateDTO;
import com.g00d.api.sysbase.modules.saas.plan.model.dto.SaasPlanUpdateDTO;
import com.g00d.api.sysbase.modules.saas.plan.model.query.SaasPlanQuery;
import com.g00d.api.sysbase.modules.saas.plan.model.vo.SaasPlanVO;

/**
 * 服务接口-Saas套餐
 */

public interface ISaasPlanService
        extends IBaseService<SaasPlanCreateDTO, SaasPlanUpdateDTO, SaasPlanVO, SaasPlanQuery> {

}
