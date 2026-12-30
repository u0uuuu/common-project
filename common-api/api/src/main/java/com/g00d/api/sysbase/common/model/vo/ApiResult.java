package com.g00d.api.sysbase.common.model.vo;

import com.g00d.api.sysbase.common.enums.CommonApiResultCode;
import com.g00d.api.sysbase.common.enums.IApiResultCode;

import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 通用返回结果
 */
@Data
@NoArgsConstructor
public class ApiResult<T> {
    /**
     * 消息状态码
     */
    private int code;

    /**
     * 消息内容
     */
    private String msg;

    /**
     * 数据对象
     */
    private T data;

    public ApiResult(int code, String msg, T data) {
        this.code = code;
        this.msg = msg;
        this.data = data;
    }

    public ApiResult(IApiResultCode resultCode) {
        this.code = resultCode.getCode();
        this.msg = resultCode.getMsg();
    }

    public static <T> ApiResult<T> success(T data) {
        return new ApiResult<T>(CommonApiResultCode.SUCCESS.getCode(), CommonApiResultCode.SUCCESS.getMsg(), data);
    }

    public static <T> ApiResult<T> success() {
        return new ApiResult<T>(CommonApiResultCode.SUCCESS.getCode(), CommonApiResultCode.SUCCESS.getMsg(), null);
    }

    public static <T> ApiResult<T> builder(IApiResultCode resultCode) {
        return new ApiResult<T>(resultCode.getCode(), resultCode.getMsg(), null);
    }

    public static ApiResult<Void> builder(int i, String msg2) {
        return new ApiResult<Void>(i, msg2, null);
    }

}
