package com.campus.security.controller;

import com.campus.security.common.ApiResult;
import com.campus.security.dto.LoginRequest;
import com.campus.security.exception.BusinessException;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.beans.factory.annotation.Value;

import javax.validation.Valid;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 登录认证接口。
 *
 * 面试扩展：
 * 可以说真实项目中会接 Spring Security + JWT + RBAC 权限模型。
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Value("${spring.security.demo-login.username}")
    private String demoUsername;

    @Value("${spring.security.demo-login.password}")
    private String demoPassword;

    @Value("${spring.security.demo-login.token}")
    private String demoToken;

    @PostMapping("/login")
    public ApiResult<Map<String, Object>> login(@RequestBody @Valid LoginRequest request) {
        if (!demoUsername.equals(request.getUsername()) || !demoPassword.equals(request.getPassword())) {
            throw new BusinessException(401, "用户名或密码错误");
        }

        Map<String, Object> data = new LinkedHashMap<String, Object>();
        data.put("token", demoToken);
        data.put("userId", 1L);
        data.put("username", demoUsername);
        data.put("role", "SECURITY_ADMIN");
        return ApiResult.success(data);
    }

    @GetMapping("/me")
    public ApiResult<Map<String, Object>> me() {
        Map<String, Object> data = new LinkedHashMap<String, Object>();
        data.put("userId", 1L);
        data.put("username", demoUsername);
        data.put("role", "SECURITY_ADMIN");
        data.put("nickname", "校园安全管理员");
        return ApiResult.success(data);
    }
}
