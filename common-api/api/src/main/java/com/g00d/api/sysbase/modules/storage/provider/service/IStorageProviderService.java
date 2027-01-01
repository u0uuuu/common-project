package com.g00d.api.sysbase.modules.storage.provider.service;

import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.modules.storage.provider.model.dto.StorageProviderCreateDTO;
import com.g00d.api.sysbase.modules.storage.provider.model.dto.StorageProviderUpdateDTO;
import com.g00d.api.sysbase.modules.storage.provider.model.query.StorageProviderQuery;
import com.g00d.api.sysbase.modules.storage.provider.model.vo.StorageProviderVO;

/**
 * 服务接口-存储位置
 */

public interface IStorageProviderService extends IBaseService<StorageProviderCreateDTO, StorageProviderUpdateDTO, StorageProviderVO, StorageProviderQuery> {

}
