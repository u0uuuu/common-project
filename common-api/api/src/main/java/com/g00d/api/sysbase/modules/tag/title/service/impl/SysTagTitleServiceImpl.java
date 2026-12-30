package com.g00d.api.sysbase.modules.tag.title.service.impl;

import java.util.List;
import java.util.Objects;
import jakarta.validation.Validator;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import com.g00d.api.sysbase.common.model.dto.UpdateStatusDTO;
import com.g00d.api.sysbase.modules.tag.content.mapper.SysTagContentMapper;
import com.g00d.api.sysbase.modules.tag.content.model.entity.SysTagContentEntity;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.tag.title.model.dto.SysTagTitleCreateDTO;
import com.g00d.api.sysbase.modules.tag.title.model.dto.SysTagTitleUpdateDTO;
import com.g00d.api.sysbase.modules.tag.title.model.entity.SysTagTitleEntity;
import com.g00d.api.sysbase.modules.tag.title.mapper.SysTagTitleMapper;
import com.g00d.api.sysbase.modules.tag.title.model.query.SysTagTitleQuery;
import com.g00d.api.sysbase.modules.tag.title.enums.SysTagTitleApiResultCode;
import com.g00d.api.sysbase.modules.tag.title.service.ISysTagTitleService;
import com.g00d.api.sysbase.modules.tag.title.model.vo.SysTagTitleVO;
import lombok.AllArgsConstructor;

/**
 * 服务实现类-标签标题
 */

@Service
@AllArgsConstructor
public class SysTagTitleServiceImpl extends
        BaseService<SysTagTitleCreateDTO, SysTagTitleUpdateDTO, SysTagTitleVO, SysTagTitleQuery, SysTagTitleEntity, SysTagTitleMapper>
        implements ISysTagTitleService {

    private final Validator validator;
    private final SysTagContentMapper sysTagContentMapper;

    /** 按标签标题名称、编码和状态筛选，排序相同时按主键稳定分页。 */
    // MyBatis-Plus 的 SFunction 缺少泛型空值标注，此处方法引用仅用于解析列名。
    @SuppressWarnings("null")
    @Override
    protected LambdaQueryWrapper<SysTagTitleEntity> buildQueryWrapper(SysTagTitleQuery query) {
        // 仅构建业务条件，可见范围由租户插件统一处理。
        LambdaQueryWrapper<SysTagTitleEntity> wrapper = new LambdaQueryWrapper<>();
        if (query != null) {
            // 仅追加有效条件，状态 0 同样参与筛选。
            wrapper.eq(query.getId() != null, SysTagTitleEntity::getId, query.getId())
                    .like(StringUtils.hasText(query.getName()), SysTagTitleEntity::getName, query.getName())
                    .like(StringUtils.hasText(query.getCode()), SysTagTitleEntity::getCode, query.getCode())
                    .eq(query.getStatus() != null, SysTagTitleEntity::getStatus, query.getStatus());
        }
        // 固定显示顺序，避免分页时同序号记录跳动。
        return wrapper.orderByAsc(SysTagTitleEntity::getSort).orderByAsc(SysTagTitleEntity::getId);
    }

    /** 新增前校验标签标题。 */
    @Override
    protected void beforeCreate(SysTagTitleCreateDTO dto) {
        // 新记录无需排除已有主键。
        validate(dto, null);
    }

    /** 更新前校验记录归属和提交字段。 */
    @Override
    protected void beforeUpdate(SysTagTitleUpdateDTO dto) {
        // 仅允许当前租户更新自己的记录。
        requireCurrent(dto.getId());
        // 排除自身后检查目标范围中的重复项。
        validate(dto, dto.getId());
    }

    /** 检查标签标题是否存在且可见。 */
    private void requireCurrent(Long id) {
        // 空主键或记录不可见时拒绝操作。
        SysTagTitleEntity entity = id == null ? null : mapper.selectById(id);
        if (entity == null) {
            throw BusinessException.of(SysTagTitleApiResultCode.IdNotFound);
        }
    }

    /** 校验提交字段和标签标题唯一性。 */
    // MyBatis-Plus 的 SFunction 缺少泛型空值标注，此处方法引用仅用于解析列名。
    @SuppressWarnings("null")
    private void validate(SysTagTitleCreateDTO dto, Long excludeId) {
        // 基类接口未开启参数校验，在写入前执行 DTO 约束。
        if (!validator.validate(dto).isEmpty()) {
            throw BusinessException.of(SysTagTitleApiResultCode.InvalidInput);
        }
        // 去掉首尾空白，确保查重和保存采用相同的值。
        dto.setName(dto.getName().strip());
        dto.setCode(dto.getCode().strip());
        // 传空字符串可清除图标，未提交图标时保留原值。
        if (dto.getIcon() != null) {
            dto.setIcon(dto.getIcon().strip());
        }
        // 租户范围由插件处理，分别校验名称和编码，更新时排除自身。
        LambdaQueryWrapper<SysTagTitleEntity> scope = new LambdaQueryWrapper<SysTagTitleEntity>()
                .ne(excludeId != null, SysTagTitleEntity::getId, excludeId);
        boolean nameExists = mapper.exists(scope.clone().eq(SysTagTitleEntity::getName, dto.getName()));
        if (nameExists) {
            throw BusinessException.of(SysTagTitleApiResultCode.NameAlreadyExists);
        }
        boolean codeExists = mapper.exists(scope.eq(SysTagTitleEntity::getCode, dto.getCode()));
        if (codeExists) {
            throw BusinessException.of(SysTagTitleApiResultCode.CodeAlreadyExists);
        }
    }

    /** 单条删除复用批量删除的校验及行数检查。 */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void delete(Long id) {
        // 拒绝空主键后在本事务中执行删除。
        if (id == null) {
            throw BusinessException.of(SysTagTitleApiResultCode.IdNotFound);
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
            throw BusinessException.of(SysTagTitleApiResultCode.InvalidInput);
        }
        // 批量读取当前租户待删除的标题编码，重复主键只计算一次。
        var titles = mapper.selectList(new LambdaQueryWrapper<SysTagTitleEntity>()
                .select(SysTagTitleEntity::getCode)
                .in(SysTagTitleEntity::getId, ids));
        if (titles.size() != ids.stream().distinct().count()) {
            throw BusinessException.of(SysTagTitleApiResultCode.IdNotFound);
        }
        // 停用内容也占用标题，避免误删整组标签。
        List<String> codes = titles.stream().map(SysTagTitleEntity::getCode).toList();
        boolean occupied = sysTagContentMapper.exists(new LambdaQueryWrapper<SysTagContentEntity>()
                .in(SysTagContentEntity::getTitleCode, codes));
        if (occupied) {
            throw BusinessException.of(SysTagTitleApiResultCode.InUse);
        }
    }

    /** 仅允许将标签标题切换为启用或停用。 */
    @Override
    public void updateStatus(UpdateStatusDTO dto) {
        // 快捷开关不经过编辑表单，单独检查状态范围。
        if (dto.getStatus() == null || (dto.getStatus() != 0 && dto.getStatus() != 1)) {
            throw BusinessException.of(SysTagTitleApiResultCode.InvalidInput);
        }
        // 确认记录存在后复用基类的单字段更新。
        requireCurrent(dto.getId());
        super.updateStatus(dto);
    }
}
