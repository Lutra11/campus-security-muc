package com.campus.security.service;

import com.campus.security.model.Device;
import com.campus.security.model.RiskEvent;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * GeoJSON 地图数据服务。
 *
 * 面试重点：
 * 前端地图不应该直接依赖数据库实体，而应该拿标准 GeoJSON。
 * - 设备点位：Point
 * - 风险事件：Point
 * - 巡逻路线/管线：LineString
 * - 校园区域：Polygon
 */
@Service
public class MapFeatureService {

    private final DeviceService deviceService;
    private final RiskEventService riskEventService;

    public MapFeatureService(DeviceService deviceService, RiskEventService riskEventService) {
        this.deviceService = deviceService;
        this.riskEventService = riskEventService;
    }

    public Map<String, Object> devicesAsGeoJson(String deviceType, String status) {
        List<Map<String, Object>> features = new ArrayList<Map<String, Object>>();
        for (Device device : deviceService.list(deviceType, status)) {
            Map<String, Object> properties = new LinkedHashMap<String, Object>();
            properties.put("id", device.getId());
            properties.put("deviceCode", device.getDeviceCode());
            properties.put("deviceName", device.getDeviceName());
            properties.put("deviceType", device.getDeviceType());
            properties.put("campusArea", device.getCampusArea());
            properties.put("buildingName", device.getBuildingName());
            properties.put("status", device.getStatus());
            features.add(pointFeature(properties, device.getLongitude(), device.getLatitude()));
        }
        return featureCollection(features);
    }

    public Map<String, Object> riskEventsAsGeoJson(String status) {
        List<Map<String, Object>> features = new ArrayList<Map<String, Object>>();
        for (RiskEvent event : riskEventService.listAll()) {
            if (status != null && status.length() > 0 && !status.equalsIgnoreCase(event.getStatus())) {
                continue;
            }

            Map<String, Object> properties = new LinkedHashMap<String, Object>();
            properties.put("id", event.getId());
            properties.put("eventType", event.getEventType());
            properties.put("riskLevel", event.getRiskLevel());
            properties.put("title", event.getTitle());
            properties.put("description", event.getDescription());
            properties.put("status", event.getStatus());
            properties.put("deviceCode", event.getDeviceCode());
            properties.put("occurredAt", event.getOccurredAt());
            features.add(pointFeature(properties, event.getLongitude(), event.getLatitude()));
        }
        return featureCollection(features);
    }

    public Map<String, Object> campusPolygon() {
        Map<String, Object> properties = new LinkedHashMap<String, Object>();
        properties.put("name", "校园范围");
        properties.put("areaType", "campus");

        List<List<Double>> ring = new ArrayList<List<Double>>();
        ring.add(Arrays.asList(118.3000, 32.2720));
        ring.add(Arrays.asList(118.3070, 32.2720));
        ring.add(Arrays.asList(118.3070, 32.2780));
        ring.add(Arrays.asList(118.3000, 32.2780));
        ring.add(Arrays.asList(118.3000, 32.2720));

        List<Object> coordinates = new ArrayList<Object>();
        coordinates.add(ring);

        List<Map<String, Object>> features = new ArrayList<Map<String, Object>>();
        features.add(feature(properties, "Polygon", coordinates));
        return featureCollection(features);
    }

    public Map<String, Object> patrolLines() {
        Map<String, Object> properties = new LinkedHashMap<String, Object>();
        properties.put("lineId", 1);
        properties.put("lineName", "东区巡逻路线");
        properties.put("guardName", "张国强");

        List<List<Double>> coordinates = new ArrayList<List<Double>>();
        coordinates.add(Arrays.asList(118.3030, 32.2730));
        coordinates.add(Arrays.asList(118.3040, 32.2740));
        coordinates.add(Arrays.asList(118.3050, 32.2745));
        coordinates.add(Arrays.asList(118.3060, 32.2750));

        List<Map<String, Object>> features = new ArrayList<Map<String, Object>>();
        features.add(feature(properties, "LineString", coordinates));
        return featureCollection(features);
    }

    private Map<String, Object> featureCollection(List<Map<String, Object>> features) {
        Map<String, Object> result = new LinkedHashMap<String, Object>();
        result.put("type", "FeatureCollection");
        result.put("features", features);
        return result;
    }

    private Map<String, Object> pointFeature(Map<String, Object> properties, Double longitude, Double latitude) {
        return feature(properties, "Point", Arrays.asList(longitude, latitude));
    }

    private Map<String, Object> feature(Map<String, Object> properties, String geometryType, Object coordinates) {
        Map<String, Object> geometry = new LinkedHashMap<String, Object>();
        geometry.put("type", geometryType);
        geometry.put("coordinates", coordinates);

        Map<String, Object> feature = new LinkedHashMap<String, Object>();
        feature.put("type", "Feature");
        feature.put("properties", properties);
        feature.put("geometry", geometry);
        return feature;
    }
}
