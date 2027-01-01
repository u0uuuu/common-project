package com.g00d.api.sysbase.modules.storage.policy.service.impl;

import org.springframework.stereotype.Service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.storage.policy.model.dto.StoragePolicyCreateDTO;
import com.g00d.api.sysbase.modules.storage.policy.model.dto.StoragePolicyUpdateDTO;
import com.g00d.api.sysbase.modules.storage.policy.model.entity.StoragePolicyEntity;
import com.g00d.api.sysbase.modules.storage.policy.mapper.StoragePolicyMapper;
import com.g00d.api.sysbase.modules.storage.policy.model.query.StoragePolicyQuery;
import com.g00d.api.sysbase.modules.storage.policy.enums.StoragePolicyApiResultCode;
import com.g00d.api.sysbase.modules.storage.policy.service.IStoragePolicyService;
import com.g00d.api.sysbase.modules.storage.policy.model.vo.StoragePolicyVO;
import lombok.AllArgsConstructor;
import java.util.List;
import java.util.Objects;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import com.g00d.api.sysbase.common.model.dto.UpdateStatusDTO;
import jakarta.validation.Validator;
import com.g00d.api.sysbase.modules.storage.provider.mapper.StorageProviderMapper;
import com.g00d.api.sysbase.modules.storage.provider.model.entity.StorageProviderEntity;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 服务实现类-存储策略
 */

@Service
@Transactional(rollbackFor = Exception.class)
@AllArgsConstructor
public class StoragePolicyServiceImpl extends
        BaseService<StoragePolicyCreateDTO, StoragePolicyUpdateDTO, StoragePolicyVO, StoragePolicyQuery, StoragePolicyEntity, StoragePolicyMapper>
        implements IStoragePolicyService {

    private final Validator validator;
    private final StorageProviderMapper storageProviderMapper;

    /** 按条件筛选，同一排序值使用主键保证翻页稳定。 */
    @SuppressWarnings("null")
    @Override
    protected LambdaQueryWrapper<StoragePolicyEntity> buildQueryWrapper(StoragePolicyQuery query) {
        // 列表查询允许省略请求体。
        LambdaQueryWrapper<StoragePolicyEntity> wrapper = new LambdaQueryWrapper<>();
        if (query != null) {
            // 名称和编码支持模糊匹配，主键按精确值匹配。
            wrapper.eq(query.getId() != null, StoragePolicyEntity::getId, query.getId())
                    .like(StringUtils.hasText(query.getName()), StoragePolicyEntity::getName, query.getName())
                    .like(StringUtils.hasText(query.getRemark()), StoragePolicyEntity::getRemark, query.getRemark())
                    .like(StringUtils.hasText(query.getCode()), StoragePolicyEntity::getCode, query.getCode())
                    .eq(query.getStorageProviderId() != null, StoragePolicyEntity::getStorageProviderId,
                            query.getStorageProviderId())
                    .like(StringUtils.hasText(query.getPathTemplate()), StoragePolicyEntity::getPathTemplate,
                            query.getPathTemplate());
        }
        // 保持分页与列表排序一致。
        return wrapper.orderByAsc(StoragePolicyEntity::getSort).orderByAsc(StoragePolicyEntity::getId);
    }

    /** 新增前校验字段与唯一性。 */
    @Override
    protected void beforeCreate(StoragePolicyCreateDTO dto) {
        // 新记录没有可沿用的旧值。
        validateFields(dto, null);
        // 新增时检查全部可见记录。
        validateUnique(dto, null);
    }

    /** 修改前确认原记录并排除自身。 */
    @Override
    protected void beforeUpdate(StoragePolicyUpdateDTO dto) {
        // 防止修改不存在或不可见的记录。
        StoragePolicyEntity old = dto.getId() == null ? null : mapper.selectById(dto.getId());
        if (old == null) {
            throw BusinessException.of(StoragePolicyApiResultCode.IdNotFound);
        }
        // 按原记录校验变更并排除自身。
        validateFields(dto, old);
        validateUnique(dto, dto.getId());
    }

    /** 校验公共约束并处理业务字段。 */
    private void validateFields(StoragePolicyCreateDTO dto, StoragePolicyEntity old) {
        // 通用控制器没有自动触发 DTO 校验，在写入前统一执行。
        if (!validator.validate(dto).isEmpty()) {
            throw BusinessException.of(StoragePolicyApiResultCode.InvalidFields);
        }
        // 去掉首尾空白，省略排序时保留旧值。
        dto.setName(dto.getName().strip());
        dto.setCode(dto.getCode().strip());
        if (dto.getSort() == null) {
            dto.setSort(old == null || old.getSort() == null ? 0 : old.getSort());
        }
        // 允许保留原有停用存储位置，新增或改绑时必须选择启用存储位置。
        StorageProviderEntity provider = storageProviderMapper.selectById(dto.getStorageProviderId());
        if (provider == null || (!Integer.valueOf(1).equals(provider.getStatus())
                && (old == null || !Objects.equals(old.getStorageProviderId(), dto.getStorageProviderId())))) {
            throw BusinessException.of(StoragePolicyApiResultCode.InvalidProvider);
        }
    }

    /** 批量补充存储位置名称，避免逐行查询和读取密钥。 */
    @Override
    public List<StoragePolicyVO> fillVOList(List<StoragePolicyVO> rows) {
        // 空结果无需查询存储位置。
        if (rows == null || rows.isEmpty()) {
            return rows;
        }
        // 仅查询去重后的存储位置主键和名称。
        @SuppressWarnings("null")
        List<Long> ids = rows.stream().map(StoragePolicyVO::getStorageProviderId).distinct().toList();
        @SuppressWarnings("null")
        Map<Long, String> names = storageProviderMapper.selectList(new LambdaQueryWrapper<StorageProviderEntity>()
                .select(StorageProviderEntity::getId, StorageProviderEntity::getName)
                .in(StorageProviderEntity::getId, ids)).stream()
                .collect(Collectors.toMap(StorageProviderEntity::getId, StorageProviderEntity::getName));
        // 不可见的存储位置保持名称为空。
        rows.forEach(row -> row.setStorageProviderName(names.get(row.getStorageProviderId())));
        return rows;
    }

    /** 详情复用列表的存储位置名称查询。 */
    @Override
    public StoragePolicyVO fillVO(StoragePolicyVO row) {
        // 未查到记录时不构造含空元素的列表。
        return row == null ? null : fillVOList(List.of(row)).getFirst();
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
            throw BusinessException.of(StoragePolicyApiResultCode.IdNotFound);
        }
        // 去重后执行模块校验，确保删除行数与请求一致。
        List<Long> keys = ids.stream().distinct().toList();
        beforeDelete(keys);
        if (mapper.deleteByIds(keys) != keys.size()) {
            throw BusinessException.of(StoragePolicyApiResultCode.IdNotFound);
        }
        // 仅在整批删除成功后执行后置处理。
        afterDelete(keys);
    }

    /** 校验通用状态接口的适用范围。 */
    @Override
    public void updateStatus(UpdateStatusDTO dto) {
        // 策略表没有状态字段，阻止通用接口生成无效 SQL。
        throw BusinessException.of(StoragePolicyApiResultCode.NoStatus);
    }

    /**
     * 校验存储策略名称和存储策略编码是否唯一，更新时排除指定存储策略。
     *
     * @param dto       存储策略参数
     * @param excludeId 需要排除的存储策略ID，新增时传入null
     */
    private void validateUnique(StoragePolicyCreateDTO dto, Long excludeId) {
        // 1. 校验存储策略名称是否唯一。
        validateNameUnique(dto.getName(), excludeId);

        // 2. 校验存储策略编码是否唯一。
        validateCodeUnique(dto.getCode(), excludeId);
    }

    /**
     * 校验存储策略名称是否唯一，更新时排除指定存储策略。
     *
     * @param name      存储策略名称
     * @param excludeId 需要排除的存储策略ID，新增时传入null
     */
    private void validateNameUnique(String name, Long excludeId) {
        // 1. 查询是否存在相同名称的存储策略，指定排除ID时忽略该存储策略。
        @SuppressWarnings("null")
        boolean nameExists = mapper.exists(new LambdaQueryWrapper<StoragePolicyEntity>()
                .eq(StoragePolicyEntity::getName, name)
                .ne(excludeId != null, StoragePolicyEntity::getId, excludeId));

        // 2. 存储策略名称重复时，抛出对应的业务异常。
        if (nameExists) {
            throw BusinessException.of(StoragePolicyApiResultCode.NameAlreadyExists);
        }
    }

    /**
     * 校验存储策略编码是否唯一，更新时排除指定存储策略。
     *
     * @param code      存储策略编码
     * @param excludeId 需要排除的存储策略ID，新增时传入null
     */
    private void validateCodeUnique(String code, Long excludeId) {
        // 1. 查询是否存在相同编码的存储策略，指定排除ID时忽略该存储策略。
        @SuppressWarnings("null")
        boolean codeExists = mapper.exists(new LambdaQueryWrapper<StoragePolicyEntity>()
                .eq(StoragePolicyEntity::getCode, code)
                .ne(excludeId != null, StoragePolicyEntity::getId, excludeId));

        // 2. 存储策略编码重复时，抛出对应的业务异常。
        if (codeExists) {
            throw BusinessException.of(StoragePolicyApiResultCode.CodeAlreadyExists);
        }
    }

}
