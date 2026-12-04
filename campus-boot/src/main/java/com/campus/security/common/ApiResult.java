package com.campus.security.common;

/**
 * 统一接口响应结构。
 *
 * 为什么要统一：
 * 前端模块很多，如果每个接口都返回不同结构，前端处理成功、失败、空数据会很麻烦。
 * 统一成 code/message/data/timestamp 后，前端可以写统一拦截器处理。
 */
public class ApiResult<T> {

    private Integer code;
    private String message;
    private T data;
    private Long timestamp;

    public ApiResult() {
    }

    public ApiResult(Integer code, String message, T data) {
        this.code = code;
        this.message = message;
        this.data = data;
        this.timestamp = System.currentTimeMillis();
    }

    public static <T> ApiResult<T> success(T data) {
        return new ApiResult<T>(200, "success", data);
    }

    public static <T> ApiResult<T> success() {
        return new ApiResult<T>(200, "success", null);
    }

    public static <T> ApiResult<T> fail(Integer code, String message) {
        return new ApiResult<T>(code, message, null);
    }

    public Integer getCode() {
        return code;
    }

    public void setCode(Integer code) {
        this.code = code;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public T getData() {
        return data;
    }

    public void setData(T data) {
        this.data = data;
    }

    public Long getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(Long timestamp) {
        this.timestamp = timestamp;
    }
}
