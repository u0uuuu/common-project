package com.g00d.api.sysbase.modules.storage;

import com.alibaba.fastjson2.JSON;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.modules.storage.provider.mapper.StorageProviderMapper;
import com.g00d.api.sysbase.modules.storage.provider.model.dto.StorageProviderUpdateDTO;
import com.g00d.api.sysbase.modules.storage.provider.model.entity.StorageProviderEntity;
import com.g00d.api.sysbase.modules.storage.provider.service.impl.StorageProviderServiceImpl;
import com.g00d.api.sysbase.modules.storage.policy.mapper.StoragePolicyMapper;
import com.g00d.api.sysbase.modules.storage.policy.model.dto.StoragePolicyCreateDTO;
import com.g00d.api.sysbase.modules.storage.policy.service.impl.StoragePolicyServiceImpl;
import io.github.linpeilie.Converter;
import jakarta.validation.Validation;
import org.junit.jupiter.api.Test;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

/** 存储模块写入边界与日志脱敏测试。 */
class StorageServiceTest {
    private final StorageProviderMapper providers = mock(StorageProviderMapper.class);
    private final StoragePolicyMapper policies = mock(StoragePolicyMapper.class);
    private final Converter converter = mock(Converter.class);

    /** 验证请求可接收密钥，响应、日志和调试字符串不暴露密钥。 */
    @Test
    void secretIsWriteOnly() throws Exception {
        // 模拟控制器接收 JSON 请求。
        ObjectMapper json = new ObjectMapper();
        StorageProviderUpdateDTO dto = json.readValue("{\"secretKey\":\"private-value\"}", StorageProviderUpdateDTO.class);
        assertEquals("private-value", dto.getSecretKey());
        // 分别覆盖 Jackson、日志切面使用的 Fastjson 和 Lombok。
        assertFalse(json.writeValueAsString(dto).contains("private-value"));
        assertFalse(JSON.toJSONString(new Object[]{dto}).contains("private-value"));
        assertFalse(dto.toString().contains("private-value"));
    }

    /** 验证留空保留旧密钥，切换本地存储时清除凭据。 */
    @Test
    void preserveOrClearSecret() {
        // 准备带有历史密钥的 S3 记录。
        try (var factory = Validation.buildDefaultValidatorFactory()) {
            var service = new StorageProviderServiceImpl(factory.getValidator(), policies);
            service.setMapper(providers);
            service.setConverter(converter);
            var old = new StorageProviderEntity();
            old.setAccessKey("key");
            old.setSecretKey("private-value");
            old.setType("S3");
            when(providers.selectById(1L)).thenReturn(old);
            var dto = new StorageProviderUpdateDTO();
            dto.setId(1L);
            dto.setName("测试");
            dto.setCode("test");
            dto.setType("S3");
            dto.setBucket("files");
            dto.setEndpoint("https://example.org");
            dto.setAccessKey("key");
            dto.setSecretKey(" ");
            var entity = new StorageProviderEntity();
            when(converter.convert(dto, StorageProviderEntity.class)).thenReturn(entity);
            when(providers.updateById(entity)).thenReturn(1);
            // 空白密钥转换为不更新，变更访问 ID 必须重新提供密钥。
            service.update(dto);
            assertNull(dto.getSecretKey());
            dto.setAccessKey("changed");
            assertThrows(BusinessException.class, () -> service.update(dto));
            // 切换本地后显式写入空字符串，避免跳过更新。
            dto.setType("LOCAL");
            dto.setBasePath("/files");
            service.update(dto);
            assertEquals("", dto.getSecretKey());
            assertEquals("", dto.getAccessKey());
        }
    }

    /** 验证引用检查覆盖单条及批量删除。 */
    @Test
    void protectReferencedProviders() {
        // 模拟任意一项存在引用。
        var service = new StorageProviderServiceImpl(mock(jakarta.validation.Validator.class), policies);
        service.setMapper(providers);
        when(policies.exists(any())).thenReturn(true);
        // 两种入口均应拒绝写入。
        assertThrows(BusinessException.class, () -> service.delete(1L));
        assertThrows(BusinessException.class, () -> service.deleteBatch(List.of(1L, 2L)));
        verifyNoInteractions(providers);
    }

    /** 验证策略文件大小下限和停用存储位置限制。 */
    @Test
    void validatePolicy() {
        // 准备缺少有效文件大小的策略。
        try (var factory = Validation.buildDefaultValidatorFactory()) {
            var service = new StoragePolicyServiceImpl(factory.getValidator(), providers);
            service.setMapper(policies);
            var dto = new StoragePolicyCreateDTO();
            dto.setName("图片");
            dto.setCode("image");
            dto.setPathTemplate("photos");
            dto.setStorageProviderId(2L);
            dto.setMaxFileSize(0L);
            assertThrows(BusinessException.class, () -> service.create(dto));
            verifyNoInteractions(providers);
            // 修复文件大小后仍不可绑定停用或不存在的存储位置。
            dto.setMaxFileSize(1L);
            assertThrows(BusinessException.class, () -> service.create(dto));
            var provider = new StorageProviderEntity();
            provider.setStatus(0);
            when(providers.selectById(2L)).thenReturn(provider);
            assertThrows(BusinessException.class, () -> service.create(dto));
            verifyNoInteractions(policies);
        }
    }

    /** 备注允许留空，新增和修改均限制为 500 个字符。 */
    @Test
    void validateRemarkLength() {
        // 分别覆盖存储位置更新继承的校验规则和策略新增规则。
        try (var factory = Validation.buildDefaultValidatorFactory()) {
            var validator = factory.getValidator();
            for (Class<?> type : List.of(StorageProviderUpdateDTO.class, StoragePolicyCreateDTO.class)) {
                // 旧记录、清空备注和刚好达到长度上限的输入均有效。
                assertTrue(validator.validateValue(type, "remark", null).isEmpty());
                assertTrue(validator.validateValue(type, "remark", "").isEmpty());
                assertTrue(validator.validateValue(type, "remark", "字".repeat(500)).isEmpty());
                // 超出上限时在入库前拦截。
                assertFalse(validator.validateValue(type, "remark", "字".repeat(501)).isEmpty());
            }
        }
    }
}
