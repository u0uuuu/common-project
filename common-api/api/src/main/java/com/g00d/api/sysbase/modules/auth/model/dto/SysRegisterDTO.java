package com.g00d.api.sysbase.modules.auth.model.dto;

import lombok.Data;

/**
 * 注册提交的内容
 */
@Data
public class SysRegisterDTO {

    /**
     * 用户名
     */
    private String username;

    /**
     * 密码
     */
    private String password;

    /**
     * 验证码
     */
    private String captcha;

}
