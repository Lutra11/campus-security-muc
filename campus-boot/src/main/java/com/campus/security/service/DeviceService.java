package com.campus.security.service;

import com.campus.security.model.Device;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * 设备服务。
 *
 * 这里用内存 List 模拟 device 表。
 * 真实项目中通常会使用 MyBatis-Plus:
 * DeviceMapper.selectList(queryWrapper)
 */
@Service
public class DeviceService {

    private final List<Device> devices = new ArrayList<Device>();

    public DeviceService() {
        seed();
    }

    public List<Device> list(String deviceType, String status) {
        List<Device> result = new ArrayList<Device>();
        for (Device device : devices) {
            if (StringUtils.hasText(deviceType) && !deviceType.equalsIgnoreCase(device.getDeviceType())) {
                continue;
            }
            if (StringUtils.hasText(status) && !status.equalsIgnoreCase(device.getStatus())) {
                continue;
            }
            result.add(device);
        }
        return result;
    }

    public Device findByCode(String deviceCode) {
        for (Device device : devices) {
            if (device.getDeviceCode().equals(deviceCode)) {
                return device;
            }
        }
        return null;
    }

    public long countByStatus(String status) {
        long count = 0;
        for (Device device : devices) {
            if (status.equalsIgnoreCase(device.getStatus())) {
                count++;
            }
        }
        return count;
    }

    public long countAll() {
        return devices.size();
    }

    private void seed() {
        devices.add(new Device(1L, "CAMERA_001", "图书馆门前监控", "CAMERA", "东区", "图书馆",
                118.303900, 32.274300, "ONLINE", LocalDateTime.now().minusSeconds(30)));
        devices.add(new Device(2L, "CAMERA_002", "山下食堂监控", "CAMERA", "东区", "山下食堂",
                118.305100, 32.273900, "ONLINE", LocalDateTime.now().minusSeconds(20)));
        devices.add(new Device(3L, "FIRE_001", "图书馆消防栓", "FIRE_HYDRANT", "东区", "图书馆",
                118.304120, 32.274520, "ONLINE", LocalDateTime.now().minusMinutes(1)));
        devices.add(new Device(4L, "ELEVATOR_001", "信息楼电梯", "ELEVATOR", "西区", "信息楼",
                118.302600, 32.275100, "WARNING", LocalDateTime.now().minusMinutes(6)));
        devices.add(new Device(5L, "POWER_001", "配电室一号", "POWER_ROOM", "西区", "电气楼",
                118.301900, 32.274750, "OFFLINE", LocalDateTime.now().minusMinutes(15)));
    }
}
