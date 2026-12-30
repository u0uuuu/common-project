package com.g00d.api.sysbase.modules.category;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import java.util.List;
import jakarta.validation.Validation;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.BeforeAll;
import org.apache.ibatis.builder.MapperBuilderAssistant;
import com.baomidou.mybatisplus.core.MybatisConfiguration;
import com.baomidou.mybatisplus.core.metadata.TableInfoHelper;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.modules.auth.context.RequestContext;
import com.g00d.api.sysbase.modules.category.content.model.dto.SysCategoryContentUpdateDTO;
import com.g00d.api.sysbase.modules.category.content.model.entity.SysCategoryContentEntity;
import com.g00d.api.sysbase.modules.category.content.enums.SysCategoryContentApiResultCode;
import com.g00d.api.sysbase.modules.category.content.mapper.SysCategoryContentMapper;
import com.g00d.api.sysbase.modules.category.content.model.dto.SysCategoryContentCreateDTO;
import com.g00d.api.sysbase.modules.category.content.service.impl.SysCategoryContentServiceImpl;
import com.g00d.api.sysbase.modules.category.title.enums.SysCategoryTitleApiResultCode;
import com.g00d.api.sysbase.modules.category.title.mapper.SysCategoryTitleMapper;
import com.g00d.api.sysbase.modules.category.title.model.entity.SysCategoryTitleEntity;
import com.g00d.api.sysbase.modules.category.title.service.impl.SysCategoryTitleServiceImpl;

/** 隔离数据库，验证分类的写入边界。 */
class CategoryServiceTest {
    private final SysCategoryTitleMapper titles = mock(SysCategoryTitleMapper.class);
    private final SysCategoryContentMapper contents = mock(SysCategoryContentMapper.class);
    private final ValidatorFactory factory = Validation.buildDefaultValidatorFactory();
    private final SysCategoryTitleServiceImpl titleService = new SysCategoryTitleServiceImpl(factory.getValidator(), contents);
    private final SysCategoryContentServiceImpl contentService = new SysCategoryContentServiceImpl(factory.getValidator(), titles);

    /** 模拟 MyBatis 启动时注册的标题字段映射，供列投影解析方法引用。 */
    @BeforeAll
    static void registerTitleMetadata() {
        // 单元测试不启动 Spring，手动注册实体元数据，无需连接数据库。
        var assistant = new MapperBuilderAssistant(new MybatisConfiguration(), "category-test");
        assistant.setCurrentNamespace(SysCategoryTitleMapper.class.getName());
        TableInfoHelper.initTableInfo(assistant, SysCategoryTitleEntity.class);
    }

    /** 构造当前租户的请求并注入模拟数据访问层。 */
    @BeforeEach
    void prepare() {
        // 模拟租户 1 的请求。
        RequestContextHolder.setRequestAttributes(new ServletRequestAttributes(new MockHttpServletRequest()));
        RequestContext.get().setTenantId(1L);
        // 避免测试访问实际数据库。
        titleService.setMapper(titles);
        contentService.setMapper(contents);
    }

    /** 释放测试上下文。 */
    @AfterEach
    void release() {
        // 清理线程状态和校验资源。
        RequestContextHolder.resetRequestAttributes();
        factory.close();
    }

    /** 创建仅包含关联编码的标题投影。 */
    private SysCategoryTitleEntity title(String code) {
        // 模拟删除前只读取标题编码的查询。
        var entity = new SysCategoryTitleEntity();
        entity.setCode(code);
        return entity;
    }

    /** 标题仍有内容时拒绝整个批次。 */
    @Test
    void rejectOccupiedBatch() {
        // 两条标题均可见，其中一条有关联内容。
        when(titles.selectList(any())).thenReturn(List.of(title("device"), title("goods")));
        when(contents.exists(any())).thenReturn(true);
        // 拒绝删除且不执行任何删除语句。
        var error = assertThrows(BusinessException.class, () -> titleService.deleteBatch(List.of(2L, 3L)));
        assertEquals(SysCategoryTitleApiResultCode.InUse.getCode(), error.getCode());
        verify(titles, never()).deleteByIds(any());
    }

    /** 单条删除空标题时应真正调用删除语句。 */
    @Test
    void deleteEmptyTitle() {
        // 准备一个无内容的标题。
        when(titles.selectList(any())).thenReturn(List.of(title("device")));
        when(titles.deleteByIds(List.of(2L))).thenReturn(1);
        // 验证单条入口复用了批量删除。
        titleService.delete(2L);
        verify(titles).deleteByIds(List.of(2L));
    }

    /** 即使其他租户标题可读，也不能挂接内容。 */
    @Test
    void rejectForeignTitle() {
        // 模拟跨租户可读标题。
        var title = new SysCategoryTitleEntity();
        title.setTenantId(2L);
        when(titles.selectOne(any())).thenReturn(title);
        // 在内容查重和插入前拒绝关联。
        var dto = new SysCategoryContentCreateDTO("device", 0L, "相机", "camera", "mdi:camera", 0, 1, null);
        var error = assertThrows(BusinessException.class, () -> contentService.create(dto));
        assertEquals(SysCategoryContentApiResultCode.TitleNotFound.getCode(), error.getCode());
        verifyNoInteractions(contents);
    }

    /** 编码去掉空白后，以标题表的实际编码检查重名。 */
    @Test
    void matchTitleByCode() {
        // 模拟当前租户内已存在同名内容。
        var current = title("device");
        current.setTenantId(1L);
        when(titles.selectOne(any())).thenReturn(current);
        when(contents.exists(any())).thenReturn(true);
        // 确认使用标题编码查找归属，并继续执行内容校验。
        var dto = new SysCategoryContentCreateDTO(" device ", 0L, "相机", "camera", "mdi:camera", 0, 1, null);
        var error = assertThrows(BusinessException.class, () -> contentService.create(dto));
        assertEquals("device", dto.getTitleCode());
        assertEquals(SysCategoryContentApiResultCode.NameAlreadyExists.getCode(), error.getCode());
        verify(titles).selectOne(any());
    }

    /** 不得把当前节点移动到自己的后代下。 */
    @Test
    void rejectCycle() {
        // 当前节点 10 的下级为 11，尝试反向挂接。
        var title = title("device");
        title.setTenantId(1L);
        when(titles.selectOne(any())).thenReturn(title);
        var node = new SysCategoryContentEntity();
        node.setTitleCode("device");
        node.setParentId(10L);
        when(contents.selectOne(any())).thenReturn(node);
        // 校验在写库前拒绝成环。
        var dto = new SysCategoryContentUpdateDTO(10L);
        dto.setParentId(11L);
        dto.setTitleCode("device");
        dto.setName("相机");
        dto.setCode("camera");
        dto.setSort(0);
        dto.setStatus(1);
        var error = assertThrows(BusinessException.class, () -> contentService.update(dto));
        assertEquals(SysCategoryContentApiResultCode.CircularParent.getCode(), error.getCode());
    }

    /** 存在子节点时不能删除上级。 */
    @Test
    void rejectParentDeletion() {
        // 模拟已锁定目标且仍能查到子节点。
        when(contents.selectList(any())).thenReturn(List.of(new SysCategoryContentEntity()));
        when(contents.selectOne(any())).thenReturn(new SysCategoryContentEntity());
        // 确认删除不会级联清理子节点。
        var error = assertThrows(BusinessException.class, () -> contentService.delete(10L));
        assertEquals(SysCategoryContentApiResultCode.HasChildren.getCode(), error.getCode());
        verify(contents, never()).deleteByIds(any());
    }

    /** 空白名称无法通过服务层校验。 */
    @Test
    void rejectBlankName() {
        // 模拟绕过前端必填检查的提交。
        var dto = new SysCategoryContentCreateDTO("device", 0L, "  ", "camera", "mdi:camera", 0, 1, null);
        // 参数错误时不访问数据库。
        var error = assertThrows(BusinessException.class, () -> contentService.create(dto));
        assertEquals(SysCategoryContentApiResultCode.InvalidInput.getCode(), error.getCode());
        verifyNoInteractions(titles, contents);
    }
}
