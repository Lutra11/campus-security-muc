package com.campus.security.model;

import java.time.LocalDateTime;

/**
 * 安全设备实体。
 *
 * 真实项目中可以对应 device 表：
 * 监控摄像头、消防栓、配电室、电梯、气象设备等都可以抽象为设备。
 */
public class Device {

    private Long id;
    private String deviceCode;
    private String deviceName;
    private String deviceType;
    private String campusArea;
    private String buildingName;
    private Double longitude;
    private Double latitude;
    private String status;
    private LocalDateTime lastHeartbeatTime;

    public Device() {
    }

    public Device(Long id, String deviceCode, String deviceName, String deviceType,
                  String campusArea, String buildingName, Double longitude,
                  Double latitude, String status, LocalDateTime lastHeartbeatTime) {
        this.id = id;
        this.deviceCode = deviceCode;
        this.deviceName = deviceName;
        this.deviceType = deviceType;
        this.campusArea = campusArea;
        this.buildingName = buildingName;
        this.longitude = longitude;
        this.latitude = latitude;
        this.status = status;
        this.lastHeartbeatTime = lastHeartbeatTime;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getDeviceCode() {
        return deviceCode;
    }

    public void setDeviceCode(String deviceCode) {
        this.deviceCode = deviceCode;
    }

    public String getDeviceName() {
        return deviceName;
    }

    public void setDeviceName(String deviceName) {
        this.deviceName = deviceName;
    }

    public String getDeviceType() {
        return deviceType;
    }

    public void setDeviceType(String deviceType) {
        this.deviceType = deviceType;
    }

    public String getCampusArea() {
        return campusArea;
    }

    public void setCampusArea(String campusArea) {
        this.campusArea = campusArea;
    }

    public String getBuildingName() {
        return buildingName;
    }

    public void setBuildingName(String buildingName) {
        this.buildingName = buildingName;
    }

    public Double getLongitude() {
        return longitude;
    }

    public void setLongitude(Double longitude) {
        this.longitude = longitude;
    }

    public Double getLatitude() {
        return latitude;
    }

    public void setLatitude(Double latitude) {
        this.latitude = latitude;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getLastHeartbeatTime() {
        return lastHeartbeatTime;
    }

    public void setLastHeartbeatTime(LocalDateTime lastHeartbeatTime) {
        this.lastHeartbeatTime = lastHeartbeatTime;
    }
}
