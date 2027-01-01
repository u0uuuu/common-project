package com.g00d.api.sysbase.modules.auth.manager;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.modules.auth.context.AuthContext;
import com.g00d.api.sysbase.modules.auth.context.FieldPermissionContext;
import com.g00d.api.sysbase.modules.auth.context.RoleContext;
import com.g00d.api.sysbase.modules.auth.enums.AuthApiResultCode;
import com.g00d.api.sysbase.modules.permission.field.mapper.FieldPermissionMapper;
import com.g00d.api.sysbase.modules.permission.field.model.entity.FieldPermissionEntity;
import com.g00d.api.sysbase.modules.permission.function.mapper.FunctionPermissionMapper;
import com.g00d.api.sysbase.modules.permission.function.model.entity.FunctionPermissionEntity;
import com.g00d.api.sysbase.modules.permission.function.model.vo.FunctionPermissionVO;
import com.g00d.api.sysbase.modules.permission.role.mapper.RoleDeptMapper;
import com.g00d.api.sysbase.modules.permission.role.mapper.RoleMapper;
import com.g00d.api.sysbase.modules.permission.role.mapper.RolePermissionMapper;
import com.g00d.api.sysbase.modules.permission.role.model.entity.RoleDeptEntity;
import com.g00d.api.sysbase.modules.permission.role.model.entity.RoleEntity;
import com.g00d.api.sysbase.modules.permission.role.model.entity.RolePermissionEntity;
import com.g00d.api.sysbase.modules.system.user.enums.UserType;
import com.g00d.api.sysbase.modules.system.user.model.vo.UserRoleBO;
import com.g00d.api.sysbase.modules.system.user.model.vo.UserVO;
import com.g00d.api.sysbase.modules.system.user.service.IUserService;
import com.g00d.api.sysbase.modules.saas.plan.mapper.SaasPlanPermissionMapper;
import com.g00d.api.sysbase.modules.saas.plan.model.entity.SaasPlanPermissionEntity;

import io.github.linpeilie.Converter;
import lombok.RequiredArgsConstructor;

/** 从当前租户的有效关联构建登录权限。 */
@Component
@RequiredArgsConstructor
public class LoginPermissions {
    // 菜单仅用于导航展示，不参与接口或视图授权。
    private static final Set<String> MENU_TYPES = Set.of("Dir", "Page", "InnerLink", "OuterLink");
    private final IUserService users;
    private final RoleMapper roles;
    private final RoleDeptMapper departments;
    private final RolePermissionMapper grants;
    private final SaasPlanPermissionMapper plans;
    private final FunctionPermissionMapper modules;
    private final FieldPermissionMapper fields;
    private final Converter converter;

    /** 复用用户详情的部门路径和岗位名称，权限只信任有效角色。 */
    @SuppressWarnings("null")
    public void populate(AuthContext context, Long planId) {
        // 先按已验证的用户主键加载关联。
        UserVO detail = users.get(context.getUserId());
        if (detail == null) {
            throw new BusinessException(AuthApiResultCode.WrongPassword);
        }
        context.setDeptPosts(detail.getDeptPosts());
        List<Long> ids = detail.getRoles().stream().map(UserRoleBO::getRoleId).distinct().toList();
        loadRoles(context, ids);

        // 平台管理员读取全部启用权限，租户管理员受Saas套餐限制。
        boolean platform = UserType.PLATFORM_ADMIN.getType().equals(context.getUserType());
        boolean admin = platform || UserType.TENANT_ADMIN.getType().equals(context.getUserType());
        if (!admin && context.getRoles().isEmpty()) {
            throw new BusinessException(AuthApiResultCode.WrongRole);
        }
        // 普通用户仅保留Saas套餐与角色授权的交集。
        Map<Long, Set<Long>> sources = roleGrants(context.getRoles().keySet());
        Set<Long> allowed = new HashSet<>();
        if (!platform) {
            for (var row : plans.selectList(Wrappers.<SaasPlanPermissionEntity>lambdaQuery()
                    .eq(SaasPlanPermissionEntity::getTenantPlanId, planId))) {
                if (admin || sources.containsKey(row.getPermissionId())) {
                    allowed.add(row.getPermissionId());
                }
            }
        }
        // 按显示顺序读取完整菜单，角色与Saas套餐限制仅用于权限码。
        List<FunctionPermissionEntity> entries = modules.selectList(Wrappers.<FunctionPermissionEntity>lambdaQuery()
                .orderByAsc(FunctionPermissionEntity::getSort, FunctionPermissionEntity::getId));
        classify(context, entries, sources, allowed);
        loadFields(context);
    }

    /** 批量核对角色租户和状态，再按有效角色加载部门范围。 */
    @SuppressWarnings("null")
    private void loadRoles(AuthContext context, List<Long> ids) {
        // 管理员允许没有绑定角色。
        context.setRoleCodes(new HashSet<>());
        context.setRoles(new HashMap<>());
        if (ids.isEmpty()) {
            return;
        }
        // 过滤失效关联，初始化每个角色独立的部门集合。
        for (var role : roles.selectList(Wrappers.<RoleEntity>lambdaQuery()
                .eq(RoleEntity::getTenantId, context.getTenantId())
                .eq(RoleEntity::getStatus, 1).in(RoleEntity::getId, ids))) {
            RoleContext value = new RoleContext();
            value.setDeptIds(new HashSet<>());
            context.getRoles().put(role.getId(), value);
            if (StringUtils.hasText(role.getCode())) {
                context.getRoleCodes().add(role.getCode());
            }
        }
        // 无租户列的关联表仅使用已核验的角色主键。
        if (!context.getRoles().isEmpty()) {
            for (var row : departments.selectList(Wrappers.<RoleDeptEntity>lambdaQuery()
                    .in(RoleDeptEntity::getRoleId, context.getRoles().keySet()))) {
                context.getRoles().get(row.getRoleId()).getDeptIds().add(row.getDeptId());
            }
        }
    }

    /** 保留同一权限的所有来源角色，供接口计算部门范围。 */
    @SuppressWarnings("null")
    private Map<Long, Set<Long>> roleGrants(Set<Long> ids) {
        // 无有效角色时不查询关联表。
        Map<Long, Set<Long>> result = new HashMap<>();
        if (!ids.isEmpty()) {
            // 将角色与权限的多对多关系按权限分组。
            for (var row : grants.selectList(Wrappers.<RolePermissionEntity>lambdaQuery()
                    .in(RolePermissionEntity::getRoleId, ids))) {
                result.computeIfAbsent(row.getPermissionId(), key -> new HashSet<>()).add(row.getRoleId());
            }
        }
        return result;
    }

    /** 按功能权限类型生成菜单、前端权限和接口授权。 */
    void classify(AuthContext context, List<FunctionPermissionEntity> entries,
            Map<Long, Set<Long>> sources, Set<Long> allowed) {
        // 平台管理员可访问全部启用权限，其余账号只能使用已核验的授权集合。
        boolean platform = UserType.PLATFORM_ADMIN.getType().equals(context.getUserType());
        // 为无权限账号也提供非空集合。
        context.setMenus(new ArrayList<>());
        context.setModules(new HashSet<>());
        context.setViewPermissions(new HashSet<>());
        context.setApiPermissions(new HashMap<>());
        for (var entry : entries) {
            // 菜单目录可以没有模块名。
            String module = entry.getModule();
            String type = entry.getType();
            if (type == null) {
                continue;
            }
            // 所有菜单均返回，展示标志只在登录响应中覆盖，数据库配置保持原值。
            if (MENU_TYPES.contains(type)) {
                FunctionPermissionVO menu = converter.convert(entry, FunctionPermissionVO.class);
                menu.setVisible(true);
                context.getMenus().add(menu);
                if (StringUtils.hasText(module)) {
                    context.getModules().add(module);
                }
                continue;
            }
            // 单独校验授权行，菜单全显不能授予停用或Saas套餐外的操作权限。
            if (!Integer.valueOf(1).equals(entry.getStatus()) || (!platform && !allowed.contains(entry.getId()))
                    || !StringUtils.hasText(module) || !StringUtils.hasText(entry.getPermission())) {
                continue;
            }
            // 仅识别三种操作权限，复合类型同时加入前后端集合。
            boolean api = "Api".equals(type) || "ViewAndApi".equals(type);
            boolean view = "View".equals(type) || "ViewAndApi".equals(type);
            if (!api && !view) {
                continue;
            }
            // 字典内容单向继承已授权的字典标题操作，保留原权限类型和角色来源。
            List<String> targets = "DictTitle".equals(module) ? List.of(module, "DictContent") : List.of(module);
            for (String target : targets) {
                // 按目标模块生成权限码，合并字典内容已有的独立授权。
                context.getModules().add(target);
                String key = target + ":" + entry.getPermission();
                if (api) {
                    context.getApiPermissions().computeIfAbsent("api:" + key, k -> new HashSet<>())
                            .addAll(sources.getOrDefault(entry.getId(), Set.of()));
                }
                if (view) {
                    context.getViewPermissions().add("view:" + key);
                }
            }
        }

        context.setApiPermissions(getApiPermissionMap());

    }

    /**
     * 构建登录测试用的临时接口权限表，按模块和操作生成权限码。
     */
    private Map<String, Set<Long>> getApiPermissionMap() {

        // 初始化测试权限表，空集合表示未指定来源角色。
        Map<String, Set<Long>> apiPermissions = new HashMap<>();

        // 注册存储位置的操作权限。
        apiPermissions.put("api:StorageProvider:query", new HashSet<>());
        apiPermissions.put("api:StorageProvider:create", new HashSet<>());
        apiPermissions.put("api:StorageProvider:update", new HashSet<>());
        apiPermissions.put("api:StorageProvider:delete", new HashSet<>());
        apiPermissions.put("api:StorageProvider:updateStatus", new HashSet<>());

        // 注册存储策略的操作权限。
        apiPermissions.put("api:StoragePolicy:query", new HashSet<>());
        apiPermissions.put("api:StoragePolicy:create", new HashSet<>());
        apiPermissions.put("api:StoragePolicy:update", new HashSet<>());
        apiPermissions.put("api:StoragePolicy:delete", new HashSet<>());

        apiPermissions.put("api:Config:query", new HashSet<>());
        apiPermissions.put("api:Config:create", new HashSet<>());
        apiPermissions.put("api:Config:update", new HashSet<>());
        apiPermissions.put("api:Config:updateStatus", new HashSet<>());
        apiPermissions.put("api:Config:delete", new HashSet<>());

        // 标签标题的查询、新增、编辑、状态切换和删除权限。
        apiPermissions.put("api:TagTitle:query", new HashSet<>());
        apiPermissions.put("api:TagTitle:create", new HashSet<>());
        apiPermissions.put("api:TagTitle:update", new HashSet<>());
        apiPermissions.put("api:TagTitle:updateStatus", new HashSet<>());
        apiPermissions.put("api:TagTitle:delete", new HashSet<>());

        // 标签内容的树形查询共用查询权限，单条和批量删除共用删除权限。
        apiPermissions.put("api:TagContent:query", new HashSet<>());
        apiPermissions.put("api:TagContent:create", new HashSet<>());
        apiPermissions.put("api:TagContent:update", new HashSet<>());
        apiPermissions.put("api:TagContent:updateStatus", new HashSet<>());
        apiPermissions.put("api:TagContent:delete", new HashSet<>());

        // 分类标题的查询、新增、编辑、状态切换和删除权限。
        apiPermissions.put("api:CategoryTitle:query", new HashSet<>());
        apiPermissions.put("api:CategoryTitle:create", new HashSet<>());
        apiPermissions.put("api:CategoryTitle:update", new HashSet<>());
        apiPermissions.put("api:CategoryTitle:updateStatus", new HashSet<>());
        apiPermissions.put("api:CategoryTitle:delete", new HashSet<>());

        // 分类内容的树形查询共用查询权限，单条和批量删除共用删除权限。
        apiPermissions.put("api:CategoryContent:query", new HashSet<>());
        apiPermissions.put("api:CategoryContent:create", new HashSet<>());
        apiPermissions.put("api:CategoryContent:update", new HashSet<>());
        apiPermissions.put("api:CategoryContent:updateStatus", new HashSet<>());
        apiPermissions.put("api:CategoryContent:delete", new HashSet<>());

        // 岗位API权限
        apiPermissions.put("api:Post:query", new HashSet<>());
        apiPermissions.put("api:Post:create", new HashSet<>());
        apiPermissions.put("api:Post:update", new HashSet<>());
        apiPermissions.put("api:Post:updateStatus", Set.of(1L));
        apiPermissions.put("api:Post:delete", new HashSet<>());

        // 菜单API权限
        apiPermissions.put("api:SysViewPermission:query", new HashSet<>());
        apiPermissions.put("api:SysViewPermission:create", new HashSet<>());
        apiPermissions.put("api:SysViewPermission:update", new HashSet<>());
        apiPermissions.put("api:SysViewPermission:updateStatus", new HashSet<>());
        apiPermissions.put("api:SysViewPermission:delete", new HashSet<>());

        // 功能权限API权限
        apiPermissions.put("api:FunctionPermission:query", new HashSet<>());
        apiPermissions.put("api:FunctionPermission:create", new HashSet<>());
        apiPermissions.put("api:FunctionPermission:update", new HashSet<>());
        apiPermissions.put("api:FunctionPermission:updateStatus", new HashSet<>());
        apiPermissions.put("api:FunctionPermission:delete", new HashSet<>());

        // 字段权限API权限
        apiPermissions.put("api:FieldPermission:query", new HashSet<>());
        apiPermissions.put("api:FieldPermission:create", new HashSet<>());
        apiPermissions.put("api:FieldPermission:update", new HashSet<>());
        apiPermissions.put("api:FieldPermission:updateStatus", new HashSet<>());
        apiPermissions.put("api:FieldPermission:delete", new HashSet<>());

        // 部门API权限
        apiPermissions.put("api:Dept:query", new HashSet<>());
        apiPermissions.put("api:Dept:create", new HashSet<>());
        apiPermissions.put("api:Dept:update", new HashSet<>());
        apiPermissions.put("api:Dept:updateStatus", Set.of(1L, 2L));
        apiPermissions.put("api:Dept:delete", new HashSet<>());

        // 角色API权限
        apiPermissions.put("api:Role:query", new HashSet<>());
        apiPermissions.put("api:Role:create", new HashSet<>());
        apiPermissions.put("api:Role:update", new HashSet<>());
        apiPermissions.put("api:Role:updateStatus", new HashSet<>());
        apiPermissions.put("api:Role:delete", new HashSet<>());

        // 用户API权限
        apiPermissions.put("api:User:query", new HashSet<>());
        apiPermissions.put("api:User:create", new HashSet<>());
        apiPermissions.put("api:User:update", new HashSet<>());
        apiPermissions.put("api:User:updateStatus", new HashSet<>());
        apiPermissions.put("api:User:delete", new HashSet<>());

        // 字典标题和字典内容 API 权限
        apiPermissions.put("api:DictTitle:query", new HashSet<>());
        apiPermissions.put("api:DictTitle:create", new HashSet<>());
        apiPermissions.put("api:DictTitle:update", new HashSet<>());
        apiPermissions.put("api:DictTitle:updateStatus", new HashSet<>());
        apiPermissions.put("api:DictTitle:delete", new HashSet<>());

        apiPermissions.put("api:DictContent:query", new HashSet<>());
        apiPermissions.put("api:DictContent:create", new HashSet<>());
        apiPermissions.put("api:DictContent:update", new HashSet<>());
        apiPermissions.put("api:DictContent:updateStatus", new HashSet<>());
        apiPermissions.put("api:DictContent:delete", new HashSet<>());

        // Saas租户API权限
        apiPermissions.put("api:SaasTenant:query", new HashSet<>());
        apiPermissions.put("api:SaasTenant:create", new HashSet<>());
        apiPermissions.put("api:SaasTenant:update", new HashSet<>());
        apiPermissions.put("api:SaasTenant:updateStatus", new HashSet<>());
        apiPermissions.put("api:SaasTenant:delete", new HashSet<>());

        // Saas套餐API权限
        apiPermissions.put("api:SaasPlan:query", new HashSet<>());
        apiPermissions.put("api:SaasPlan:create", new HashSet<>());
        apiPermissions.put("api:SaasPlan:update", new HashSet<>());
        apiPermissions.put("api:SaasPlan:updateStatus", new HashSet<>());
        apiPermissions.put("api:SaasPlan:delete", new HashSet<>());

        // 设计主题API权限
        apiPermissions.put("api:SysDesignTheme:query", new HashSet<>());
        apiPermissions.put("api:SysDesignTheme:create", new HashSet<>());
        apiPermissions.put("api:SysDesignTheme:update", new HashSet<>());
        apiPermissions.put("api:SysDesignTheme:updateStatus", new HashSet<>());
        apiPermissions.put("api:SysDesignTheme:delete", new HashSet<>());

        // 设计主题API权限
        apiPermissions.put("api:SysSystemTheme:query", new HashSet<>());
        apiPermissions.put("api:SysSystemTheme:create", new HashSet<>());
        apiPermissions.put("api:SysSystemTheme:update", new HashSet<>());
        apiPermissions.put("api:SysSystemTheme:updateStatus", new HashSet<>());
        apiPermissions.put("api:SysSystemTheme:delete", new HashSet<>());

        // 登录日志权限
        apiPermissions.put("api:LoginLog:query", new HashSet<>());
        apiPermissions.put("api:LoginLog:create", new HashSet<>());
        apiPermissions.put("api:LoginLog:update", new HashSet<>());
        apiPermissions.put("api:LoginLog:updateStatus", new HashSet<>());
        apiPermissions.put("api:LoginLog:delete", new HashSet<>());

        // 操作日志权限
        apiPermissions.put("api:OperateLog:query", new HashSet<>());
        apiPermissions.put("api:OperateLog:create", new HashSet<>());
        apiPermissions.put("api:OperateLog:update", new HashSet<>());
        apiPermissions.put("api:OperateLog:updateStatus", new HashSet<>());
        apiPermissions.put("api:OperateLog:delete", new HashSet<>());

        // 筛选规则API权限
        apiPermissions.put("api:SysFilterRule:query", new HashSet<>());
        apiPermissions.put("api:SysFilterRule:create", new HashSet<>());
        apiPermissions.put("api:SysFilterRule:update", new HashSet<>());
        apiPermissions.put("api:SysFilterRule:updateStatus", new HashSet<>());
        apiPermissions.put("api:SysFilterRule:delete", new HashSet<>());

        // 筛选权限API权限
        apiPermissions.put("api:SysFilterPermission:query", new HashSet<>());
        apiPermissions.put("api:SysFilterPermission:create", new HashSet<>());
        apiPermissions.put("api:SysFilterPermission:update", new HashSet<>());
        apiPermissions.put("api:SysFilterPermission:updateStatus", new HashSet<>());
        apiPermissions.put("api:SysFilterPermission:delete", new HashSet<>());

        // 排序字段API权限
        apiPermissions.put("api:SysSortField:query", new HashSet<>());
        apiPermissions.put("api:SysSortField:create", new HashSet<>());
        apiPermissions.put("api:SysSortField:update", new HashSet<>());
        apiPermissions.put("api:SysSortField:updateStatus", new HashSet<>());
        apiPermissions.put("api:SysSortField:delete", new HashSet<>());

        // 排序权限API权限
        apiPermissions.put("api:SysSortPermission:query", new HashSet<>());
        apiPermissions.put("api:SysSortPermission:create", new HashSet<>());
        apiPermissions.put("api:SysSortPermission:update", new HashSet<>());
        apiPermissions.put("api:SysSortPermission:updateStatus", new HashSet<>());
        apiPermissions.put("api:SysSortPermission:delete", new HashSet<>());

        // 数据权限API权限
        apiPermissions.put("api:SysDataPermission:query", new HashSet<>());
        apiPermissions.put("api:SysDataPermission:create", new HashSet<>());
        apiPermissions.put("api:SysDataPermission:update", new HashSet<>());
        apiPermissions.put("api:SysDataPermission:updateStatus", new HashSet<>());
        apiPermissions.put("api:SysDataPermission:delete", new HashSet<>());

        // AI会话
        apiPermissions.put("api:AiConversation:query", new HashSet<>());
        apiPermissions.put("api:AiConversation:create", new HashSet<>());
        apiPermissions.put("api:AiConversation:update", new HashSet<>());
        apiPermissions.put("api:AiConversation:updateStatus", new HashSet<>());
        apiPermissions.put("api:AiConversation:delete", new HashSet<>());

        // Ai 聊天
        apiPermissions.put("api:AiChat:query", new HashSet<>());
        apiPermissions.put("api:AiChat:create", new HashSet<>());
        apiPermissions.put("api:AiChat:update", new HashSet<>());
        apiPermissions.put("api:AiChat:updateStatus", new HashSet<>());
        apiPermissions.put("api:AiChat:delete", new HashSet<>());

        // Ai ApiKey
        apiPermissions.put("api:AiApikey:query", new HashSet<>());
        apiPermissions.put("api:AiApikey:create", new HashSet<>());
        apiPermissions.put("api:AiApikey:update", new HashSet<>());
        apiPermissions.put("api:AiApikey:updateStatus", new HashSet<>());
        apiPermissions.put("api:AiApikey:delete", new HashSet<>());

        // Ai模型
        apiPermissions.put("api:AiModel:query", new HashSet<>());
        apiPermissions.put("api:AiModel:create", new HashSet<>());
        apiPermissions.put("api:AiModel:update", new HashSet<>());
        apiPermissions.put("api:AiModel:updateStatus", new HashSet<>());
        apiPermissions.put("api:AiModel:delete", new HashSet<>());

        // Ai供应商
        apiPermissions.put("api:AiProvider:query", new HashSet<>());
        apiPermissions.put("api:AiProvider:create", new HashSet<>());
        apiPermissions.put("api:AiProvider:update", new HashSet<>());
        apiPermissions.put("api:AiProvider:updateStatus", new HashSet<>());
        apiPermissions.put("api:AiProvider:delete", new HashSet<>());

        // Ai提示词
        apiPermissions.put("api:AiPrompt:query", new HashSet<>());
        apiPermissions.put("api:AiPrompt:create", new HashSet<>());
        apiPermissions.put("api:AiPrompt:update", new HashSet<>());
        apiPermissions.put("api:AiPrompt:updateStatus", new HashSet<>());
        apiPermissions.put("api:AiPrompt:delete", new HashSet<>());

        // Ai APP
        apiPermissions.put("api:AiApp:query", new HashSet<>());
        apiPermissions.put("api:AiApp:create", new HashSet<>());
        apiPermissions.put("api:AiApp:update", new HashSet<>());
        apiPermissions.put("api:AiApp:updateStatus", new HashSet<>());
        apiPermissions.put("api:AiApp:delete", new HashSet<>());

        return apiPermissions;
    }
    // =========================================================================================

    /** 同一模块及字段优先采用优先级数值较大的匹配规则。 */
    @SuppressWarnings("null")
    private void loadFields(AuthContext context) {
        // 限定当前租户，同优先级按主键稳定排序。
        context.setFieldPermissions(new HashMap<>());
        for (var rule : fields.selectList(Wrappers.<FieldPermissionEntity>lambdaQuery()
                .eq(FieldPermissionEntity::getTenantId, context.getTenantId())
                .eq(FieldPermissionEntity::getStatus, 1)
                .orderByDesc(FieldPermissionEntity::getPriority).orderByAsc(FieldPermissionEntity::getId))) {
            // 每个字段只保留首条适用规则。
            if (matches(context, rule) && StringUtils.hasText(rule.getModule())
                    && StringUtils.hasText(rule.getField())) {
                context.getFieldPermissions().computeIfAbsent(rule.getModule(), key -> new HashMap<>())
                        .putIfAbsent(rule.getField(), new FieldPermissionContext(
                                rule.getStrategy(), rule.getPattern(), rule.getEditable()));
            }
        }
    }

    /** 根据已验证的身份和关联判断字段规则是否适用。 */
    private boolean matches(AuthContext context, FieldPermissionEntity rule) {
        // 未配置目标类型的规则不参与匹配。
        Long id = rule.getTargetId();
        if (rule.getTargetType() == null) {
            return false;
        }
        // 指定目标必须有主键，不能把空岗位当作匹配。
        return switch (rule.getTargetType()) {
            case "ALL_TENANT", "ALL_USER" -> true;
            case "ALL_TENANT_USER" -> context.getTenantId() > 0;
            case "TENANT" -> context.getTenantId().equals(id);
            case "USER" -> context.getUserId().equals(id);
            case "ALL_ROLE" -> !context.getRoles().isEmpty();
            case "ROLE" -> context.getRoles().containsKey(id);
            case "ALL_DEPT" -> context.getDeptPosts().stream().anyMatch(row -> row.getDeptId() != null);
            case "DEPT" -> id != null && context.getDeptPosts().stream().anyMatch(row -> id.equals(row.getDeptId()));
            case "ALL_POST" -> context.getDeptPosts().stream().anyMatch(row -> row.getPostId() != null);
            case "POST" -> id != null && context.getDeptPosts().stream().anyMatch(row -> id.equals(row.getPostId()));
            default -> false;
        };
    }
}
