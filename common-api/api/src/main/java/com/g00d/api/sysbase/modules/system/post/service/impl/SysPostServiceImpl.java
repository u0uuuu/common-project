package com.g00d.api.sysbase.modules.system.post.service.impl;

import org.springframework.stereotype.Service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.system.post.model.dto.SysPostCreateDTO;
import com.g00d.api.sysbase.modules.system.post.model.dto.SysPostUpdateDTO;
import com.g00d.api.sysbase.modules.system.post.model.entity.SysPostEntity;
import com.g00d.api.sysbase.modules.system.post.mapper.SysPostMapper;
import com.g00d.api.sysbase.modules.system.post.model.query.SysPostQuery;
import com.g00d.api.sysbase.modules.system.post.enums.SysPostApiResultCode;
import com.g00d.api.sysbase.modules.system.post.service.ISysPostService;
import com.g00d.api.sysbase.modules.system.post.model.vo.SysPostVO;
import lombok.AllArgsConstructor;

/**
 * 服务实现类-岗位
 */

@Service
@AllArgsConstructor
public class SysPostServiceImpl extends
        BaseService<SysPostCreateDTO, SysPostUpdateDTO, SysPostVO, SysPostQuery, SysPostEntity, SysPostMapper>
        implements ISysPostService {

    /**
     * 新增岗位前，校验岗位名称和岗位编码是否唯一。
     *
     * @param createDTO 新增岗位参数
     */
    @Override
    protected void beforeCreate(SysPostCreateDTO createDTO) {
        // 1. 新增时不排除任何岗位，校验岗位名称和编码是否唯一。
        validateUnique(createDTO, null);
    }

    /**
     * 更新岗位前，校验岗位是否存在，并排除当前岗位检查名称和编码是否唯一。
     *
     * @param updateDTO 更新岗位参数
     */
    @Override
    protected void beforeUpdate(SysPostUpdateDTO updateDTO) {
        // 1. 检查岗位ID及其对应记录是否存在，避免更新不存在的岗位。
        if (updateDTO.getId() == null || mapper.selectById(updateDTO.getId()) == null) {
            throw BusinessException.of(SysPostApiResultCode.IdNotFound);
        }

        // 2. 排除当前岗位，校验岗位名称和编码是否唯一。
        validateUnique(updateDTO, updateDTO.getId());
    }

    /**
     * 校验岗位名称和岗位编码是否唯一，更新时排除指定岗位。
     *
     * @param dto       岗位参数
     * @param excludeId 需要排除的岗位ID，新增时传入null
     */
    private void validateUnique(SysPostCreateDTO dto, Long excludeId) {
        // 1. 校验岗位名称是否唯一。
        validateNameUnique(dto.getName(), excludeId);

        // 2. 校验岗位编码是否唯一。
        validateCodeUnique(dto.getCode(), excludeId);
    }

    /**
     * 校验岗位名称是否唯一，更新时排除指定岗位。
     *
     * @param name      岗位名称
     * @param excludeId 需要排除的岗位ID，新增时传入null
     */
    @SuppressWarnings("null")
    private void validateNameUnique(String name, Long excludeId) {
        // 1. 查询是否存在相同名称的岗位，指定排除ID时忽略该岗位。
        boolean nameExists = mapper.exists(new LambdaQueryWrapper<SysPostEntity>()
                .eq(SysPostEntity::getName, name)
                .ne(excludeId != null, SysPostEntity::getId, excludeId));

        // 2. 岗位名称重复时，抛出对应的业务异常。
        if (nameExists) {
            throw BusinessException.of(SysPostApiResultCode.NameAlreadyExists);
        }
    }

    /**
     * 校验岗位编码是否唯一，更新时排除指定岗位。
     *
     * @param code      岗位编码
     * @param excludeId 需要排除的岗位ID，新增时传入null
     */
    @SuppressWarnings("null")
    private void validateCodeUnique(String code, Long excludeId) {
        // 1. 查询是否存在相同编码的岗位，指定排除ID时忽略该岗位。
        boolean codeExists = mapper.exists(new LambdaQueryWrapper<SysPostEntity>()
                .eq(SysPostEntity::getCode, code)
                .ne(excludeId != null, SysPostEntity::getId, excludeId));

        // 2. 岗位编码重复时，抛出对应的业务异常。
        if (codeExists) {
            throw BusinessException.of(SysPostApiResultCode.CodeAlreadyExists);
        }
    }

}
