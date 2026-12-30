package com.g00d.api.sysbase.modules.system.dept.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.system.dept.model.dto.SysDeptCreateDTO;
import com.g00d.api.sysbase.modules.system.dept.model.dto.SysDeptUpdateDTO;
import com.g00d.api.sysbase.modules.system.dept.model.entity.SysDeptEntity;
import com.g00d.api.sysbase.modules.system.dept.model.vo.SysDeptVO;
import com.g00d.api.sysbase.modules.system.dept.mapper.SysDeptMapper;
import com.g00d.api.sysbase.modules.system.dept.model.query.SysDeptQuery;
import com.g00d.api.sysbase.modules.system.dept.enums.SysDeptApiResultCode;
import com.g00d.api.sysbase.modules.system.dept.service.ISysDeptService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

/**
 * 服务实现类-部门
 */

@Service
@AllArgsConstructor
public class SysDeptServiceImpl extends
        BaseService<SysDeptCreateDTO, SysDeptUpdateDTO, SysDeptVO, SysDeptQuery, SysDeptEntity, SysDeptMapper>
        implements ISysDeptService {

    /**
     * 新增部门前，校验部门编码是否唯一。
     *
     * @param createDTO 新增部门参数
     */
    @Override
    protected void beforeCreate(SysDeptCreateDTO createDTO) {
        // 1. 新增时不排除任何部门，校验部门编码是否唯一。
        validateUnique(createDTO, null);
    }

    /**
     * 更新部门前，校验部门是否存在，并排除当前部门检查编码是否唯一。
     *
     * @param updateDTO 更新部门参数
     */
    @Override
    protected void beforeUpdate(SysDeptUpdateDTO updateDTO) {
        // 1. 检查部门ID及其对应记录是否存在，避免更新不存在的部门。
        if (updateDTO.getId() == null || mapper.selectById(updateDTO.getId()) == null) {
            throw BusinessException.of(SysDeptApiResultCode.IdNotFound);
        }

        // 2. 排除当前部门，校验部门编码是否唯一。
        validateUnique(updateDTO, updateDTO.getId());
    }

    /**
     * 统一执行部门唯一性校验，更新时排除指定部门。
     *
     * @param dto       部门参数
     * @param excludeId 需要排除的部门ID，新增时传入null
     */
    private void validateUnique(SysDeptCreateDTO dto, Long excludeId) {
        // 1. 调用独立的编码校验函数，检查部门编码是否唯一。
        validateCodeUnique(dto.getCode(), excludeId);
    }

    /**
     * 校验部门编码是否唯一，更新时排除指定部门。
     *
     * @param code      部门编码
     * @param excludeId 需要排除的部门ID，新增时传入null
     */
    @SuppressWarnings("null")
    private void validateCodeUnique(String code, Long excludeId) {
        // 1. 查询是否存在相同编码的部门，指定排除ID时忽略该部门。
        boolean codeExists = mapper.exists(new LambdaQueryWrapper<SysDeptEntity>()
                .eq(SysDeptEntity::getCode, code)
                .ne(excludeId != null, SysDeptEntity::getId, excludeId));

        // 2. 部门编码重复时，抛出对应的业务异常。
        if (codeExists) {
            throw BusinessException.of(SysDeptApiResultCode.CodeAlreadyExists);
        }
    }
}
