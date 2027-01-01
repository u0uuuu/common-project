package com.g00d.api.sysbase.modules.storage.policy.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.storage.policy.model.dto.StoragePolicyCreateDTO;
import com.g00d.api.sysbase.modules.storage.policy.model.dto.StoragePolicyUpdateDTO;
import com.g00d.api.sysbase.modules.storage.policy.model.query.StoragePolicyQuery;
import com.g00d.api.sysbase.modules.storage.policy.service.IStoragePolicyService;
import com.g00d.api.sysbase.modules.storage.policy.model.vo.StoragePolicyVO;

/**
 * 控制器类-存储策略
 */

@ApiController(value = "/storage/policy")
public class StoragePolicyController
    extends BaseController<StoragePolicyCreateDTO, StoragePolicyUpdateDTO, StoragePolicyVO, StoragePolicyQuery, IStoragePolicyService> {

}
