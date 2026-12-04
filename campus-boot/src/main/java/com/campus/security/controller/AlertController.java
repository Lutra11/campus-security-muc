package com.campus.security.controller;

import com.campus.security.common.ApiResult;
import com.campus.security.model.RiskEvent;
import com.campus.security.service.RiskEventService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * 预警模拟接口。
 *
 * 学习用：调用这个接口可以模拟设备上报风险事件，并触发 WebSocket 推送。
 */
@RestController
@RequestMapping("/api/alerts")
public class AlertController {

    private final RiskEventService riskEventService;

    public AlertController(RiskEventService riskEventService) {
        this.riskEventService = riskEventService;
    }

    @PostMapping("/mock")
    public ApiResult<RiskEvent> mockAlert(@RequestParam(defaultValue = "CROWD") String eventType,
                                          @RequestParam(defaultValue = "CAMERA_001") String deviceCode) {
        return ApiResult.success(riskEventService.mockAlert(eventType, deviceCode));
    }
}
