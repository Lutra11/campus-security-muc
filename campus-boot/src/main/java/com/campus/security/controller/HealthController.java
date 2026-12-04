package com.campus.security.controller;

import com.campus.security.common.ApiResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 健康检查接口。
 *
 * 启动后访问 http://localhost:8102/api/health，
 * 如果返回 success，说明后端服务正常启动。
 */
@RestController
public class HealthController {

    @GetMapping("/api/health")
    public ApiResult<Map<String, Object>> health() {
        Map<String, Object> data = new LinkedHashMap<String, Object>();
        data.put("status", "UP");
        data.put("service", "campus-security-backend-reference");
        return ApiResult.success(data);
    }
}
