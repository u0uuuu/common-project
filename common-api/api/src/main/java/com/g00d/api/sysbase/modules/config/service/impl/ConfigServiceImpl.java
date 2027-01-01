package com.g00d.api.sysbase.modules.config.service.impl;

import java.util.List;
import java.util.Objects;
import jakarta.validation.Validator;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import com.g00d.api.sysbase.common.model.dto.UpdateStatusDTO;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.config.model.dto.ConfigCreateDTO;
import com.g00d.api.sysbase.modules.config.model.dto.ConfigUpdateDTO;
import com.g00d.api.sysbase.modules.config.model.entity.ConfigEntity;
import com.g00d.api.sysbase.modules.config.mapper.ConfigMapper;
import com.g00d.api.sysbase.modules.config.model.query.ConfigQuery;
import com.g00d.api.sysbase.modules.config.enums.ConfigApiResultCode;
import com.g00d.api.sysbase.modules.config.service.IConfigService;
import com.g00d.api.sysbase.modules.config.model.vo.ConfigVO;
import lombok.AllArgsConstructor;

/**
 * 服务实现类-配置
 */

@Service
@AllArgsConstructor
public class ConfigServiceImpl extends
        BaseService<ConfigCreateDTO, ConfigUpdateDTO, ConfigVO, ConfigQuery, ConfigEntity, ConfigMapper>
        implements IConfigService {

    private final Validator validator;

    /** 按主键精确查询，按配置键和值模糊筛选。 */
    // MyBatis-Plus 的 SFunction 缺少泛型空值标注，此处方法引用仅用于解析列名。
    @SuppressWarnings("null")
    @Override
    protected LambdaQueryWrapper<ConfigEntity> buildQueryWrapper(ConfigQuery query) {
        // 列表可不传筛选条件，空白关键字不参与匹配。
        var wrapper = new LambdaQueryWrapper<ConfigEntity>();
        if (query != null) {
            wrapper.eq(query.getId() != null, ConfigEntity::getId, query.getId())
                    .like(StringUtils.hasText(query.getConfigKey()), ConfigEntity::getConfigKey, query.getConfigKey())
                    .like(StringUtils.hasText(query.getConfigValue()), ConfigEntity::getConfigValue,
                            query.getConfigValue());
        }
        // 按主键倒序，保证分页顺序稳定。
        return wrapper.orderByDesc(ConfigEntity::getId);
    }

    /** 新增前校验配置。 */
    @Override
    protected void beforeCreate(ConfigCreateDTO dto) {
        // 新记录无需排除已有主键。
        validate(dto, null);
    }

    /** 更新前校验记录归属和提交字段。 */
    @SuppressWarnings("null")
    @Override
    protected void beforeUpdate(ConfigUpdateDTO dto) {
        // 仅允许当前租户更新自己的记录。
        requireCurrent(dto == null ? null : dto.getId());
        // 排除自身后检查目标范围中的重复项。
        validate(dto, dto.getId());
    }

    /** 检查配置是否存在且可见。 */
    private void requireCurrent(Long id) {
        // 空主键或记录不可见时拒绝操作。
        ConfigEntity entity = id == null ? null : mapper.selectById(id);
        if (entity == null) {
            throw BusinessException.of(ConfigApiResultCode.IdNotFound);
        }
    }

    /** 校验提交字段和配置唯一性。 */
    // MyBatis-Plus 的 SFunction 缺少泛型空值标注，此处方法引用仅用于解析列名。
    @SuppressWarnings("null")
    private void validate(ConfigCreateDTO dto, Long excludeId) {
        // 基类接口未开启配置校验，在写入前执行 DTO 约束。
        if (dto == null || !validator.validate(dto).isEmpty()) {
            throw BusinessException.of(ConfigApiResultCode.InvalidInput);
        }
        // 仅去除键两端的空白，保留配置值中的空格和换行。
        dto.setConfigKey(dto.getConfigKey().strip());
        // 查询与保存使用相同的键，更新时排除当前记录。
        if (mapper.exists(new LambdaQueryWrapper<ConfigEntity>()
                .eq(ConfigEntity::getConfigKey, dto.getConfigKey())
                .ne(excludeId != null, ConfigEntity::getId, excludeId))) {
            throw BusinessException.of(ConfigApiResultCode.KeyAlreadyExists);
        }
    }

    /** 单条删除复用批量删除的校验及行数检查。 */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void delete(Long id) {
        // 拒绝空主键后在本事务中执行删除。
        if (id == null) {
            throw BusinessException.of(ConfigApiResultCode.IdNotFound);
        }
        deleteBatch(List.of(id));
    }

    /** 批量删除前检查全部目标，任一不可操作则整批拒绝。 */
    // MyBatis-Plus 的 SFunction 缺少泛型空值标注，此处方法引用仅用于解析列名。
    @SuppressWarnings("null")
    @Override
    protected void beforeDelete(List<Long> ids) {
        // 拒绝空集合和无效主键，避免产生空的 IN 条件。
        if (ids == null || ids.isEmpty() || ids.stream().anyMatch(Objects::isNull)) {
            throw BusinessException.of(ConfigApiResultCode.IdNotFound);
        }
        // 与基类删除时的去重规则一致，缺少任一记录则整批拒绝。
        var targets = ids.stream().distinct().toList();
        if (mapper.selectCount(new LambdaQueryWrapper<ConfigEntity>()
                .in(ConfigEntity::getId, targets)) != targets.size()) {
            throw BusinessException.of(ConfigApiResultCode.IdNotFound);
        }
    }

    /** 配置没有启停状态，阻止通用接口写入不存在的列。 */
    @Override
    public void updateStatus(UpdateStatusDTO dto) {
        // 返回模块业务错误，不执行更新。
        throw BusinessException.of(ConfigApiResultCode.StatusUnsupported);
    }
}
