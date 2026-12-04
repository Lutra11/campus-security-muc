package com.campus.security.controller;

import com.campus.security.common.ApiResult;
import com.campus.security.service.DashboardService;
import com.campus.security.service.RiskEventService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * 大屏统计接口。
 */
@RestController
public class DashboardController {

    private final DashboardService dashboardService;
    private final RiskEventService riskEventService;

    public DashboardController(DashboardService dashboardService, RiskEventService riskEventService) {
        this.dashboardService = dashboardService;
        this.riskEventService = riskEventService;
    }

    @GetMapping("/api/dashboard/overview")
    public ApiResult<Map<String, Object>> overview() {
        return ApiResult.success(dashboardService.overview());
    }

    @GetMapping("/api/statistics/risk-count")
    public ApiResult<List<Map<String, Object>>> riskCount() {
        return ApiResult.success(riskEventService.riskCountTrend());
    }

    /**
     * 兼容前端旧代码：src/views/main_win/risk_judge/risk_info_win/event_statistics_line.vue
     * 旧代码请求 /data/RiskCount.json，并期望返回 [{ name, value }] 数组。
     */
    @GetMapping("/data/RiskCount.json")
    public List<Map<String, Object>> legacyRiskCount() {
        return riskEventService.riskCountTrend();
    }
}
