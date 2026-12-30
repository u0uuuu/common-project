package com.g00d.api.sysbase.modules.tag.content.service.impl;

import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import jakarta.validation.Validator;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import com.g00d.api.sysbase.common.model.dto.UpdateStatusDTO;
import com.g00d.api.sysbase.modules.tag.title.model.entity.TagTitleEntity;
import com.g00d.api.sysbase.modules.tag.title.mapper.TagTitleMapper;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.tag.content.model.dto.TagContentCreateDTO;
import com.g00d.api.sysbase.modules.tag.content.model.dto.TagContentUpdateDTO;
import com.g00d.api.sysbase.modules.tag.content.model.entity.TagContentEntity;
import com.g00d.api.sysbase.modules.tag.content.mapper.TagContentMapper;
import com.g00d.api.sysbase.modules.tag.content.model.query.TagContentQuery;
import com.g00d.api.sysbase.modules.tag.content.enums.TagContentApiResultCode;
import com.g00d.api.sysbase.modules.tag.content.service.ITagContentService;
import com.g00d.api.sysbase.modules.tag.content.model.vo.TagContentVO;
import lombok.AllArgsConstructor;

/**
 * 服务实现类-标签内容
 */

@Service
@Transactional(rollbackFor = Exception.class)
@AllArgsConstructor
public class TagContentServiceImpl extends
        BaseService<TagContentCreateDTO, TagContentUpdateDTO, TagContentVO, TagContentQuery, TagContentEntity, TagContentMapper>
        implements ITagContentService {

    private final Validator validator;
    private final TagTitleMapper tagTitleMapper;

    /** 按标签内容名称、编码和状态筛选，排序相同时按主键稳定分页。 */
    // MyBatis-Plus 的 SFunction 缺少泛型空值标注，此处方法引用仅用于解析列名。
    @SuppressWarnings("null")
    @Override
    protected LambdaQueryWrapper<TagContentEntity> buildQueryWrapper(TagContentQuery query) {
        // 仅构建业务条件，可见范围由租户插件统一处理。
        LambdaQueryWrapper<TagContentEntity> wrapper = new LambdaQueryWrapper<>();
        if (query != null) {
            // 仅追加有效条件，状态 0 同样参与筛选。
            wrapper.eq(query.getId() != null, TagContentEntity::getId, query.getId())
                    .eq(StringUtils.hasText(query.getTitleCode()), TagContentEntity::getTitleCode, query.getTitleCode())
                    .eq(query.getParentId() != null, TagContentEntity::getParentId, query.getParentId())
                    .like(StringUtils.hasText(query.getName()), TagContentEntity::getName, query.getName())
                    .like(StringUtils.hasText(query.getCode()), TagContentEntity::getCode, query.getCode())
                    .eq(query.getStatus() != null, TagContentEntity::getStatus, query.getStatus());
        }
        // 固定显示顺序，避免分页时同序号记录跳动。
        return wrapper.orderByAsc(TagContentEntity::getSort).orderByAsc(TagContentEntity::getId);
    }

    /** 新增前校验标签内容。 */
    @Override
    protected void beforeCreate(TagContentCreateDTO dto) {
        // 新增未指定颜色时采用默认蓝色。
        if (dto.getColor() == null) {
            dto.setColor("#1677FF");
        }
        // 校验默认值和用户输入。
        validate(dto, null);
    }

    /** 更新前校验记录归属和提交字段。 */
    @Override
    protected void beforeUpdate(TagContentUpdateDTO dto) {
        // 仅允许当前租户更新自己的记录。
        var current = lockNode(dto.getId());
        if (current == null) {
            throw BusinessException.of(TagContentApiResultCode.IdNotFound);
        }
        // 未指定上级时保留现有关系，显式传 0 可移动到顶层。
        if (dto.getParentId() == null) {
            dto.setParentId(current.getParentId());
        }
        // 编辑未提交颜色时保留原值，避免覆盖受字段权限限制的颜色。
        if (dto.getColor() == null) {
            dto.setColor(current.getColor());
        }
        // 排除自身后检查目标范围中的重复项。
        validate(dto, dto.getId());
        // 有下级时不允许只移动当前节点到另一个标题。
        if (!Objects.equals(current.getTitleCode(), dto.getTitleCode())) {
            requireLeaves(List.of(dto.getId()));
        }
    }

    /** 检查标签内容是否存在且可见。 */
    private void requireCurrent(Long id) {
        // 空主键或记录不可见时拒绝操作。
        TagContentEntity entity = id == null ? null : mapper.selectById(id);
        if (entity == null) {
            throw BusinessException.of(TagContentApiResultCode.IdNotFound);
        }
    }

    /** 校验提交字段和标签内容唯一性。 */
    // MyBatis-Plus 的 SFunction 缺少泛型空值标注，此处方法引用仅用于解析列名。
    @SuppressWarnings("null")
    private void validate(TagContentCreateDTO dto, Long excludeId) {
        // 基类接口未开启参数校验，在写入前执行 DTO 约束。
        if (!validator.validate(dto).isEmpty()) {
            throw BusinessException.of(TagContentApiResultCode.InvalidInput);
        }
        // 去掉首尾空白，确保查重和保存采用相同的值。
        dto.setName(dto.getName().strip());
        dto.setCode(dto.getCode().strip());
        // 传空字符串可清除图标，未提交图标时保留原值。
        if (dto.getIcon() != null) {
            dto.setIcon(dto.getIcon().strip());
        }
        // 按编码查询可见标题，外键防止并发删除产生孤立内容。
        dto.setTitleCode(dto.getTitleCode().strip());
        var title = tagTitleMapper.selectOne(new LambdaQueryWrapper<TagTitleEntity>()
                .eq(TagTitleEntity::getCode, dto.getTitleCode()));
        if (title == null) {
            throw BusinessException.of(TagContentApiResultCode.TitleNotFound);
        }
        // 统一使用数据库中的标题编码，避免大小写差异影响前端回显。
        dto.setTitleCode(title.getCode());
        // 新增时未选上级则归入顶层，非顶层必须验证完整祖先链。
        if (dto.getParentId() == null) {
            dto.setParentId(0L);
        }
        validateParent(dto, excludeId);
        // 租户范围由插件处理，分别校验名称和编码，更新时排除自身。
        LambdaQueryWrapper<TagContentEntity> scope = new LambdaQueryWrapper<TagContentEntity>()
                .eq(TagContentEntity::getTitleCode, dto.getTitleCode())
                .ne(excludeId != null, TagContentEntity::getId, excludeId);
        boolean nameExists = mapper.exists(scope.clone().eq(TagContentEntity::getName, dto.getName()));
        if (nameExists) {
            throw BusinessException.of(TagContentApiResultCode.NameAlreadyExists);
        }
        boolean codeExists = mapper.exists(scope.eq(TagContentEntity::getCode, dto.getCode()));
        if (codeExists) {
            throw BusinessException.of(TagContentApiResultCode.CodeAlreadyExists);
        }
    }

    /** 锁定当前租户节点，避免并发移动或删除破坏父子关系。 */
    // SFunction 未标注泛型空值约束，方法引用仅用于解析列名。
    @SuppressWarnings("null")
    private TagContentEntity lockNode(Long id) {
        // 空主键不应生成无条件查询。
        if (id == null) {
            return null;
        }
        // 在写事务内读取最新归属，并持锁到提交。
        return mapper.selectOne(new LambdaQueryWrapper<TagContentEntity>()
                .eq(TagContentEntity::getId, id)
                .last("FOR UPDATE"));
    }

    /** 沿上级链检查归属和循环，顶级节点无需查询上级。 */
    private void validateParent(TagContentCreateDTO dto, Long currentId) {
        // 记录已访问节点，兼顾当前更新及历史数据中已有的环。
        var visited = new HashSet<Long>();
        Long parentId = dto.getParentId();
        while (parentId != null && parentId != 0L) {
            // 直接引用自身、挂到后代或重复访问均会形成环。
            if (parentId.equals(currentId) || !visited.add(parentId)) {
                throw BusinessException.of(TagContentApiResultCode.CircularParent);
            }
            // 每一级都必须属于同一标签标题。
            var parent = lockNode(parentId);
            if (parent == null || !dto.getTitleCode().equals(parent.getTitleCode())) {
                throw BusinessException.of(TagContentApiResultCode.InvalidParent);
            }
            // 继续检查更高一级，直到顶级。
            parentId = parent.getParentId();
        }
    }

    /** 仅允许删除叶子或把叶子转移到其他标题。 */
    // SFunction 未标注泛型空值约束，方法引用仅用于解析列名。
    @SuppressWarnings("null")
    private void requireLeaves(List<Long> ids) {
        // 即使子节点停用也保留关联，禁止隐式级联删除。
        var child = mapper.selectOne(new LambdaQueryWrapper<TagContentEntity>()
                .in(TagContentEntity::getParentId, ids)
                .last("LIMIT 1 FOR UPDATE"));
        if (child != null) {
            throw BusinessException.of(TagContentApiResultCode.HasChildren);
        }
    }

    /** 单条删除复用批量删除的校验及行数检查。 */
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void delete(Long id) {
        // 拒绝空主键后在本事务中执行删除。
        if (id == null) {
            throw BusinessException.of(TagContentApiResultCode.IdNotFound);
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
            throw BusinessException.of(TagContentApiResultCode.InvalidInput);
        }
        // 批量核对当前租户的记录数量，重复主键只计算一次。
        var nodes = mapper.selectList(new LambdaQueryWrapper<TagContentEntity>()
                .in(TagContentEntity::getId, ids)
                .last("FOR UPDATE"));
        if (nodes.size() != ids.stream().distinct().count()) {
            throw BusinessException.of(TagContentApiResultCode.IdNotFound);
        }
        // 锁定目标后检查下级，避免并发新增造成孤立节点。
        requireLeaves(ids);
    }

    /** 仅允许将标签内容切换为启用或停用。 */
    @Override
    public void updateStatus(UpdateStatusDTO dto) {
        // 快捷开关不经过编辑表单，单独检查状态范围。
        if (dto.getStatus() == null || (dto.getStatus() != 0 && dto.getStatus() != 1)) {
            throw BusinessException.of(TagContentApiResultCode.InvalidInput);
        }
        // 确认记录存在后复用基类的单字段更新。
        requireCurrent(dto.getId());
        super.updateStatus(dto);
    }
}
