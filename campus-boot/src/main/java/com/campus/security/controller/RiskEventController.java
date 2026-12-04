package com.campus.security.controller;

import com.campus.security.common.ApiResult;
import com.campus.security.common.PageResult;
import com.campus.security.dto.CreateRiskEventRequest;
import com.campus.security.dto.HandleRiskEventRequest;
import com.campus.security.model.RiskEvent;
import com.campus.security.service.RiskEventService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import javax.validation.Valid;
import java.util.Map;

/**
 * 风险事件接口。
 *
 * 对应前端“危险预警”“应急处理”“案件分析”等模块。
 */
@RestController
@RequestMapping("/api/risk-events")
public class RiskEventController {

    private final RiskEventService riskEventService;

    public RiskEventController(RiskEventService riskEventService) {
        this.riskEventService = riskEventService;
    }

    @GetMapping
    public ApiResult<PageResult<RiskEvent>> page(@RequestParam(required = false) String eventType,
                                                 @RequestParam(required = false) String riskLevel,
                                                 @RequestParam(required = false) String status,
                                                 @RequestParam(defaultValue = "1") int pageNo,
                                                 @RequestParam(defaultValue = "10") int pageSize) {
        return ApiResult.success(riskEventService.page(eventType, riskLevel, status, pageNo, pageSize));
    }

    @GetMapping("/{id}")
    public ApiResult<RiskEvent> detail(@PathVariable Long id) {
        return ApiResult.success(riskEventService.getById(id));
    }

    @PostMapping
    public ApiResult<RiskEvent> create(@RequestBody @Valid CreateRiskEventRequest request) {
        return ApiResult.success(riskEventService.create(request));
    }

    @PutMapping("/{id}/handle")
    public ApiResult<RiskEvent> handle(@PathVariable Long id,
                                       @RequestBody @Valid HandleRiskEventRequest request) {
        return ApiResult.success(riskEventService.handle(id, request));
    }

    @GetMapping("/statistics")
    public ApiResult<Map<String, Object>> statistics() {
        return ApiResult.success(riskEventService.statistics());
    }
}
