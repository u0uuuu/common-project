package com.g00d.api.sysbase.modules.permission.role.service.impl;

import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.permission.role.model.dto.SysRoleCreateDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.SysRoleDataScopeDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.SysRolePermissionDTO;
import com.g00d.api.sysbase.modules.permission.role.model.dto.SysRoleUpdateDTO;
import com.g00d.api.sysbase.modules.permission.role.model.entity.SysRoleEntity;
import com.g00d.api.sysbase.modules.permission.role.model.vo.SysRoleDataScopeVO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.SysRolePermissionVO;
import com.g00d.api.sysbase.modules.permission.role.model.vo.SysRoleVO;
import com.g00d.api.sysbase.modules.permission.role.model.query.SysRoleQuery;
import com.g00d.api.sysbase.modules.permission.role.mapper.SysRoleMapper;
import com.g00d.api.sysbase.modules.permission.role.service.ISysRoleService;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.g00d.api.sysbase.modules.permission.role.mapper.SysRoleDeptMapper;
import com.g00d.api.sysbase.modules.permission.role.mapper.SysRolePermissionMapper;
import com.g00d.api.sysbase.modules.permission.role.enums.SysRoleApiResultCode;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import java.util.List;
import java.util.Objects;
import java.util.Arrays;
import java.sql.Statement;
import org.apache.ibatis.executor.BatchResult;
import com.g00d.api.sysbase.modules.permission.role.model.entity.SysRoleDeptEntity;
import com.g00d.api.sysbase.modules.permission.role.model.entity.SysRolePermissionEntity;
import com.g00d.api.sysbase.modules.permission.module.mapper.SysModulePermissionMapper;
import com.g00d.api.sysbase.modules.system.dept.model.entity.SysDeptEntity;
import com.g00d.api.sysbase.modules.system.dept.mapper.SysDeptMapper;
import com.g00d.api.sysbase.modules.system.user.model.entity.SysUserRoleEntity;
import com.g00d.api.sysbase.modules.system.user.mapper.SysUserRoleMapper;

/**
 * 服务实现类-角色
 */

@Service
@AllArgsConstructor
public class SysRoleServiceImpl extends
        BaseService<SysRoleCreateDTO, SysRoleUpdateDTO, SysRoleVO, SysRoleQuery, SysRoleEntity, SysRoleMapper>
        implements ISysRoleService {

    private final SysRolePermissionMapper sysRolePermissionMapper;
    private final SysRoleDeptMapper sysRoleDeptMapper;
    private final SysModulePermissionMapper sysModulePermissionMapper;
    private final SysDeptMapper sysDeptMapper;
    private final SysUserRoleMapper sysUserRoleMapper;

    // =============================================================================================
    /**
     * 新增角色前，校验角色名称和编码是否唯一。
     *
     * @param createDTO 新增角色参数
     */
    @Override
    protected void beforeCreate(SysRoleCreateDTO createDTO) {
        // 1. 新增时不排除任何角色，执行唯一性校验。
        validateUnique(createDTO, null);
    }

    /**
     * 更新角色前，检查角色是否存在，并排除当前角色校验名称和编码。
     *
     * @param updateDTO 更新角色参数
     */
    @Override
    protected void beforeUpdate(SysRoleUpdateDTO updateDTO) {
        // 1. 检查角色ID及其对应记录是否存在，避免更新不存在的角色。
        if (updateDTO.getId() == null || mapper.selectById(updateDTO.getId()) == null) {
            throw BusinessException.of(SysRoleApiResultCode.IdNotFound);
        }

        // 2. 排除当前角色，执行唯一性校验。
        validateUnique(updateDTO, updateDTO.getId());
    }

    /**
     * 统一校验角色名称和编码是否唯一。
     *
     * @param dto       角色参数
     * @param excludeId 需要排除的角色ID，新增时传入null
     */
    private void validateUnique(SysRoleCreateDTO dto, Long excludeId) {
        // 1. 校验角色名称是否唯一。
        validateNameUnique(dto.getName(), excludeId);

        // 2. 校验角色编码是否唯一。
        validateCodeUnique(dto.getCode(), excludeId);
    }

    /**
     * 校验角色名称是否唯一，更新时排除指定角色。
     *
     * @param name      角色名称
     * @param excludeId 需要排除的角色ID，新增时传入null
     */
    @SuppressWarnings("null")
    private void validateNameUnique(String name, Long excludeId) {
        // 1. 查询是否存在相同名称的角色，指定排除ID时忽略该角色。
        boolean nameExists = mapper.exists(new LambdaQueryWrapper<SysRoleEntity>()
                .eq(SysRoleEntity::getName, name)
                .ne(excludeId != null, SysRoleEntity::getId, excludeId));

        // 2. 角色名称重复时，抛出对应的业务异常。
        if (nameExists) {
            throw BusinessException.of(SysRoleApiResultCode.NameAlreadyExists);
        }
    }

    /**
     * 校验角色编码是否唯一，更新时排除指定角色。
     *
     * @param code      角色编码
     * @param excludeId 需要排除的角色ID，新增时传入null
     */
    @SuppressWarnings("null")
    private void validateCodeUnique(String code, Long excludeId) {
        // 1. 查询是否存在相同编码的角色，指定排除ID时忽略该角色。
        boolean codeExists = mapper.exists(new LambdaQueryWrapper<SysRoleEntity>()
                .eq(SysRoleEntity::getCode, code)
                .ne(excludeId != null, SysRoleEntity::getId, excludeId));

        // 2. 角色编码重复时，抛出对应的业务异常。
        if (codeExists) {
            throw BusinessException.of(SysRoleApiResultCode.CodeAlreadyExists);
        }
    }

    /**
     * 查询角色已分配的权限，无关联时返回空列表。
     *
     * @param roleId 角色ID
     * @return 角色权限配置
     */
    @SuppressWarnings("null")
    @Override
    public SysRolePermissionVO queryPermissions(Long roleId) {
        // 1. 先校验角色在当前上下文中可访问，再读取不含租户字段的关联表。
        requireRole(roleId);

        // 2. 查询指定角色的权限关联，剔除无效空值并去重。
        List<Long> permissionIds = sysRolePermissionMapper.selectList(
                new LambdaQueryWrapper<SysRolePermissionEntity>()
                        .eq(SysRolePermissionEntity::getRoleId, roleId))
                .stream()
                .map(SysRolePermissionEntity::getPermissionId)
                .filter(Objects::nonNull).distinct().toList();

        // 3. 组装角色ID及权限ID列表并返回。
        return SysRolePermissionVO.builder()
                .roleId(roleId)
                .permissionIds(permissionIds)
                .build();
    }

    /**
     * 配置角色权限；权限列表为null时保留原关联，空列表时清空关联。
     *
     * @param dto 角色权限配置
     */
    @SuppressWarnings("null")
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void assignPermission(SysRolePermissionDTO dto) {
        // 1. 校验请求和角色，防止直接操作不可访问角色的关联。
        if (dto == null) {
            throw BusinessException.of(SysRoleApiResultCode.PermissionParamsRequired);
        }
        requireRole(dto.getRoleId());

        // 2. 未提交权限列表时保留原配置，不执行删除。
        if (dto.getPermissionIds() == null) {
            return;
        }

        // 3. 校验并去重权限ID，确认所有模块权限均存在且可访问。
        List<Long> permissionIds = normalizeIds(dto.getPermissionIds());
        if (!permissionIds.isEmpty()
                && sysModulePermissionMapper.selectByIds(permissionIds).size() != permissionIds.size()) {
            throw BusinessException.of(SysRoleApiResultCode.PermissionNotFound);
        }

        // 4. 删除当前角色原权限关联；空列表执行到此即可完成清空。
        sysRolePermissionMapper.delete(new LambdaQueryWrapper<SysRolePermissionEntity>()
                .eq(SysRolePermissionEntity::getRoleId, dto.getRoleId()));

        // 5. 空权限列表仅清空关联，不调用批量插入。
        if (permissionIds.isEmpty()) {
            return;
        }

        // 6. 将去重后的权限ID转换为关联实体，统一绑定当前角色。
        List<SysRolePermissionEntity> relations = permissionIds.stream()
                .map(permissionId -> new SysRolePermissionEntity(dto.getRoleId(), permissionId)).toList();

        // 7. 使用MyBatis-Plus批量插入，SQL执行异常由外层事务统一回滚。
        List<BatchResult> results = sysRolePermissionMapper.insert(relations);

        // 8. 核对每条写入结果，兼容驱动以SUCCESS_NO_INFO表示成功但不返回具体行数。
        long successfulRows = results.stream().flatMapToInt(result -> Arrays.stream(result.getUpdateCounts()))
                .filter(count -> count == 1 || count == Statement.SUCCESS_NO_INFO).count();
        if (successfulRows != relations.size()) {
            throw BusinessException.of(SysRoleApiResultCode.PermissionSaveFailed);
        }
    }

    /**
     * 查询角色的数据范围及可访问部门配置。
     *
     * @param roleId 角色ID
     * @return 角色数据范围配置
     */
    @SuppressWarnings("null")
    @Override
    public SysRoleDataScopeVO queryDataScope(Long roleId) {
        // 1. 校验角色存在且可访问，并读取角色主表中的数据范围。
        SysRoleEntity role = requireRole(roleId);

        // 2. 查询角色部门关联，剔除无效空值并去重。
        List<Long> deptIds = sysRoleDeptMapper.selectList(new LambdaQueryWrapper<SysRoleDeptEntity>()
                .eq(SysRoleDeptEntity::getRoleId, roleId)).stream()
                .map(SysRoleDeptEntity::getDeptId)
                .filter(Objects::nonNull).distinct().toList();

        // 3. 组装角色ID、数据范围和部门ID列表并返回。
        return SysRoleDataScopeVO.builder()
                .roleId(roleId)
                .dataScope(role.getDataScope())
                .deptIds(deptIds)
                .build();
    }

    /**
     * 更新角色数据范围；部门列表为null时保留原关联，空列表时清空关联。
     *
     * @param dto 角色数据范围配置
     */
    @SuppressWarnings("null")
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void updateDataScope(SysRoleDataScopeDTO dto) {
        // 1. 校验请求、角色以及必填的数据范围，禁止写入空白配置。
        if (dto == null) {
            throw BusinessException.of(SysRoleApiResultCode.DataScopeParamsRequired);
        }
        if (!StringUtils.hasText(dto.getDataScope())) {
            throw BusinessException.of(SysRoleApiResultCode.DataScopeRequired);
        }
        SysRoleEntity role = requireRole(dto.getRoleId());

        // 2. 校验并去重部门ID；批量确认部门存在、可访问且与角色属于同一租户。
        List<Long> deptIds = normalizeIds(dto.getDeptIds());
        if (!deptIds.isEmpty()) {
            List<SysDeptEntity> departments = sysDeptMapper.selectByIds(deptIds);
            // 2.1. 角色必须具有租户归属，才能建立同租户部门关联。
            if (role.getTenantId() == null) {
                throw BusinessException.of(SysRoleApiResultCode.TenantIdRequired);
            }
            // 2.2. 查询结果数量不足时，说明存在不存在或不可访问的部门。
            if (departments.size() != deptIds.size()) {
                throw BusinessException.of(SysRoleApiResultCode.DeptNotFound);
            }
            // 2.3. 即使平台管理员能够跨租户查询，也禁止建立跨租户部门关联。
            if (departments.stream().anyMatch(dept -> !role.getTenantId().equals(dept.getTenantId()))) {
                throw BusinessException.of(SysRoleApiResultCode.DeptTenantMismatch);
            }
        }

        // 3. 仅更新数据范围字段，避免覆盖角色的其他业务字段。
        SysRoleEntity update = new SysRoleEntity();
        update.setId(role.getId());
        update.setDataScope(dto.getDataScope());
        if (mapper.updateById(update) != 1) {
            throw BusinessException.of(SysRoleApiResultCode.DataScopeUpdateFailed);
        }

        // 4. 未提交部门列表时保留原关联，主表数据范围更新仍然生效。
        if (dto.getDeptIds() == null) {
            return;
        }

        // 5. 删除当前角色的原部门关联，支持通过空列表清空。
        sysRoleDeptMapper.delete(new LambdaQueryWrapper<SysRoleDeptEntity>()
                .eq(SysRoleDeptEntity::getRoleId, role.getId()));

        // 6. 空部门列表仅清空关联，不调用批量插入。
        if (deptIds.isEmpty()) {
            return;
        }

        // 7. 将去重后的部门ID转换为关联实体，统一绑定当前角色。
        List<SysRoleDeptEntity> relations = deptIds.stream()
                .map(deptId -> new SysRoleDeptEntity(role.getId(), deptId)).toList();

        // 8. 使用MyBatis-Plus批量插入，SQL执行异常由外层事务统一回滚主表和关联表修改。
        List<BatchResult> results = sysRoleDeptMapper.insert(relations);

        // 9. 核对每条写入结果，兼容驱动以SUCCESS_NO_INFO表示成功但不返回具体行数。
        long successfulRows = results.stream().flatMapToInt(result -> Arrays.stream(result.getUpdateCounts()))
                .filter(count -> count == 1 || count == Statement.SUCCESS_NO_INFO).count();
        if (successfulRows != relations.size()) {
            throw BusinessException.of(SysRoleApiResultCode.DeptSaveFailed);
        }
    }

    /**
     * 批量删除角色及权限、部门和用户关联，任一步失败时整体回滚。
     *
     * @param ids 角色ID列表，null或空列表时不执行删除
     */
    @SuppressWarnings("null")
    @Override
    @Transactional(rollbackFor = Exception.class)
    public void deleteBatch(List<Long> ids) {
        // 1. 校验并去重角色ID，空列表直接返回，避免生成无条件删除。
        List<Long> roleIds = normalizeIds(ids);
        if (roleIds.isEmpty()) {
            return;
        }

        // 2. 批量确认所有角色存在且可访问，禁止部分角色无效时继续删除关联。
        if (mapper.selectByIds(roleIds).size() != roleIds.size()) {
            throw BusinessException.of(SysRoleApiResultCode.IdNotFound);
        }

        // 3. 执行删除前扩展点，再删除角色主表并核对影响行数。
        beforeDelete(roleIds);
        if (mapper.deleteByIds(roleIds) != roleIds.size()) {
            throw BusinessException.of(SysRoleApiResultCode.DeleteFailed);
        }

        // 4. 清理角色权限关联，删除条件始终限制为本次角色ID集合。
        sysRolePermissionMapper.delete(new LambdaQueryWrapper<SysRolePermissionEntity>()
                .in(SysRolePermissionEntity::getRoleId, roleIds));

        // 5. 清理角色可访问部门关联。
        sysRoleDeptMapper.delete(new LambdaQueryWrapper<SysRoleDeptEntity>()
                .in(SysRoleDeptEntity::getRoleId, roleIds));

        // 6. 清理用户角色关联，避免用户继续持有已删除角色的关联记录。
        sysUserRoleMapper.delete(new LambdaQueryWrapper<SysUserRoleEntity>()
                .in(SysUserRoleEntity::getRoleId, roleIds));

        // 7. 所有删除操作完成后执行删除后扩展点。
        afterDelete(roleIds);
    }

    /**
     * 获取当前上下文可访问的角色，防止绕过主表直接操作关联表。
     *
     * @param roleId 角色ID
     * @return 角色实体
     */
    private SysRoleEntity requireRole(Long roleId) {
        // 1. 主键为空时不执行查询，其余情况通过主表查询应用现有拦截器。
        SysRoleEntity role = roleId == null ? null : mapper.selectById(roleId);

        // 2. 不存在或不可访问的角色统一返回角色不存在业务异常。
        if (role == null) {
            throw BusinessException.of(SysRoleApiResultCode.IdNotFound);
        }

        // 3. 返回角色供后续租户校验和配置查询使用。
        return role;
    }

    /**
     * 校验ID列表并按提交顺序去重，不修改原请求列表。
     *
     * @param ids 待处理ID列表
     * @return 去重后的有效ID列表，null返回空列表
     */
    private List<Long> normalizeIds(List<Long> ids) {
        // 1. 未提供列表时返回空列表，是否保留关联由调用方判断原字段。
        if (ids == null) {
            return List.of();
        }

        // 2. 拒绝空ID和非正数ID，防止写入非法关联或删除参数。
        if (ids.stream().anyMatch(id -> id == null || id <= 0)) {
            throw BusinessException.of(SysRoleApiResultCode.InvalidIdList);
        }

        // 3. 去重并返回新列表，确保后续行数校验与关联写入数量一致。
        return ids.stream().distinct().toList();
    }
    // =============================================================================================

}
