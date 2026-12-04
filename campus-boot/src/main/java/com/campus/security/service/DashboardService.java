package com.campus.security.service;

import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 大屏统计聚合服务。
 *
 * 大屏首页通常需要多个指标，如果每个指标都单独请求一个接口，会增加前后端压力。
 * 所以可以设计 dashboard/overview 聚合接口。
 */
@Service
public class DashboardService {

    private final DeviceService deviceService;
    private final RiskEventService riskEventService;

    public DashboardService(DeviceService deviceService, RiskEventService riskEventService) {
        this.deviceService = deviceService;
        this.riskEventService = riskEventService;
    }

    public Map<String, Object> overview() {
        Map<String, Object> result = new LinkedHashMap<String, Object>();
        result.put("deviceTotal", deviceService.countAll());
        result.put("deviceOnline", deviceService.countByStatus("ONLINE"));
        result.put("deviceWarning", deviceService.countByStatus("WARNING"));
        result.put("deviceOffline", deviceService.countByStatus("OFFLINE"));
        result.put("riskStatistics", riskEventService.statistics());
        result.put("riskTrend", riskEventService.riskCountTrend());
        return result;
    }
}
