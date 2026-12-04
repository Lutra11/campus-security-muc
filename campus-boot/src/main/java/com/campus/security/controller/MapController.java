package com.campus.security.controller;

import com.campus.security.common.ApiResult;
import com.campus.security.service.MapFeatureService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * 地图数据接口。
 *
 * 这里展示两种返回方式：
 * 1. /api/map/* 返回 ApiResult 包装，适合普通前后端接口。
 * 2. /geojson/*.json 返回原始 GeoJSON，适合 Mapbox/Cesium 直接作为数据源加载。
 */
@RestController
public class MapController {

    private final MapFeatureService mapFeatureService;

    public MapController(MapFeatureService mapFeatureService) {
        this.mapFeatureService = mapFeatureService;
    }

    @GetMapping("/api/map/campus")
    public ApiResult<Map<String, Object>> campus() {
        return ApiResult.success(mapFeatureService.campusPolygon());
    }

    @GetMapping("/api/map/devices")
    public ApiResult<Map<String, Object>> devices(@RequestParam(required = false) String deviceType,
                                                  @RequestParam(required = false) String status) {
        return ApiResult.success(mapFeatureService.devicesAsGeoJson(deviceType, status));
    }

    @GetMapping("/api/map/risk-events")
    public ApiResult<Map<String, Object>> riskEvents(@RequestParam(required = false) String status) {
        return ApiResult.success(mapFeatureService.riskEventsAsGeoJson(status));
    }

    @GetMapping("/api/map/patrol-lines")
    public ApiResult<Map<String, Object>> patrolLines() {
        return ApiResult.success(mapFeatureService.patrolLines());
    }

    @GetMapping("/geojson/campus.json")
    public Map<String, Object> rawCampus() {
        return mapFeatureService.campusPolygon();
    }

    @GetMapping("/geojson/devices.json")
    public Map<String, Object> rawDevices(@RequestParam(required = false) String deviceType,
                                          @RequestParam(required = false) String status) {
        return mapFeatureService.devicesAsGeoJson(deviceType, status);
    }

    @GetMapping("/geojson/risk-events.json")
    public Map<String, Object> rawRiskEvents(@RequestParam(required = false) String status) {
        return mapFeatureService.riskEventsAsGeoJson(status);
    }

    @GetMapping("/geojson/patrol-lines.json")
    public Map<String, Object> rawPatrolLines() {
        return mapFeatureService.patrolLines();
    }
}
