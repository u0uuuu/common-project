package com.g00d.api.sysbase.modules.tag.content.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.g00d.api.sysbase.modules.tag.content.model.entity.TagContentEntity;
import org.apache.ibatis.annotations.Mapper;

/**
 * Mapper类-标签内容
 */
@Mapper
public interface TagContentMapper extends BaseMapper<TagContentEntity> {
}
