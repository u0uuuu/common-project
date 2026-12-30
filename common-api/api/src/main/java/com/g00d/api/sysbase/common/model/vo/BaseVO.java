package com.g00d.api.sysbase.common.model.vo;

import java.time.LocalDateTime;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.modules.permission.field.annotation.FieldInfo;
import com.g00d.api.sysbase.modules.permission.field.annotation.IgnoreField;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

/**
 * 视图基类
 */

@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class BaseVO {

    /**
     * 主键id
     */
    @IgnoreField
    @JsonSerialize(using = ToStringSerializer.class)
    private Long id;

    /**
     * 创建时间
     */
    @FieldInfo("创建时间")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createTime;

    /**
     * 创建人id
     */
    @IgnoreField
    @JsonSerialize(using = ToStringSerializer.class)
    private Long createBy;

    /**
     * 创建人
     */
    @FieldInfo("创建人")
    private String createName;

    /**
     * 更新时间
     */
    @FieldInfo("更新时间")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime updateTime;

    /**
     * 更新人id
     */
    @IgnoreField
    @JsonSerialize(using = ToStringSerializer.class)
    private Long updateBy;

    /**
     * 更新人
     */
    @FieldInfo("更新人")
    private String updateName;

    /**
     * 租户id
     */
    @IgnoreField
    @JsonSerialize(using = ToStringSerializer.class)
    private Long tenantId;

    /**
     * 租户名称
     */
    @FieldInfo("租户名称")
    private String tenantName;

}
