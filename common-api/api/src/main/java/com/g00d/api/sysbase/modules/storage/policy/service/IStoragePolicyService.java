package com.g00d.api.sysbase.modules.storage.policy.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.storage.policy.model.dto.StoragePolicyCreateDTO;
import com.g00d.api.sysbase.modules.storage.policy.model.dto.StoragePolicyUpdateDTO;
import com.g00d.api.sysbase.modules.storage.policy.model.query.StoragePolicyQuery;
import com.g00d.api.sysbase.modules.storage.policy.model.vo.StoragePolicyVO;

/**
 * 服务接口-存储策略
 */

public interface IStoragePolicyService extends IBaseService<StoragePolicyCreateDTO, StoragePolicyUpdateDTO, StoragePolicyVO, StoragePolicyQuery> {

}
