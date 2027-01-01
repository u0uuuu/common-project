package com.g00d.api.sysbase.modules.storage.provider.service.impl;

import org.springframework.stereotype.Service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.storage.provider.model.dto.StorageProviderCreateDTO;
import com.g00d.api.sysbase.modules.storage.provider.model.dto.StorageProviderUpdateDTO;
import com.g00d.api.sysbase.modules.storage.provider.model.entity.StorageProviderEntity;
import com.g00d.api.sysbase.modules.storage.provider.mapper.StorageProviderMapper;
import com.g00d.api.sysbase.modules.storage.provider.model.query.StorageProviderQuery;
import com.g00d.api.sysbase.modules.storage.provider.enums.StorageProviderApiResultCode;
import com.g00d.api.sysbase.modules.storage.provider.service.IStorageProviderService;
import com.g00d.api.sysbase.modules.storage.provider.model.vo.StorageProviderVO;
import lombok.AllArgsConstructor;
import java.util.List;
import java.util.Objects;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import com.g00d.api.sysbase.common.model.dto.UpdateStatusDTO;
import jakarta.validation.Validator;
import com.g00d.api.sysbase.modules.storage.policy.mapper.StoragePolicyMapper;
import com.g00d.api.sysbase.modules.storage.policy.model.entity.StoragePolicyEntity;

/**
 * 服务实现类-存储位置
 */

@Service
@Transactional(rollbackFor = Exception.class)
@AllArgsConstructor
public class StorageProviderServiceImpl extends
        BaseService<StorageProviderCreateDTO, StorageProviderUpdateDTO, StorageProviderVO, StorageProviderQuery, StorageProviderEntity, StorageProviderMapper>
        implements IStorageProviderService {

    private final Validator validator;
    private final StoragePolicyMapper storagePolicyMapper;

    /** 按条件筛选，同一排序值使用主键保证翻页稳定。 */
    @SuppressWarnings("null")
    @Override
    protected LambdaQueryWrapper<StorageProviderEntity> buildQueryWrapper(StorageProviderQuery query) {
        // 列表查询允许省略请求体。
        LambdaQueryWrapper<StorageProviderEntity> wrapper = new LambdaQueryWrapper<>();
        if (query != null) {
            // 名称和编码支持模糊匹配，主键按精确值匹配。
            wrapper.eq(query.getId() != null, StorageProviderEntity::getId, query.getId())
                    .like(StringUtils.hasText(query.getName()), StorageProviderEntity::getName, query.getName())
                    .like(StringUtils.hasText(query.getRemark()), StorageProviderEntity::getRemark, query.getRemark())
                    .like(StringUtils.hasText(query.getCode()), StorageProviderEntity::getCode, query.getCode())
                    .eq(StringUtils.hasText(query.getType()), StorageProviderEntity::getType, query.getType())
                    .eq(query.getStatus() != null, StorageProviderEntity::getStatus, query.getStatus());
        }
        // 保持分页与列表排序一致。
        return wrapper.orderByAsc(StorageProviderEntity::getSort).orderByAsc(StorageProviderEntity::getId);
    }

    /** 新增前校验字段与唯一性。 */
    @Override
    protected void beforeCreate(StorageProviderCreateDTO dto) {
        // 新记录没有可沿用的旧值。
        validateFields(dto, null);
        // 新增时检查全部可见记录。
        validateUnique(dto, null);
    }

    /** 修改前确认原记录并排除自身。 */
    @Override
    protected void beforeUpdate(StorageProviderUpdateDTO dto) {
        // 防止修改不存在或不可见的记录。
        StorageProviderEntity old = dto.getId() == null ? null : mapper.selectById(dto.getId());
        if (old == null) {
            throw BusinessException.of(StorageProviderApiResultCode.IdNotFound);
        }
        // 按原记录校验变更并排除自身。
        validateFields(dto, old);
        validateUnique(dto, dto.getId());
    }

    /** 校验公共约束并处理业务字段。 */
    private void validateFields(StorageProviderCreateDTO dto, StorageProviderEntity old) {
        // 通用控制器没有自动触发 DTO 校验，在写入前统一执行。
        if (!validator.validate(dto).isEmpty()) {
            throw BusinessException.of(StorageProviderApiResultCode.InvalidFields);
        }
        // 去掉首尾空白，省略排序时保留旧值。
        dto.setName(dto.getName().strip());
        dto.setCode(dto.getCode().strip());
        if (dto.getSort() == null) {
            dto.setSort(old == null || old.getSort() == null ? 0 : old.getSort());
        }
        // 默认启用，仅接受项目约定的两种状态。
        if (dto.getStatus() == null) {
            dto.setStatus(old == null || old.getStatus() == null ? 1 : old.getStatus());
        }
        if (dto.getStatus() != 0 && dto.getStatus() != 1) {
            throw BusinessException.of(StorageProviderApiResultCode.InvalidFields);
        }
        // 本地存储必须指定目录，切换类型时清除不再使用的凭据。
        if ("LOCAL".equals(dto.getType())) {
            if (!StringUtils.hasText(dto.getBasePath())) {
                throw BusinessException.of(StorageProviderApiResultCode.InvalidFields);
            }
            dto.setEndpoint("");
            dto.setAccessKey("");
            dto.setSecretKey("");
            dto.setBucket("");
            dto.setRegion("");
            dto.setPathStyle(false);
            return;
        }
        // S3 必须提供端点、密钥 ID 与存储桶。
        if (!StringUtils.hasText(dto.getEndpoint()) || !StringUtils.hasText(dto.getAccessKey())
                || !StringUtils.hasText(dto.getBucket())) {
            throw BusinessException.of(StorageProviderApiResultCode.InvalidFields);
        }
        // 只允许原 S3 存储位置沿用原密钥，空值由 MyBatis-Plus 跳过更新。
        if (!StringUtils.hasText(dto.getSecretKey())) {
            if (old == null || !"S3".equals(old.getType()) || !StringUtils.hasText(old.getSecretKey())
                    || !Objects.equals(old.getAccessKey(), dto.getAccessKey())) {
                throw BusinessException.of(StorageProviderApiResultCode.InvalidFields);
            }
            dto.setSecretKey(null);
        }
        // 未指定访问模式时沿用既有设置。
        if (dto.getPathStyle() == null) {
            dto.setPathStyle(old != null && Boolean.TRUE.equals(old.getPathStyle()));
        }
    }

    /** 禁止删除仍有策略引用的存储位置。 */
    @SuppressWarnings("null")
    @Override
    protected void beforeDelete(List<Long> ids) {
        // 批量检查所选存储位置，任意引用均终止整批删除。
        if (storagePolicyMapper.exists(new LambdaQueryWrapper<StoragePolicyEntity>()
                .in(StoragePolicyEntity::getStorageProviderId, ids))) {
            throw BusinessException.of(StorageProviderApiResultCode.InUse);
        }
    }

    /** 单条删除复用批量校验和事务。 */
    @Override
    public void delete(Long id) {
        // 统一处理空主键。
        deleteBatch(java.util.Collections.singletonList(id));
    }

    /** 批量删除前检查主键，部分记录不可见时回滚。 */
    @Override
    public void deleteBatch(List<Long> ids) {
        // 防止空集合导致条件失效。
        if (ids == null || ids.isEmpty() || ids.stream().anyMatch(Objects::isNull)) {
            throw BusinessException.of(StorageProviderApiResultCode.IdNotFound);
        }
        // 去重后执行模块校验，确保删除行数与请求一致。
        List<Long> keys = ids.stream().distinct().toList();
        beforeDelete(keys);
        if (mapper.deleteByIds(keys) != keys.size()) {
            throw BusinessException.of(StorageProviderApiResultCode.IdNotFound);
        }
        // 仅在整批删除成功后执行后置处理。
        afterDelete(keys);
    }

    /** 校验通用状态接口的适用范围。 */
    @Override
    public void updateStatus(UpdateStatusDTO dto) {
        // 仅允许对指定记录执行启用或停用。
        if (dto.getId() == null || dto.getStatus() == null || (dto.getStatus() != 0 && dto.getStatus() != 1)) {
            throw BusinessException.of(StorageProviderApiResultCode.InvalidFields);
        }
        // 按主键更新状态并检查影响行数。
        StorageProviderEntity entity = new StorageProviderEntity();
        entity.setId(dto.getId());
        entity.setStatus(dto.getStatus());
        if (mapper.updateById(entity) != 1) {
            throw BusinessException.of(StorageProviderApiResultCode.IdNotFound);
        }
    }

    /**
     * 校验存储位置名称和存储位置编码是否唯一，更新时排除指定存储位置。
     *
     * @param dto       存储位置参数
     * @param excludeId 需要排除的存储位置ID，新增时传入null
     */
    private void validateUnique(StorageProviderCreateDTO dto, Long excludeId) {
        // 1. 校验存储位置名称是否唯一。
        validateNameUnique(dto.getName(), excludeId);

        // 2. 校验存储位置编码是否唯一。
        validateCodeUnique(dto.getCode(), excludeId);
    }

    /**
     * 校验存储位置名称是否唯一，更新时排除指定存储位置。
     *
     * @param name      存储位置名称
     * @param excludeId 需要排除的存储位置ID，新增时传入null
     */
    private void validateNameUnique(String name, Long excludeId) {
        // 1. 查询是否存在相同名称的存储位置，指定排除ID时忽略该存储位置。
        @SuppressWarnings("null")
        boolean nameExists = mapper.exists(new LambdaQueryWrapper<StorageProviderEntity>()
                .eq(StorageProviderEntity::getName, name)
                .ne(excludeId != null, StorageProviderEntity::getId, excludeId));

        // 2. 存储位置名称重复时，抛出对应的业务异常。
        if (nameExists) {
            throw BusinessException.of(StorageProviderApiResultCode.NameAlreadyExists);
        }
    }

    /**
     * 校验存储位置编码是否唯一，更新时排除指定存储位置。
     *
     * @param code      存储位置编码
     * @param excludeId 需要排除的存储位置ID，新增时传入null
     */
    private void validateCodeUnique(String code, Long excludeId) {
        // 1. 查询是否存在相同编码的存储位置，指定排除ID时忽略该存储位置。
        @SuppressWarnings("null")
        boolean codeExists = mapper.exists(new LambdaQueryWrapper<StorageProviderEntity>()
                .eq(StorageProviderEntity::getCode, code)
                .ne(excludeId != null, StorageProviderEntity::getId, excludeId));

        // 2. 存储位置编码重复时，抛出对应的业务异常。
        if (codeExists) {
            throw BusinessException.of(StorageProviderApiResultCode.CodeAlreadyExists);
        }
    }

}
