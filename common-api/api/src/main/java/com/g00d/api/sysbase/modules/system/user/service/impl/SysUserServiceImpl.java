package com.g00d.api.sysbase.modules.system.user.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.system.user.model.dto.SysUserCreateDTO;
import com.g00d.api.sysbase.modules.system.user.model.dto.SysUserUpdateDTO;
import com.g00d.api.sysbase.modules.system.user.model.entity.SysUserEntity;
import com.g00d.api.sysbase.modules.system.user.model.vo.SysUserVO;
import com.g00d.api.sysbase.modules.system.user.model.query.SysUserQO;
import com.g00d.api.sysbase.modules.system.user.mapper.SysUserMapper;
import com.g00d.api.sysbase.modules.system.user.service.ISysUserService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.baomidou.mybatisplus.core.toolkit.support.SFunction;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.modules.system.user.model.entity.SysUserRoleEntity;
import com.g00d.api.sysbase.modules.system.user.model.entity.SysUserDeptPostEntity;
import com.g00d.api.sysbase.modules.system.user.mapper.SysUserRoleMapper;
import com.g00d.api.sysbase.modules.system.user.mapper.SysUserDeptPostMapper;
import com.g00d.api.sysbase.modules.system.user.enums.SysUserApiResultCode;
import com.g00d.api.sysbase.modules.system.user.model.vo.SysUserRoleBO;
import com.g00d.api.sysbase.modules.system.user.model.vo.SysUserDeptPostBO;
import com.g00d.api.sysbase.modules.system.user.enums.SysUserType;
import com.g00d.api.sysbase.modules.permission.role.model.entity.SysRoleEntity;
import com.g00d.api.sysbase.modules.permission.role.mapper.SysRoleMapper;
import com.g00d.api.sysbase.modules.system.dept.model.entity.SysDeptEntity;
import com.g00d.api.sysbase.modules.system.dept.mapper.SysDeptMapper;
import com.g00d.api.sysbase.modules.system.post.model.entity.SysPostEntity;
import com.g00d.api.sysbase.modules.system.post.mapper.SysPostMapper;
import java.time.LocalDateTime;
import com.g00d.api.sysbase.modules.system.user.UserPassword;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * 服务实现类-用户
 */

@Service
@AllArgsConstructor
public class SysUserServiceImpl extends
                BaseService<SysUserCreateDTO, SysUserUpdateDTO, SysUserVO, SysUserQO, SysUserEntity, SysUserMapper>
                implements ISysUserService {

        private final SysUserDeptPostMapper sysUserDeptPostMapper;
        private final SysUserRoleMapper sysUserRoleMapper;
        private final SysRoleMapper sysRoleMapper;
        private final SysDeptMapper sysDeptMapper;
        private final SysPostMapper sysPostMapper;

        /** 构建用户查询条件，角色与部门岗位条件取交集。 */
        @SuppressWarnings("null")
        @Override
        public LambdaQueryWrapper<SysUserEntity> buildQueryWrapper(SysUserQO query) {
                // 初始化条件；未提供查询对象时按主键稳定排序。
                LambdaQueryWrapper<SysUserEntity> wrapper = Wrappers.lambdaQuery();
                if (query == null) {
                        return wrapper.orderByAsc(SysUserEntity::getId);
                }
                // 主表字段使用 Lambda 参数绑定，文本检索忽略空白输入。
                wrapper.eq(query.getId() != null, SysUserEntity::getId, query.getId())
                                .like(StringUtils.hasText(query.getUsername()), SysUserEntity::getUsername,
                                                query.getUsername())
                                .like(StringUtils.hasText(query.getNickname()), SysUserEntity::getNickname,
                                                query.getNickname())
                                .eq(StringUtils.hasText(query.getAvatar()), SysUserEntity::getAvatar, query.getAvatar())
                                .eq(query.getSex() != null, SysUserEntity::getSex, query.getSex())
                                .like(StringUtils.hasText(query.getMail()), SysUserEntity::getMail, query.getMail())
                                .like(StringUtils.hasText(query.getMobile()), SysUserEntity::getMobile,
                                                query.getMobile())
                                .eq(query.getBirthday() != null, SysUserEntity::getBirthday, query.getBirthday())
                                .eq(query.getStatus() != null, SysUserEntity::getStatus, query.getStatus())
                                .like(StringUtils.hasText(query.getRemark()), SysUserEntity::getRemark,
                                                query.getRemark())
                                .eq(query.getLoginCount() != null, SysUserEntity::getLoginCount, query.getLoginCount())
                                .eq(query.getLastLoginTime() != null, SysUserEntity::getLastLoginTime,
                                                query.getLastLoginTime())
                                .eq(StringUtils.hasText(query.getLastLoginIp()), SysUserEntity::getLastLoginIp,
                                                query.getLastLoginIp())
                                .eq(query.getPasswordUpdateTime() != null, SysUserEntity::getPasswordUpdateTime,
                                                query.getPasswordUpdateTime())
                                .eq(query.getCreateBy() != null, SysUserEntity::getCreateBy, query.getCreateBy())
                                .eq(query.getUpdateBy() != null, SysUserEntity::getUpdateBy, query.getUpdateBy());
                // 分别处理创建时间与更新时间范围。
                applyTimeRange(wrapper, SysUserEntity::getCreateTime, query.getCreateTimeRange());
                applyTimeRange(wrapper, SysUserEntity::getUpdateTime, query.getUpdateTimeRange());
                // 角色列表内部为任一匹配；没有匹配记录时显式返回空结果。
                List<Long> roleIds = normalizeIds(query.getRoleIds());
                if (!roleIds.isEmpty()) {
                        List<Long> userIds = sysUserRoleMapper.selectList(Wrappers.<SysUserRoleEntity>lambdaQuery()
                                        .in(SysUserRoleEntity::getRoleId, roleIds)).stream()
                                        .map(SysUserRoleEntity::getUserId).distinct().toList();
                        restrictUserIds(wrapper, userIds);
                }
                // 部门和岗位必须匹配同一条关联，避免不同部门岗位组合误命中。
                List<Long> deptIds = normalizeIds(query.getDeptIds());
                List<Long> postIds = normalizeIds(query.getPostIds());
                if (!deptIds.isEmpty() || !postIds.isEmpty()) {
                        List<Long> userIds = sysUserDeptPostMapper
                                        .selectList(Wrappers.<SysUserDeptPostEntity>lambdaQuery()
                                                        .in(!deptIds.isEmpty(), SysUserDeptPostEntity::getDeptId,
                                                                        deptIds)
                                                        .in(!postIds.isEmpty(), SysUserDeptPostEntity::getPostId,
                                                                        postIds))
                                        .stream()
                                        .map(SysUserDeptPostEntity::getUserId).distinct().toList();
                        restrictUserIds(wrapper, userIds);
                }
                // 只允许白名单字段和约定方向参与排序。
                applySort(wrapper, query);
                // 主键作为第二排序字段，保证分页顺序稳定。
                return wrapper.orderByAsc(SysUserEntity::getId);
        }

        /** 将关联匹配结果限制到主表，空结果不能退化成无条件查询。 */
        @SuppressWarnings("null")
        private void restrictUserIds(LambdaQueryWrapper<SysUserEntity> wrapper, List<Long> ids) {
                // 空关联结果使用固定恒假条件，非空结果使用参数化 IN。
                if (ids.isEmpty()) {
                        wrapper.apply("1 = 0");
                } else {
                        wrapper.in(SysUserEntity::getId, ids);
                }
        }

        /** 校验并应用可含单侧边界的时间范围。 */
        private void applyTimeRange(LambdaQueryWrapper<SysUserEntity> wrapper,
                        SFunction<SysUserEntity, LocalDateTime> field, LocalDateTime[] range) {
                // 未提交时间范围时不增加限制。
                if (range == null || range.length == 0) {
                        return;
                }
                // 拒绝非法长度和倒置区间。
                if (range.length != 2 || (range[0] != null && range[1] != null && range[0].isAfter(range[1]))) {
                        throw new IllegalArgumentException("时间范围必须为起止时间，且开始时间不能晚于结束时间");
                }
                // 按实际提供的边界生成包含端点的条件。
                wrapper.ge(range[0] != null, field, range[0]).le(range[1] != null, field, range[1]);
        }

        /** 使用字段白名单处理排序，禁止直接拼接客户端字段。 */
        private void applySort(LambdaQueryWrapper<SysUserEntity> wrapper, SysUserQO query) {
                // 未指定排序字段时由调用方统一按主键排序。
                if (!StringUtils.hasText(query.getSortField())) {
                        return;
                }
                // 将可排序字段映射为类型安全的属性引用。
                @SuppressWarnings("null")
                Map<String, SFunction<SysUserEntity, ?>> fields = Map.ofEntries(
                                Map.entry("id", SysUserEntity::getId),
                                Map.entry("username", SysUserEntity::getUsername),
                                Map.entry("type", SysUserEntity::getType),
                                Map.entry("nickname", SysUserEntity::getNickname),
                                Map.entry("sex", SysUserEntity::getSex), Map.entry("mail", SysUserEntity::getMail),
                                Map.entry("mobile", SysUserEntity::getMobile),
                                Map.entry("birthday", SysUserEntity::getBirthday),
                                Map.entry("status", SysUserEntity::getStatus),
                                Map.entry("loginCount", SysUserEntity::getLoginCount),
                                Map.entry("lastLoginTime", SysUserEntity::getLastLoginTime),
                                Map.entry("passwordUpdateTime", SysUserEntity::getPasswordUpdateTime),
                                Map.entry("createBy", SysUserEntity::getCreateBy),
                                Map.entry("updateBy", SysUserEntity::getUpdateBy),
                                Map.entry("createTime", SysUserEntity::getCreateTime),
                                Map.entry("updateTime", SysUserEntity::getUpdateTime));
                // 拒绝白名单之外的排序属性。
                SFunction<SysUserEntity, ?> field = fields.get(query.getSortField().trim());
                if (field == null) {
                        throw new IllegalArgumentException("不支持的用户排序字段");
                }
                // 兼容前端 asc/desc 与 ascend/descend 两种方向格式。
                String order = StringUtils.hasText(query.getSortOrder())
                                ? query.getSortOrder().trim().toLowerCase(Locale.ROOT)
                                : "asc";
                boolean ascending = switch (order) {
                        case "asc", "ascend" -> true;
                        case "desc", "descend" -> false;
                        default -> throw new IllegalArgumentException("不支持的排序方向");
                };
                // 应用已经验证的排序条件。
                wrapper.orderBy(true, ascending, field);
        }

        /** 批量回填角色、部门路径与岗位名称，并移除密码。 */
        @Override
        public List<SysUserVO> fillVOList(List<SysUserVO> voList) {
                // 空列表无需查询关联表。
                if (voList == null || voList.isEmpty()) {
                        return voList;
                }
                // 先移除敏感字段并初始化关联列表，确保无关联时返回空数组。
                for (SysUserVO vo : voList) {
                        if (vo != null) {
                                vo.setPassword(null);
                                vo.setRoles(new ArrayList<>());
                                vo.setDeptPosts(new ArrayList<>());
                        }
                }
                // 只收集有效用户 ID，避免生成空 IN 查询。
                @SuppressWarnings("null")
                List<Long> ids = voList.stream().filter(Objects::nonNull).map(SysUserVO::getId)
                                .filter(Objects::nonNull).distinct().toList();
                if (ids.isEmpty()) {
                        return voList;
                }
                // 每种关联表各查询一次，避免按用户逐条查询。
                @SuppressWarnings("null")
                Map<Long, List<SysUserRoleEntity>> roles = sysUserRoleMapper.selectList(
                                Wrappers.<SysUserRoleEntity>lambdaQuery().in(SysUserRoleEntity::getUserId, ids)
                                                .orderByAsc(SysUserRoleEntity::getId))
                                .stream()
                                .collect(Collectors.groupingBy(SysUserRoleEntity::getUserId));
                @SuppressWarnings("null")
                Map<Long, List<SysUserDeptPostEntity>> deptPosts = sysUserDeptPostMapper.selectList(
                                Wrappers.<SysUserDeptPostEntity>lambdaQuery().in(SysUserDeptPostEntity::getUserId, ids)
                                                .orderByAsc(SysUserDeptPostEntity::getId))
                                .stream()
                                .collect(Collectors.groupingBy(SysUserDeptPostEntity::getUserId));
                // 批量加载关联名称；部门包含祖先记录，用于组装完整路径。
                @SuppressWarnings("null")
                List<Long> roleIds = roles.values().stream().flatMap(List::stream)
                                .map(SysUserRoleEntity::getRoleId).distinct().toList();
                @SuppressWarnings("null")
                List<Long> postIds = deptPosts.values().stream().flatMap(List::stream)
                                .map(SysUserDeptPostEntity::getPostId).filter(Objects::nonNull).distinct().toList();
                @SuppressWarnings("null")
                Map<Long, SysRoleEntity> roleMap = roleIds.isEmpty() ? Map.of()
                                : sysRoleMapper.selectByIds(roleIds)
                                                .stream()
                                                .collect(Collectors.toMap(SysRoleEntity::getId, Function.identity()));
                @SuppressWarnings("null")
                Map<Long, SysPostEntity> postMap = postIds.isEmpty() ? Map.of()
                                : sysPostMapper.selectByIds(postIds)
                                                .stream()
                                                .collect(Collectors.toMap(SysPostEntity::getId, Function.identity()));
                @SuppressWarnings("null")
                Map<Long, SysDeptEntity> deptMap = deptPosts.isEmpty() ? Map.of()
                                : sysDeptMapper.selectList(null)
                                                .stream()
                                                .collect(Collectors.toMap(SysDeptEntity::getId, Function.identity()));
                // 只使用数据库中的名称，忽略客户端曾提交的显示字段。
                for (SysUserVO vo : voList) {
                        if (vo == null) {
                                continue;
                        }
                        // 将用户角色关联转换为角色展示对象。
                        for (SysUserRoleEntity row : roles.getOrDefault(vo.getId(), List.of())) {
                                SysUserRoleBO role = new SysUserRoleBO();
                                role.setRoleId(row.getRoleId());
                                SysRoleEntity detail = roleMap.get(row.getRoleId());
                                role.setRoleName(detail == null ? null : detail.getName());
                                vo.getRoles().add(role);
                        }
                        // 将部门岗位关联转换为含部门路径的展示对象。
                        for (SysUserDeptPostEntity row : deptPosts.getOrDefault(vo.getId(), List.of())) {
                                SysUserDeptPostBO deptPost = new SysUserDeptPostBO();
                                deptPost.setDeptId(row.getDeptId());
                                deptPost.setDeptPath(buildDeptPath(row.getDeptId(), deptMap));
                                deptPost.setPostId(row.getPostId());
                                SysPostEntity post = row.getPostId() == null ? null : postMap.get(row.getPostId());
                                deptPost.setPostName(post == null ? null : post.getName());
                                vo.getDeptPosts().add(deptPost);
                        }
                }
                // 返回已完成回填的原列表。
                return voList;
        }

        /** 复用批量回填逻辑补全单个用户。 */
        @Override
        public SysUserVO fillVO(SysUserVO vo) {
                // 非空对象使用统一回填入口。
                if (vo != null) {
                        fillVOList(List.of(vo));
                }
                // 保持不存在用户返回 null 的基类约定。
                return vo;
        }

        /** 从部门向上查找祖先并生成路径，防止脏数据造成死循环。 */
        private String buildDeptPath(Long deptId, Map<Long, SysDeptEntity> departments) {
                // 准备名称列表和已访问节点集合。
                List<String> names = new ArrayList<>();
                Set<Long> visited = new HashSet<>();
                // 遇到根节点、缺失节点或环时停止向上遍历。
                while (deptId != null && visited.add(deptId)) {
                        SysDeptEntity dept = departments.get(deptId);
                        if (dept == null) {
                                break;
                        }
                        // 跳过缺失名称，继续查找父部门。
                        if (StringUtils.hasText(dept.getName())) {
                                names.add(dept.getName());
                        }
                        deptId = dept.getParentId();
                }
                // 将从叶到根的顺序翻转后拼接。
                Collections.reverse(names);
                return String.join("/", names);
        }

        /** 在同一事务内新增用户主表与两种关联记录。 */
        @Override
        @Transactional(rollbackFor = Exception.class)
        public Long create(SysUserCreateDTO dto) {
                // 拒绝空请求和缺少账号密码的创建请求。
                Objects.requireNonNull(dto, "用户创建参数不能为空");
                if (!StringUtils.hasText(dto.getUsername()) || !StringUtils.hasText(dto.getPassword())) {
                        throw new IllegalArgumentException("用户名和密码不能为空");
                }
                // 保留基类扩展点，并在写入前完成关联结构校验。
                beforeCreate(dto);
                List<Long> roleIds = normalizeRoles(dto.getRoles());
                List<SysUserDeptPostEntity> deptPosts = normalizeDeptPosts(dto.getDeptPosts());
                // 转换主表数据，并检查当前租户内用户名是否重复。
                SysUserEntity entity = converter.convert(dto, entityClass);
                checkUsername(dto.getUsername(), null);
                // 默认创建普通租户用户，登录统计由服务端初始化。
                if (!StringUtils.hasText(entity.getType())) {
                        entity.setType(SysUserType.TENANT_USER.getType());
                }
                // 新密码仅保存带随机盐的摘要。
                entity.setPassword(UserPassword.encode(dto.getPassword()));
                entity.setLoginCount(0L);
                entity.setLastLoginTime(null);
                entity.setLastLoginIp(null);
                entity.setPasswordUpdateTime(LocalDateTime.now());
                // 插入后再读取 ASSIGN_ID 生成的主键，失败则终止事务。
                if (mapper.insert(entity) != 1 || entity.getId() == null) {
                        throw new IllegalArgumentException("新增用户失败");
                }
                // 使用主表实际租户校验关联目标，再保存关联。
                validateRelations(entity.getTenantId(), roleIds, deptPosts);
                saveRelations(entity.getId(), roleIds, deptPosts);
                // 执行新增扩展点并返回生成的用户 ID。
                afterCreate(dto);
                return entity.getId();
        }

        /** 更新主表和已提交的关联字段，null 保留关联，空列表清空关联。 */
        @SuppressWarnings("null")
        @Override
        @Transactional(rollbackFor = Exception.class)
        public void update(SysUserUpdateDTO dto) {
                // 先确认主表记录可访问，不能仅凭请求 ID 操作无租户字段的关联表。
                Objects.requireNonNull(dto, "用户更新参数不能为空");
                SysUserEntity current = requireUser(dto.getId());
                // 保留更新扩展点，并校验关联输入和用户名。
                beforeUpdate(dto);
                List<Long> roleIds = normalizeRoles(dto.getRoles());
                List<SysUserDeptPostEntity> deptPosts = normalizeDeptPosts(dto.getDeptPosts());
                if (dto.getUsername() != null) {
                        checkUsername(dto.getUsername(), dto.getId());
                }
                validateRelations(current.getTenantId(), roleIds, deptPosts);
                // 转换普通更新字段，登录统计和租户归属不接受客户端修改。
                SysUserEntity entity = converter.convert(dto, entityClass);
                entity.setTenantId(current.getTenantId());
                entity.setLoginCount(current.getLoginCount());
                entity.setLastLoginTime(current.getLastLoginTime());
                entity.setLastLoginIp(current.getLastLoginIp());
                // 空密码保留原密码；提交新密码时由服务端记录修改时间。
                entity.setPassword(StringUtils.hasText(dto.getPassword()) ? UserPassword.encode(dto.getPassword()) : current.getPassword());
                entity.setPasswordUpdateTime(StringUtils.hasText(dto.getPassword())
                                ? LocalDateTime.now()
                                : current.getPasswordUpdateTime());
                // 主表更新必须成功，之后才允许替换关联记录。
                if (mapper.updateById(entity) != 1) {
                        throw new IllegalArgumentException("更新用户失败");
                }
                // 只有显式提交角色列表才删除旧角色关联。
                if (dto.getRoles() != null) {
                        sysUserRoleMapper.delete(Wrappers.<SysUserRoleEntity>lambdaQuery()
                                        .eq(SysUserRoleEntity::getUserId, dto.getId()));
                }
                // 只有显式提交部门岗位列表才删除旧部门岗位关联。
                if (dto.getDeptPosts() != null) {
                        sysUserDeptPostMapper.delete(Wrappers.<SysUserDeptPostEntity>lambdaQuery()
                                        .eq(SysUserDeptPostEntity::getUserId, dto.getId()));
                }
                // 保存非空新关联，再执行更新扩展点。
                saveRelations(dto.getId(), roleIds, deptPosts);
                afterUpdate(entity);
        }

        /** 删除单个用户并清理关联。 */
        @Override
        @Transactional(rollbackFor = Exception.class)
        public void delete(Long id) {
                // 使用批量入口执行统一检查与清理，外层事务覆盖内部调用。
                deleteBatch(List.of(Objects.requireNonNull(id, "用户 ID 不能为空")));
        }

        /** 批量删除用户，任一主表删除失败时整体回滚。 */
        @SuppressWarnings("null")
        @Override
        @Transactional(rollbackFor = Exception.class)
        public void deleteBatch(List<Long> ids) {
                // 校验并去重，空列表不执行任何数据库写入。
                List<Long> userIds = normalizeIds(ids);
                if (userIds.isEmpty()) {
                        return;
                }
                // 在删除无租户字段的关联表之前逐一验证用户可访问。
                for (Long id : userIds) {
                        requireUser(id);
                }
                // 先执行主表删除与行数校验。
                beforeDelete(userIds);
                if (mapper.deleteByIds(userIds) != userIds.size()) {
                        throw new IllegalArgumentException("删除用户失败，影响行数与用户数量不一致");
                }
                // 主表删除成功后清理角色与部门岗位关联。
                sysUserRoleMapper.delete(Wrappers.<SysUserRoleEntity>lambdaQuery()
                                .in(SysUserRoleEntity::getUserId, userIds));
                sysUserDeptPostMapper.delete(Wrappers.<SysUserDeptPostEntity>lambdaQuery()
                                .in(SysUserDeptPostEntity::getUserId, userIds));
                // 所有删除完成后执行扩展点。
                afterDelete(userIds);
        }

        /** 查询并校验当前上下文可访问的用户。 */
        private SysUserEntity requireUser(Long id) {
                // 空主键与查不到的记录统一作为用户不存在处理。
                SysUserEntity user = id == null ? null : mapper.selectById(id);
                if (user == null) {
                        throw BusinessException.of(SysUserApiResultCode.SysUserIdNotFound);
                }
                // 返回主表记录，供关联租户校验使用。
                return user;
        }

        /** 校验租户内用户名唯一，更新时排除当前用户。 */
        @SuppressWarnings("null")
        private void checkUsername(String username, Long id) {
                // 用户名不能是空白文本。
                if (!StringUtils.hasText(username)) {
                        throw new IllegalArgumentException("用户名不能为空");
                }
                // 租户条件由现有租户拦截器注入。
                if (mapper.selectCount(Wrappers.<SysUserEntity>lambdaQuery()
                                .eq(SysUserEntity::getUsername, username)
                                .ne(id != null, SysUserEntity::getId, id)) > 0) {
                        throw new IllegalArgumentException("用户名已存在");
                }
        }

        /** 校验 ID 列表并按提交顺序去重。 */
        private List<Long> normalizeIds(List<Long> ids) {
                // 未提交列表按空列表处理，更新语义由原始字段是否为 null 决定。
                if (ids == null) {
                        return List.of();
                }
                // 拒绝空 ID 和非正数 ID，避免无效关联。
                if (ids.stream().anyMatch(id -> id == null || id <= 0)) {
                        throw new IllegalArgumentException("ID 列表必须包含有效的正整数 ID");
                }
                // 去重后返回新列表，避免修改客户端请求对象。
                return ids.stream().distinct().toList();
        }

        /** 从角色展示对象提取可持久化的角色 ID。 */
        @SuppressWarnings("null")
        private List<Long> normalizeRoles(List<SysUserRoleBO> roles) {
                // 未提交角色列表时无需提取。
                if (roles == null) {
                        return List.of();
                }
                // 拒绝空角色项，角色名称不参与持久化。
                if (roles.stream().anyMatch(Objects::isNull)) {
                        throw new IllegalArgumentException("用户角色列表不能包含空项");
                }
                // 复用 ID 校验和去重逻辑。
                return normalizeIds(roles.stream().map(SysUserRoleBO::getRoleId).toList());
        }

        /** 校验并按部门岗位组合去重，允许只指定部门。 */
        private List<SysUserDeptPostEntity> normalizeDeptPosts(List<SysUserDeptPostBO> deptPosts) {
                // 未提交列表时不生成关联记录。
                if (deptPosts == null) {
                        return List.of();
                }
                // 使用有序 Map 保留每个部门岗位组合的首次出现顺序。
                Map<String, SysUserDeptPostEntity> rows = new LinkedHashMap<>();
                for (SysUserDeptPostBO item : deptPosts) {
                        // 部门必填，岗位可空；两者均不能使用非法 ID。
                        if (item == null || item.getDeptId() == null || item.getDeptId() <= 0
                                        || (item.getPostId() != null && item.getPostId() <= 0)) {
                                throw new IllegalArgumentException("部门岗位关联必须包含有效部门 ID，岗位 ID 可为空");
                        }
                        // 只复制可信结构字段，忽略请求携带的部门路径和岗位名称。
                        rows.putIfAbsent(item.getDeptId() + ":" + item.getPostId(),
                                        new SysUserDeptPostEntity(null, item.getDeptId(), item.getPostId()));
                }
                // 返回去重后的新关联列表。
                return new ArrayList<>(rows.values());
        }

        /** 校验角色、部门与岗位存在且与用户属于同一租户。 */
        private void validateRelations(Long tenantId, List<Long> roleIds, List<SysUserDeptPostEntity> deptPosts) {
                // 仅在提交非空角色集合时批量校验角色。
                if (!roleIds.isEmpty()) {
                        requireSameTenant(tenantId, roleIds.size(), sysRoleMapper.selectByIds(roleIds));
                }
                // 提取去重后的部门和非空岗位 ID。
                @SuppressWarnings("null")
                List<Long> deptIds = deptPosts.stream().map(SysUserDeptPostEntity::getDeptId).distinct().toList();
                @SuppressWarnings("null")
                List<Long> postIds = deptPosts.stream().map(SysUserDeptPostEntity::getPostId)
                                .filter(Objects::nonNull).distinct().toList();
                // 批量校验部门存在且属于用户租户。
                if (!deptIds.isEmpty()) {
                        requireSameTenant(tenantId, deptIds.size(), sysDeptMapper.selectByIds(deptIds));
                }
                // 批量校验岗位存在且属于用户租户。
                if (!postIds.isEmpty()) {
                        requireSameTenant(tenantId, postIds.size(), sysPostMapper.selectByIds(postIds));
                }
        }

        /** 防止关联到不存在、不可访问或其他租户的目标记录。 */
        private void requireSameTenant(Long tenantId, int expected, List<? extends BaseTenantEntity> rows) {
                // 查询结果数量与请求数量必须一致，租户标识缺失时拒绝关联。
                if (tenantId == null || rows.size() != expected
                                || rows.stream().anyMatch(row -> !tenantId.equals(row.getTenantId()))) {
                        throw new IllegalArgumentException("关联角色、部门或岗位不存在、不可访问或不属于用户租户");
                }
        }

        /** 使用已生成的用户主键保存两种关联，并检查每次写入结果。 */
        private void saveRelations(Long userId, List<Long> roleIds, List<SysUserDeptPostEntity> deptPosts) {
                // 逐条保存已去重的角色关联，失败时触发外层事务回滚。
                for (Long roleId : roleIds) {
                        if (sysUserRoleMapper.insert(new SysUserRoleEntity(userId, roleId)) != 1) {
                                throw new IllegalArgumentException("保存用户角色关联失败");
                        }
                }
                // 部门岗位关联统一覆盖 userId，不允许由客户端指定归属。
                for (SysUserDeptPostEntity row : deptPosts) {
                        row.setUserId(userId);
                        if (sysUserDeptPostMapper.insert(row) != 1) {
                                throw new IllegalArgumentException("保存用户部门岗位关联失败");
                        }
                }
        }
}
