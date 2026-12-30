package com.g00d.api.sysbase.modules.tag;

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
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.modules.tag.content.model.dto.SysTagContentUpdateDTO;
import com.g00d.api.sysbase.modules.tag.content.model.entity.SysTagContentEntity;
import com.g00d.api.sysbase.modules.tag.content.enums.SysTagContentApiResultCode;
import com.g00d.api.sysbase.modules.tag.content.mapper.SysTagContentMapper;
import com.g00d.api.sysbase.modules.tag.content.model.dto.SysTagContentCreateDTO;
import com.g00d.api.sysbase.modules.tag.content.service.impl.SysTagContentServiceImpl;
import com.g00d.api.sysbase.modules.tag.title.enums.SysTagTitleApiResultCode;
import com.g00d.api.sysbase.modules.tag.title.mapper.SysTagTitleMapper;
import com.g00d.api.sysbase.modules.tag.title.model.entity.SysTagTitleEntity;
import com.g00d.api.sysbase.modules.tag.title.service.impl.SysTagTitleServiceImpl;

/** 隔离数据库，验证标签的写入边界。 */
class TagServiceTest {
    private final SysTagTitleMapper titles = mock(SysTagTitleMapper.class);
    private final SysTagContentMapper contents = mock(SysTagContentMapper.class);
    private final ValidatorFactory factory = Validation.buildDefaultValidatorFactory();
    private final SysTagTitleServiceImpl titleService = new SysTagTitleServiceImpl(factory.getValidator(), contents);
    private final SysTagContentServiceImpl contentService = new SysTagContentServiceImpl(factory.getValidator(), titles);

    /** 模拟 MyBatis 启动时注册的标题字段映射，供列投影解析方法引用。 */
    @BeforeAll
    static void registerTitleMetadata() {
        // 单元测试不启动 Spring，手动注册实体元数据，无需连接数据库。
        var assistant = new MapperBuilderAssistant(new MybatisConfiguration(), "tag-test");
        assistant.setCurrentNamespace(SysTagTitleMapper.class.getName());
        TableInfoHelper.initTableInfo(assistant, SysTagTitleEntity.class);
    }

    /** 注入模拟数据访问层。 */
    @BeforeEach
    void prepare() {
        // 避免测试访问实际数据库。
        titleService.setMapper(titles);
        contentService.setMapper(contents);
    }

    /** 关闭校验工厂。 */
    @AfterEach
    void release() {
        // 释放校验资源。
        factory.close();
    }

    /** 创建仅包含关联编码的标题投影。 */
    private SysTagTitleEntity title(String code) {
        // 模拟删除前只读取标题编码的查询。
        var entity = new SysTagTitleEntity();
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
        assertEquals(SysTagTitleApiResultCode.InUse.getCode(), error.getCode());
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

    /** 不可见或不存在的标题不能接收标签。 */
    @Test
    void rejectMissingTitle() {
        // 模拟按编码查询无结果。
        when(titles.selectOne(any())).thenReturn(null);
        // 在内容查重和插入前拒绝关联。
        var dto = new SysTagContentCreateDTO("device", 0L, "相机", "camera", "mdi:camera", null, 0, 1, null);
        var error = assertThrows(BusinessException.class, () -> contentService.create(dto));
        assertEquals(SysTagContentApiResultCode.TitleNotFound.getCode(), error.getCode());
        verifyNoInteractions(contents);
    }

    /** 编码去掉空白后，以标题表的实际编码检查重名。 */
    @Test
    void matchTitleByCode() {
        // 模拟当前租户内已存在同名内容。
        var current = title("device");
        when(titles.selectOne(any())).thenReturn(current);
        when(contents.exists(any())).thenReturn(true);
        // 确认使用标题编码查找归属，并继续执行内容校验。
        var dto = new SysTagContentCreateDTO(" device ", 0L, "相机", "camera", "mdi:camera", null, 0, 1, null);
        var error = assertThrows(BusinessException.class, () -> contentService.create(dto));
        assertEquals("device", dto.getTitleCode());
        assertEquals("#1677FF", dto.getColor());
        assertEquals(SysTagContentApiResultCode.NameAlreadyExists.getCode(), error.getCode());
        verify(titles).selectOne(any());
    }

    /** 不得把当前节点移动到自己的后代下。 */
    @Test
    void rejectCycle() {
        // 当前节点 10 的下级为 11，尝试反向挂接。
        var title = title("device");
        when(titles.selectOne(any())).thenReturn(title);
        var node = new SysTagContentEntity();
        node.setTitleCode("device");
        node.setParentId(10L);
        when(contents.selectOne(any())).thenReturn(node);
        // 校验在写库前拒绝成环。
        var dto = new SysTagContentUpdateDTO(10L);
        dto.setParentId(11L);
        dto.setTitleCode("device");
        dto.setName("相机");
        dto.setCode("camera");
        dto.setSort(0);
        dto.setStatus(1);
        var error = assertThrows(BusinessException.class, () -> contentService.update(dto));
        assertEquals(SysTagContentApiResultCode.CircularParent.getCode(), error.getCode());
    }

    /** 存在子节点时不能删除上级。 */
    @Test
    void rejectParentDeletion() {
        // 模拟已锁定目标且仍能查到子节点。
        when(contents.selectList(any())).thenReturn(List.of(new SysTagContentEntity()));
        when(contents.selectOne(any())).thenReturn(new SysTagContentEntity());
        // 确认删除不会级联清理子节点。
        var error = assertThrows(BusinessException.class, () -> contentService.delete(10L));
        assertEquals(SysTagContentApiResultCode.HasChildren.getCode(), error.getCode());
        verify(contents, never()).deleteByIds(any());
    }

    /** 空白名称无法通过服务层校验。 */
    @Test
    void rejectBlankName() {
        // 模拟绕过前端必填检查的提交。
        var dto = new SysTagContentCreateDTO("device", 0L, "  ", "camera", "mdi:camera", null, 0, 1, null);
        // 参数错误时不访问数据库。
        var error = assertThrows(BusinessException.class, () -> contentService.create(dto));
        assertEquals(SysTagContentApiResultCode.InvalidInput.getCode(), error.getCode());
        verifyNoInteractions(titles, contents);
    }

    /** 非六位 RGB 颜色必须在查询前被拒绝。 */
    @Test
    void rejectInvalidColor() {
        // 构造含非法十六进制字符的颜色。
        var dto = new SysTagContentCreateDTO("device", 0L, "相机", "camera", null, "#FF00GG", 0, 1, null);
        // 确认非法参数不会触发数据库读写。
        var error = assertThrows(BusinessException.class, () -> contentService.create(dto));
        assertEquals(SysTagContentApiResultCode.InvalidInput.getCode(), error.getCode());
        verifyNoInteractions(titles, contents);
    }

    /** 标签只能挂接到同一标题的上级。 */
    @Test
    void rejectParentFromAnotherTitle() {
        // 模拟有效标题和另一标题中的上级。
        when(titles.selectOne(any())).thenReturn(title("device"));
        var parent = new SysTagContentEntity();
        parent.setTitleCode("goods");
        when(contents.selectOne(any())).thenReturn(parent);
        // 确认合法颜色能通过校验，但错误的上级会阻止新增。
        var dto = new SysTagContentCreateDTO("device", 8L, "相机", "camera", null, "#ffAB01", 0, 1, null);
        var error = assertThrows(BusinessException.class, () -> contentService.create(dto));
        assertEquals(SysTagContentApiResultCode.InvalidParent.getCode(), error.getCode());
    }
}
