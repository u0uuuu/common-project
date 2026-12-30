package com.g00d.api.sysbase.modules.system.dict.title.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.conditions.update.LambdaUpdateWrapper;
import java.util.List;
import java.util.Objects;

import com.g00d.api.sysbase.modules.system.dict.content.model.entity.SysDictContentEntity;
import com.g00d.api.sysbase.modules.system.dict.content.mapper.SysDictContentMapper;
import com.g00d.api.sysbase.modules.system.dict.title.enums.SysDictTitleApiResultCode;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.system.dict.title.service.ISysDictTitleService;
import com.g00d.api.sysbase.modules.system.dict.title.model.dto.SysDictTitleCreateDTO;
import com.g00d.api.sysbase.modules.system.dict.title.model.dto.SysDictTitleUpdateDTO;
import com.g00d.api.sysbase.modules.system.dict.title.model.vo.SysDictTitleVO;
import com.g00d.api.sysbase.modules.system.dict.title.model.query.SysDictTitleQO;
import com.g00d.api.sysbase.modules.system.dict.title.model.entity.SysDictTitleEntity;
import com.g00d.api.sysbase.modules.system.dict.title.mapper.SysDictTitleMapper;
import lombok.AllArgsConstructor;

/**
 * 服务实现类-字典标题
 */

@Service
@AllArgsConstructor
public class SysDictTitleServiceImpl extends
        BaseService<SysDictTitleCreateDTO, SysDictTitleUpdateDTO, SysDictTitleVO, SysDictTitleQO, SysDictTitleEntity, SysDictTitleMapper>
        implements ISysDictTitleService {

    private final SysDictContentMapper sysDictContentMapper;

    /**
     * 更新字典标题，并在编码变化时同步更新租户插件限定范围内的字典内容。
     *
     * @param updateDTO 更新字典标题参数
     */
    @SuppressWarnings("null")
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void update(SysDictTitleUpdateDTO updateDTO) {
        // 1. 保留更新前校验，从原字典标题读取变更前的编码。
        beforeUpdate(updateDTO);
        SysDictTitleEntity oldDict = mapper.selectById(updateDTO.getId());
        if (oldDict == null) {
            throw BusinessException.of(SysDictTitleApiResultCode.IdNotFound);
        }

        // 2. 转换并更新字典标题，未更新到唯一记录时抛出异常回滚事务。
        SysDictTitleEntity entity = converter.convert(updateDTO, entityClass);
        if (mapper.updateById(entity) != 1) {
            throw new IllegalArgumentException("更新失败，影响行数与更新ID不一致");
        }

        // 3. 仅在提供新编码且编码改变时同步字典内容，空编码沿用基类的非空更新策略。
        if (entity.getCode() != null && !Objects.equals(oldDict.getCode(), entity.getCode())) {
            sysDictContentMapper.update(null, new LambdaUpdateWrapper<SysDictContentEntity>()
                    .eq(SysDictContentEntity::getDictCode, oldDict.getCode())
                    .set(SysDictContentEntity::getDictCode, entity.getCode()));
        }

        // 4. 关联数据同步完成后，执行更新后处理。
        afterUpdate(entity);
    }

    /**
     * 批量删除字典标题，并同步删除租户插件限定范围内对应编码的全部字典内容。
     *
     * @param ids 字典标题ID列表
     */
    @SuppressWarnings("null")
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void deleteBatch(List<Long> ids) {
        // 1. 拒绝空ID元素，空列表直接返回，避免生成无范围的删除条件。
        if (ids == null || ids.isEmpty()) {
            return;
        }
        if (ids.stream().anyMatch(Objects::isNull)) {
            throw BusinessException.of(SysDictTitleApiResultCode.IdNotFound);
        }

        // 2. 去重并执行删除前处理，查询当前可访问的字典标题及其关联信息。
        List<Long> distinctIds = ids.stream().distinct().toList();
        beforeDelete(distinctIds);
        List<SysDictTitleEntity> dictionaries = mapper.selectByIds(distinctIds);
        if (dictionaries.size() != distinctIds.size()) {
            throw BusinessException.of(SysDictTitleApiResultCode.IdNotFound);
        }

        // 3. 按查到的标题编码删除关联字典内容，租户范围由插件控制。
        for (SysDictTitleEntity dictionary : dictionaries) {
            sysDictContentMapper.delete(new LambdaQueryWrapper<SysDictContentEntity>()
                    .eq(SysDictContentEntity::getDictCode, dictionary.getCode()));
        }

        // 4. 删除字典标题并校验影响行数，失败时连同字典内容删除一起回滚。
        if (mapper.deleteByIds(distinctIds) != distinctIds.size()) {
            throw new IllegalArgumentException("删除失败，影响行数与删除ID列表不一致");
        }

        // 5. 字典标题与字典内容删除完成后，执行删除后处理。
        afterDelete(distinctIds);
    }

    /**
     * 新增字典标题前，校验名称和编码是否唯一。
     *
     * @param createDTO 新增字典标题参数
     */
    @Override
    protected void beforeCreate(SysDictTitleCreateDTO createDTO) {
        // 1. 新增时不排除任何记录，执行唯一性校验。
        validateUnique(createDTO, null);
    }

    /**
     * 更新字典标题前，检查记录是否存在，并排除当前记录校验名称和编码。
     *
     * @param updateDTO 更新字典标题参数
     */
    @Override
    protected void beforeUpdate(SysDictTitleUpdateDTO updateDTO) {
        // 1. 检查ID及其对应记录是否存在，避免更新不存在的字典标题。
        if (updateDTO.getId() == null || mapper.selectById(updateDTO.getId()) == null) {
            throw BusinessException.of(SysDictTitleApiResultCode.IdNotFound);
        }

        // 2. 排除当前记录，执行唯一性校验。
        validateUnique(updateDTO, updateDTO.getId());
    }

    /**
     * 统一校验字典标题名称和编码是否唯一。
     *
     * @param dto       字典标题参数
     * @param excludeId 需要排除的记录ID，新增时传入null
     */
    private void validateUnique(SysDictTitleCreateDTO dto, Long excludeId) {
        // 1. 校验名称是否唯一。
        validateNameUnique(dto.getName(), excludeId);

        // 2. 校验编码是否唯一。
        validateCodeUnique(dto.getCode(), excludeId);
    }

    /**
     * 校验字典标题名称是否唯一，更新时排除指定记录。
     *
     * @param name      字典标题名称
     * @param excludeId 需要排除的记录ID，新增时传入null
     */
    @SuppressWarnings("null")
    private void validateNameUnique(String name, Long excludeId) {
        // 1. 查询是否存在相同名称的字典标题，指定排除ID时忽略该记录。
        boolean nameExists = mapper.exists(new LambdaQueryWrapper<SysDictTitleEntity>()
                .eq(SysDictTitleEntity::getName, name)
                .ne(excludeId != null, SysDictTitleEntity::getId, excludeId));

        // 2. 字典标题名称重复时，抛出对应的业务异常。
        if (nameExists) {
            throw BusinessException.of(SysDictTitleApiResultCode.NameAlreadyExists);
        }
    }

    /**
     * 校验字典标题编码是否唯一，更新时排除指定记录。
     *
     * @param code      字典标题编码
     * @param excludeId 需要排除的记录ID，新增时传入null
     */
    @SuppressWarnings("null")
    private void validateCodeUnique(String code, Long excludeId) {
        // 1. 查询是否存在相同编码的字典标题，指定排除ID时忽略该记录。
        boolean codeExists = mapper.exists(new LambdaQueryWrapper<SysDictTitleEntity>()
                .eq(SysDictTitleEntity::getCode, code)
                .ne(excludeId != null, SysDictTitleEntity::getId, excludeId));

        // 2. 字典标题编码重复时，抛出对应的业务异常。
        if (codeExists) {
            throw BusinessException.of(SysDictTitleApiResultCode.CodeAlreadyExists);
        }
    }

}
