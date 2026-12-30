package com.g00d.api.sysbase.modules.auth.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.modules.auth.model.dto.SysLoginDTO;
import com.g00d.api.sysbase.modules.auth.model.dto.SysRegisterDTO;
import com.g00d.api.sysbase.modules.auth.model.vo.SysAuthVO;
import com.g00d.api.sysbase.modules.auth.model.vo.SysLoginPageInfoVO;
import com.g00d.api.sysbase.modules.auth.service.ISysAuthService;

/**
 * 认证管理
 */

@ApiController(value = "/auth")
@RequiredArgsConstructor
public class SysAuthController {

    private final ISysAuthService sysAuthService;

    /**
     * 获取登录页信息
     */
    @RequestMapping("/login/page/info")
    public ApiResult<SysLoginPageInfoVO> loginPageInfo(String host) {
        return ApiResult.success(sysAuthService.loginPageInfo(host));
    }

    /**
     * 登录
     */
    @PostMapping("/login")
    public ApiResult<SysAuthVO> login(@Valid @RequestBody SysLoginDTO sysLoginDTO) {
        // 参数通过校验后，由认证服务签发令牌。
        return ApiResult.success(sysAuthService.login(sysLoginDTO));
    }

    /**
     * 注册
     */
    @PostMapping("/register")
    public ApiResult<Void> register(@RequestBody SysRegisterDTO sysRegisterDTO) {
        sysAuthService.register(sysRegisterDTO);
        return ApiResult.success();
    }

    /**
     * 退出登录
     */
    @PostMapping("/logout")
    public ApiResult<Void> logout() {
        sysAuthService.logout();
        return ApiResult.success();
    }

    /**
     * 检查Token
     */
    @PostMapping("/token/check")
    public ApiResult<Void> checkToken() {
        sysAuthService.checkToken();
        return ApiResult.success();
    }

    /**
     * 更新Token
     */
    @PostMapping("/token/update")
    public ApiResult<Void> updateToken() {
        sysAuthService.updateToken();
        return ApiResult.success();
    }

}
