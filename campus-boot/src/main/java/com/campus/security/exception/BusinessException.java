package com.campus.security.exception;

/**
 * 业务异常。
 *
 * 业务异常和系统异常要区分：
 * - 业务异常：参数不合法、数据不存在、状态不允许操作。
 * - 系统异常：空指针、数据库连接失败、未知错误。
 */
public class BusinessException extends RuntimeException {

    private final int code;

    public BusinessException(String message) {
        this(400, message);
    }

    public BusinessException(int code, String message) {
        super(message);
        this.code = code;
    }

    public int getCode() {
        return code;
    }
}
