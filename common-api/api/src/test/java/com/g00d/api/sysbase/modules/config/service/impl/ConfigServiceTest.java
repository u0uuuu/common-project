package com.g00d.api.sysbase.modules.config.service.impl;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.List;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.g00d.api.sysbase.common.config.sql.plugin.tenant.TableNameRegistry;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.modules.config.mapper.ConfigMapper;
import com.g00d.api.sysbase.modules.config.model.dto.ConfigCreateDTO;
import com.g00d.api.sysbase.modules.config.model.dto.ConfigUpdateDTO;
import com.g00d.api.sysbase.modules.config.model.entity.ConfigEntity;

import jakarta.validation.Validation;

/** 隔离数据库验证配置管理的校验和删除逻辑。 */
class ConfigServiceTest {
    private final ConfigMapper mapper = mock(ConfigMapper.class);
    private final jakarta.validation.ValidatorFactory factory = Validation.buildDefaultValidatorFactory();
    private final ConfigServiceImpl service = new ConfigServiceImpl(factory.getValidator());

    /** 使用模拟 Mapper 隔离真实业务数据。 */
    @BeforeEach
    void prepare() {
        // 保留真实的 DTO 校验器，仅替换数据库访问。
        service.setMapper(mapper);
    }

    /** 释放校验器资源。 */
    @AfterEach
    void closeFactory() {
        // 每个用例独立管理校验器生命周期。
        factory.close();
    }

    /** 确认配置表能通过继承字段被租户插件登记。 */
    @Test
    void registerTenantTable() {
        // 使用实际包扫描，检查实体表名与登记结果。
        assertTrue(new TableNameRegistry().getTablesWithTenantId().contains("sysbase_config"));
    }

    /** 新增只清理键两端的空白，不改变配置值。 */
    @Test
    void preserveValue() {
        // 使用带空白的键和值触发新增钩子。
        var dto = new ConfigCreateDTO("  ui.title ", "  首页 ");
        service.beforeCreate(dto);
        // 确认后续转换使用的键值。
        assertEquals("ui.title", dto.getConfigKey());
        assertEquals("  首页 ", dto.getConfigValue());
    }

    /** 拒绝无效字段和重复键。 */
    @Test
    void rejectInvalidOrDuplicate() {
        // 空键、缺失值和超长值均不得写入。
        assertThrows(BusinessException.class, () -> service.beforeCreate(new ConfigCreateDTO(" ", "")));
        assertThrows(BusinessException.class, () -> service.beforeCreate(new ConfigCreateDTO("k", null)));
        assertThrows(BusinessException.class, () -> service.beforeCreate(new ConfigCreateDTO("k", "v".repeat(4097))));
        // 模拟已存在同名配置键。
        when(mapper.exists(any())).thenReturn(true);
        assertThrows(BusinessException.class, () -> service.beforeCreate(new ConfigCreateDTO("k", "v")));
    }

    /** 更新时要求目标存在，允许清空配置值。 */
    @Test
    void updateExistingOnly() {
        // 模拟主键不存在。
        var dto = new ConfigUpdateDTO(1L);
        dto.setConfigKey("k");
        dto.setConfigValue("");
        assertThrows(BusinessException.class, () -> service.beforeUpdate(dto));
        // 可见记录允许写入空字符串。
        when(mapper.selectById(1L)).thenReturn(new ConfigEntity());
        service.beforeUpdate(dto);
    }

    /** 单删实际执行，批删有缺失时拒绝整批。 */
    @Test
    void deleteVisibleOnly() {
        // 模拟仅一条可见记录，验证单删进入批删流程。
        when(mapper.selectCount(any())).thenReturn(1L);
        when(mapper.deleteByIds(List.of(1L))).thenReturn(1);
        service.delete(1L);
        verify(mapper).deleteByIds(List.of(1L));
        // 缺失的第二条记录应使批量删除提前终止。
        assertThrows(BusinessException.class, () -> service.deleteBatch(List.of(1L, 2L)));
    }
}
