package com.campus.security.dto;

import javax.validation.constraints.NotBlank;

/**
 * 登录请求。
 *
 * 学习项目中使用固定账号，真实项目应查询用户表并校验加密后的密码。
 */
public class LoginRequest {

    @NotBlank(message = "用户名不能为空")
    private String username;

    @NotBlank(message = "密码不能为空")
    private String password;

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
