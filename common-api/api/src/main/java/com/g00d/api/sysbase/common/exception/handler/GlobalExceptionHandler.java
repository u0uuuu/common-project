package com.g00d.api.sysbase.common.exception.handler;

import com.g00d.api.sysbase.common.enums.CommonApiResultCode;
import com.g00d.api.sysbase.common.exception.BusinessException;
import com.g00d.api.sysbase.common.model.vo.ApiResult;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.validation.BindException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/**
 * 全局异常处理
 */

@RequiredArgsConstructor
@RestControllerAdvice
public class GlobalExceptionHandler {

    /**
     * 登录密码错误
     */
    // @ExceptionHandler(value = LoginPasswordWrongException.class)
    // public ApiResult<Void> handleLoginPasswordWrongException(HttpServletRequest
    // req, LoginPasswordWrongException e) {
    // return ApiResult.builder(ResultCode.LOGIN_PASSWORD_WRONG);
    // }

    /**
     * 登录验证码错误
     */
    // @ExceptionHandler(value = LoginCaptchaWrongException.class)
    // public ApiResult<Void> handleLoginCaptchaWrongException(HttpServletRequest
    // req, LoginCaptchaWrongException e) {
    // return ApiResult.builder(ResultCode.LOGIN_CAPTCHA_WRONG);
    // }

    /**
     * Token无效
     */
    // @ExceptionHandler(value = TokenInvalidException.class)
    // public ApiResult<Void> handleTokenInvalidException(HttpServletRequest req,
    // TokenInvalidException e) {
    // return ApiResult.builder(ResultCode.TOKEN_INVALID);
    // }

    /**
     * RefreshToken无效
     */
    // @ExceptionHandler(value = RefreshTokenInvalidException.class)
    // public ApiResult<Void> handleRefreshTokenInvalidException(HttpServletRequest
    // req, RefreshTokenInvalidException e) {
    // return ApiResult.builder(ResultCode.REFRESH_TOKEN_INVALID);
    // }

    /**
     * 没有权限访问目标API
     */
    // @ExceptionHandler(value = UnauthorizedException.class)
    // public ApiResult<Void> handleUnauthorizedException(HttpServletRequest req,
    // UnauthorizedException e) {
    // return ApiResult.builder(ResultCode.UNAUTHORIZED);
    // }

    /**
     * 通用业务异常
     */
    @ExceptionHandler(value = BusinessException.class)
    public ApiResult<Void> handleBusinessException(HttpServletRequest req, BusinessException e) {
        return ApiResult.builder(e.getCode(), e.getMsg());
    }

    /**
     * 兜底异常处理
     */
    // @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    // @ExceptionHandler(Exception.class)
    // public String handleException(HttpServletRequest req, Exception e) {
    // e.printStackTrace();
    // return e.getMessage();
    // }

    /**
     * 参数绑定异常
     */
    @ExceptionHandler(value = BindException.class)
    public ApiResult<Void> handleMethodArgumentNotValidException(HttpServletRequest req, BindException e) {
        return ApiResult.success();
    }

    /**
     * 参数验证异常
     */
    @ExceptionHandler(value = MethodArgumentNotValidException.class)
    public ApiResult<Void> handleMethodArgumentNotValidException(HttpServletRequest req,
            MethodArgumentNotValidException e) {
        return ApiResult.builder(CommonApiResultCode.UNAUTHORIZED.getCode(), e.getMessage());
    }

    // /**
    // * 参数验证异常
    // */
    // @ExceptionHandler(value = ConstraintViolationException.class)
    // public CommonResult handleConstraintViolationException(HttpServletRequest
    // req, ConstraintViolationException e){
    // return CommonResult.builder(ResponseCode.SUCCESS);
    // }
    //
    // /**
    // * 参数类型异常
    // */
    // @ExceptionHandler(value = MissingServletRequestParameterException.class)
    // public CommonResult handleConstraintViolationException(HttpServletRequest
    // req, MissingServletRequestParameterException e){
    // return CommonResult.builder(ResponseCode.SUCCESS);
    // }
    //
    // /**
    // * 参数类型异常
    // */
    // @ExceptionHandler(value = MethodArgumentTypeMismatchException.class)
    // public CommonResult handleConstraintViolationException(HttpServletRequest
    // req, MethodArgumentTypeMismatchException e){
    // return CommonResult.builder(ResponseCode.SUCCESS);
    // }

    /**
     * RuntimeException异常处理
     */
    // @ExceptionHandler(value = RuntimeException.class)
    // public ApiResult<String> handleRuntimeException(HttpServletRequest req,
    // RuntimeException e){
    // return ApiResult.builder(ResultCode.RUNTIME_EXCEPTION, e.getMessage());
    // }

    /**
     * NullPointerException异常处理
     */
    @ExceptionHandler(value = NullPointerException.class)
    public ApiResult<Void> handleNullPointerException(HttpServletRequest req, NullPointerException e) {
        return ApiResult.builder(CommonApiResultCode.UNAUTHORIZED.getCode(), e.getMessage());
    }

}