package com.g00d.api.sysbase.modules.auth.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.modules.auth.model.dto.LoginDTO;
import com.g00d.api.sysbase.modules.auth.model.dto.RegisterDTO;
import com.g00d.api.sysbase.modules.auth.model.vo.AuthVO;
import com.g00d.api.sysbase.modules.auth.model.vo.LoginPageInfoVO;
import com.g00d.api.sysbase.modules.auth.service.IAuthService;

/**
 * 认证管理
 */

@ApiController(value = "/auth")
@RequiredArgsConstructor
public class AuthController {

    private final IAuthService authService;

    /**
     * 获取登录页信息
     */
    @RequestMapping("/login/page/info")
    public ApiResult<LoginPageInfoVO> loginPageInfo(String host) {
        return ApiResult.success(authService.loginPageInfo(host));
    }

    /**
     * 登录
     */
    @PostMapping("/login")
    public ApiResult<AuthVO> login(@Valid @RequestBody LoginDTO loginDTO) {
        // 参数通过校验后，由认证服务签发令牌。
        return ApiResult.success(authService.login(loginDTO));
    }

    /**
     * 注册
     */
    @PostMapping("/register")
    public ApiResult<Void> register(@RequestBody RegisterDTO registerDTO) {
        authService.register(registerDTO);
        return ApiResult.success();
    }

    /**
     * 退出登录
     */
    @PostMapping("/logout")
    public ApiResult<Void> logout() {
        authService.logout();
        return ApiResult.success();
    }

    /**
     * 检查Token
     */
    @PostMapping("/token/check")
    public ApiResult<Void> checkToken() {
        authService.checkToken();
        return ApiResult.success();
    }

    /**
     * 更新Token
     */
    @PostMapping("/token/update")
    public ApiResult<Void> updateToken() {
        authService.updateToken();
        return ApiResult.success();
    }

}
