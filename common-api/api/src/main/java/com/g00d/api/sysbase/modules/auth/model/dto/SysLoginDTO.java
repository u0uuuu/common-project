package com.g00d.api.sysbase.modules.auth.model.dto;

import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import lombok.Data;
import lombok.ToString;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/**
 * 登录提交的内容
 */
@Data
public class SysLoginDTO {

    /**
     * 租户id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    @NotNull(message = "请选择租户")
    @Min(value = 0, message = "租户编号无效")
    private Long tenantId;

    /**
     * 用户名
     */
    @NotBlank(message = "用户名不能为空")
    private String username;

    /**
     * 密码
     */
    @NotBlank(message = "密码不能为空")
    @com.alibaba.fastjson2.annotation.JSONField(serialize = false)
    @ToString.Exclude
    private String password;

    /**
     * 验证码
     */
    @com.alibaba.fastjson2.annotation.JSONField(serialize = false)
    @ToString.Exclude
    private String captcha;
}
