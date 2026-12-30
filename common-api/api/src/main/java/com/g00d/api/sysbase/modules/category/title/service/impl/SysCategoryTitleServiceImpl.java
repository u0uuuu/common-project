package com.g00d.api.sysbase.modules.category.title.service.impl;

import java.util.List;
import java.util.Objects;
import jakarta.validation.Validator;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import com.g00d.api.sysbase.common.model.dto.UpdateStatusDTO;
import com.g00d.api.sysbase.modules.auth.context.RequestContext;
import com.g00d.api.sysbase.modules.category.content.mapper.SysCategoryContentMapper;
import com.g00d.api.sysbase.modules.category.content.model.entity.SysCategoryContentEntity;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.category.title.model.dto.SysCategoryTitleCreateDTO;
import com.g00d.api.sysbase.modules.category.title.model.dto.SysCategoryTitleUpdateDTO;
import com.g00d.api.sysbase.modules.category.title.model.entity.SysCategoryTitleEntity;
import com.g00d.api.sysbase.modules.category.title.mapper.SysCategoryTitleMapper;
import com.g00d.api.sysbase.modules.category.title.model.query.SysCategoryTitleQuery;
import com.g00d.api.sysbase.modules.category.title.enums.SysCategoryTitleApiResultCode;
import com.g00d.api.sysbase.modules.category.title.service.ISysCategoryTitleService;
import com.g00d.api.sysbase.modules.category.title.model.vo.SysCategoryTitleVO;
import lombok.AllArgsConstructor;

/**
 * 服务实现类-分类标题
 */

@Service
@AllArgsConstructor
public class SysCategoryTitleServiceImpl extends
        BaseService<SysCategoryTitleCreateDTO, SysCategoryTitleUpdateDTO, SysCategoryTitleVO, SysCategoryTitleQuery, SysCategoryTitleEntity, SysCategoryTitleMapper>
        implements ISysCategoryTitleService {

    private final Validator validator;
    private final SysCategoryContentMapper sysCategoryContentMapper;

    /** 按分类标题名称、编码和状态筛选，排序相同时按主键稳定分页。 */
    // MyBatis-Plus 的 SFunction 缺少泛型空值标注，此处方法引用仅用于解析列名。
    @SuppressWarnings("null")
    @Override
    protected LambdaQueryWrapper<SysCategoryTitleEntity> buildQueryWrapper(SysCategoryTitleQuery query) {
        // 仅构建业务条件，全局与当前租户的可见范围由租户插件统一处理。
        LambdaQueryWrapper<SysCategoryTitleEntity> wrapper = new LambdaQueryWrapper<>();
        if (query != null) {
            // 仅追加有效条件，状态 0 同样参与筛选。
            wrapper.eq(query.getId() != null, SysCategoryTitleEntity::getId, query.getId())
                    .like(StringUtils.hasText(query.getName()), SysCategoryTitleEntity::getName, query.getName())
                    .like(StringUtils.hasText(query.getCode()), SysCategoryTitleEntity::getCode, query.getCode())
                    .eq(query.getStatus() != null, SysCategoryTitleEntity::getStatus, query.getStatus());
        }
        // 固定显示顺序，避免分页时同序号记录跳动。
        return wrapper.orderByAsc(SysCategoryTitleEntity::getSort).orderByAsc(SysCategoryTitleEntity::getId);
    }

    /** 新增前校验分类标题。 */
    @Override
    protected void beforeCreate(SysCategoryTitleCreateDTO dto) {
        // 新记录无需排除已有主键。
        validate(dto, null);
    }

    /** 更新前校验记录归属和提交字段。 */
    @Override
    protected void beforeUpdate(SysCategoryTitleUpdateDTO dto) {
        // 仅允许当前租户更新自己的记录。
        requireCurrent(dto.getId());
        // 排除自身后检查目标范围中的重复项。
        validate(dto, dto.getId());
    }

    /** 检查分类标题是否属于当前写入租户。 */
    private void requireCurrent(Long id) {
        // 查询权限可能覆盖多个租户，写入时进一步核对归属。
        SysCategoryTitleEntity entity = id == null ? null : mapper.selectById(id);
        if (entity == null || !Objects.equals(entity.getTenantId(), RequestContext.get().getTenantId())) {
            throw BusinessException.of(SysCategoryTitleApiResultCode.IdNotFound);
        }
    }

    /** 校验提交字段和分类标题唯一性。 */
    // MyBatis-Plus 的 SFunction 缺少泛型空值标注，此处方法引用仅用于解析列名。
    @SuppressWarnings("null")
    private void validate(SysCategoryTitleCreateDTO dto, Long excludeId) {
        // 基类接口未开启参数校验，在写入前执行 DTO 约束。
        if (!validator.validate(dto).isEmpty()) {
            throw BusinessException.of(SysCategoryTitleApiResultCode.InvalidInput);
        }
        // 去掉首尾空白，确保查重和保存采用相同的值。
        dto.setName(dto.getName().strip());
        dto.setCode(dto.getCode().strip());
        // 传空字符串可清除图标，未提交图标时保留原值。
        if (dto.getIcon() != null) {
            dto.setIcon(dto.getIcon().strip());
        }
        // 租户范围由插件处理，分别校验名称和编码，更新时排除自身。
        LambdaQueryWrapper<SysCategoryTitleEntity> scope = new LambdaQueryWrapper<SysCategoryTitleEntity>()
                .ne(excludeId != null, SysCategoryTitleEntity::getId, excludeId);
        boolean nameExists = mapper.exists(scope.clone().eq(SysCategoryTitleEntity::getName, dto.getName()));
        if (nameExists) {
            throw BusinessException.of(SysCategoryTitleApiResultCode.NameAlreadyExists);
        }
        boolean codeExists = mapper.exists(scope.eq(SysCategoryTitleEntity::getCode, dto.getCode()));
        if (codeExists) {
            throw BusinessException.of(SysCategoryTitleApiResultCode.CodeAlreadyExists);
        }
    }

    /** 单条删除复用批量删除的校验及行数检查。 */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void delete(Long id) {
        // 拒绝空主键后在本事务中执行删除。
        if (id == null) {
            throw BusinessException.of(SysCategoryTitleApiResultCode.IdNotFound);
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
            throw BusinessException.of(SysCategoryTitleApiResultCode.InvalidInput);
        }
        // 批量读取当前租户待删除的标题编码，重复主键只计算一次。
        Long tenantId = RequestContext.get().getTenantId();
        var titles = mapper.selectList(new LambdaQueryWrapper<SysCategoryTitleEntity>()
                .select(SysCategoryTitleEntity::getCode)
                .eq(SysCategoryTitleEntity::getTenantId, tenantId)
                .in(SysCategoryTitleEntity::getId, ids));
        if (titles.size() != ids.stream().distinct().count()) {
            throw BusinessException.of(SysCategoryTitleApiResultCode.IdNotFound);
        }
        // 停用内容也占用标题，避免误删整组分类。
        List<String> codes = titles.stream().map(SysCategoryTitleEntity::getCode).toList();
        boolean occupied = sysCategoryContentMapper.exists(new LambdaQueryWrapper<SysCategoryContentEntity>()
                .eq(SysCategoryContentEntity::getTenantId, tenantId)
                .in(SysCategoryContentEntity::getTitleCode, codes));
        if (occupied) {
            throw BusinessException.of(SysCategoryTitleApiResultCode.InUse);
        }
    }

    /** 仅允许将分类标题切换为启用或停用。 */
    @Override
    public void updateStatus(UpdateStatusDTO dto) {
        // 快捷开关不经过编辑表单，单独检查状态范围。
        if (dto.getStatus() == null || (dto.getStatus() != 0 && dto.getStatus() != 1)) {
            throw BusinessException.of(SysCategoryTitleApiResultCode.InvalidInput);
        }
        // 核对写入租户后复用基类的单字段更新。
        requireCurrent(dto.getId());
        super.updateStatus(dto);
    }
}
