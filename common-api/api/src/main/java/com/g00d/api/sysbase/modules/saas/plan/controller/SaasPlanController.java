package com.g00d.api.sysbase.modules.saas.plan.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.saas.plan.model.dto.SaasPlanCreateDTO;
import com.g00d.api.sysbase.modules.saas.plan.model.dto.SaasPlanUpdateDTO;
import com.g00d.api.sysbase.modules.saas.plan.model.vo.SaasPlanVO;
import com.g00d.api.sysbase.modules.saas.plan.model.query.SaasPlanQuery;
import com.g00d.api.sysbase.modules.saas.plan.service.ISaasPlanService;

/**
 * 控制器类-Saas套餐
 */

@ApiController(value = "/saas/plan")
public class SaasPlanController
        extends
        BaseController<SaasPlanCreateDTO, SaasPlanUpdateDTO, SaasPlanVO, SaasPlanQuery, ISaasPlanService> {

}
