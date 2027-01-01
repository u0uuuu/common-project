package com.g00d.api.sysbase.modules.storage.provider.controller;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.modules.storage.provider.model.dto.StorageProviderCreateDTO;
import com.g00d.api.sysbase.modules.storage.provider.model.dto.StorageProviderUpdateDTO;
import com.g00d.api.sysbase.modules.storage.provider.model.query.StorageProviderQuery;
import com.g00d.api.sysbase.modules.storage.provider.service.IStorageProviderService;
import com.g00d.api.sysbase.modules.storage.provider.model.vo.StorageProviderVO;

/**
 * 控制器类-存储位置
 */

@ApiController(value = "/storage/provider")
public class StorageProviderController
    extends BaseController<StorageProviderCreateDTO, StorageProviderUpdateDTO, StorageProviderVO, StorageProviderQuery, IStorageProviderService> {

}
