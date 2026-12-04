package com.campus.security.service;

import com.campus.security.common.PageResult;
import com.campus.security.dto.AlertMessage;
import com.campus.security.dto.CreateRiskEventRequest;
import com.campus.security.dto.HandleRiskEventRequest;
import com.campus.security.exception.BusinessException;
import com.campus.security.model.Device;
import com.campus.security.model.RiskEvent;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

/**
 * 风险事件服务。
 *
 * 学习重点：
 * 1. 风险事件先落库，再 WebSocket 推送。
 * 2. 通过 Redis/内存 TTL 做短时间去重。
 * 3. 查询接口支持分页和条件过滤。
 */
@Service
public class RiskEventService {

    private final Map<Long, RiskEvent> repository = new ConcurrentHashMap<Long, RiskEvent>();
    private final AtomicLong idGenerator = new AtomicLong(1000);
    private final AlertDedupService alertDedupService;
    private final AlertPushService alertPushService;
    private final DeviceService deviceService;

    public RiskEventService(AlertDedupService alertDedupService,
                            AlertPushService alertPushService,
                            DeviceService deviceService) {
        this.alertDedupService = alertDedupService;
        this.alertPushService = alertPushService;
        this.deviceService = deviceService;
        seed();
    }

    public PageResult<RiskEvent> page(String eventType, String riskLevel, String status, int pageNo, int pageSize) {
        if (pageNo < 1) {
            pageNo = 1;
        }
        if (pageSize < 1) {
            pageSize = 10;
        }
        pageSize = Math.min(pageSize, 100);

        List<RiskEvent> filtered = new ArrayList<RiskEvent>();
        for (RiskEvent event : repository.values()) {
            if (StringUtils.hasText(eventType) && !eventType.equalsIgnoreCase(event.getEventType())) {
                continue;
            }
            if (StringUtils.hasText(riskLevel) && !riskLevel.equalsIgnoreCase(event.getRiskLevel())) {
                continue;
            }
            if (StringUtils.hasText(status) && !status.equalsIgnoreCase(event.getStatus())) {
                continue;
            }
            filtered.add(event);
        }

        Collections.sort(filtered, new Comparator<RiskEvent>() {
            @Override
            public int compare(RiskEvent o1, RiskEvent o2) {
                return o2.getOccurredAt().compareTo(o1.getOccurredAt());
            }
        });

        long offset = (long) (pageNo - 1) * pageSize;
        int fromIndex = (int) Math.min(offset, filtered.size());
        int toIndex = Math.min(fromIndex + pageSize, filtered.size());
        return new PageResult<RiskEvent>(filtered.subList(fromIndex, toIndex), filtered.size(), pageNo, pageSize);
    }

    public List<RiskEvent> listAll() {
        return new ArrayList<RiskEvent>(repository.values());
    }

    public RiskEvent getById(Long id) {
        RiskEvent event = repository.get(id);
        if (event == null) {
            throw new BusinessException(404, "风险事件不存在");
        }
        return event;
    }

    public RiskEvent create(CreateRiskEventRequest request) {
        RiskEvent event = new RiskEvent();
        event.setId(idGenerator.incrementAndGet());
        event.setEventType(request.getEventType());
        event.setRiskLevel(request.getRiskLevel());
        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setDeviceCode(request.getDeviceCode());
        event.setLongitude(request.getLongitude());
        event.setLatitude(request.getLatitude());
        event.setImageUrl(request.getImageUrl());
        event.setVideoUrl(request.getVideoUrl());
        event.setStatus("UNHANDLED");
        event.setOccurredAt(LocalDateTime.now());

        repository.put(event.getId(), event);
        pushIfNotDuplicate(event);
        return event;
    }

    public RiskEvent handle(Long id, HandleRiskEventRequest request) {
        RiskEvent event = getById(id);
        event.setStatus("HANDLED");
        event.setHandledAt(LocalDateTime.now());
        event.setHandlerName(request.getHandlerName());
        event.setHandleRemark(request.getHandleRemark());
        return event;
    }

    public RiskEvent mockAlert(String eventType, String deviceCode) {
        Device device = deviceService.findByCode(deviceCode);
        if (device == null) {
            throw new BusinessException(404, "设备不存在，无法模拟预警");
        }

        CreateRiskEventRequest request = new CreateRiskEventRequest();
        request.setEventType(eventType);
        request.setRiskLevel("HIGH");
        request.setTitle("模拟预警：" + eventType);
        request.setDescription(device.getDeviceName() + " 上报了一条模拟风险事件");
        request.setDeviceCode(device.getDeviceCode());
        request.setLongitude(device.getLongitude());
        request.setLatitude(device.getLatitude());
        request.setImageUrl("/static/mock-alert.jpg");
        request.setVideoUrl("/static/mock-alert.mp4");
        return create(request);
    }

    public Map<String, Object> statistics() {
        Map<String, Object> result = new LinkedHashMap<String, Object>();
        result.put("total", repository.size());
        result.put("unhandled", countByStatus("UNHANDLED"));
        result.put("handled", countByStatus("HANDLED"));
        result.put("highLevel", countByLevel("HIGH"));
        return result;
    }

    public List<Map<String, Object>> riskCountTrend() {
        List<Map<String, Object>> list = new ArrayList<Map<String, Object>>();
        addTrendItem(list, "05-08", 12);
        addTrendItem(list, "05-09", 18);
        addTrendItem(list, "05-10", 9);
        addTrendItem(list, "05-11", 15);
        addTrendItem(list, "05-12", repository.size());
        return list;
    }

    private void pushIfNotDuplicate(RiskEvent event) {
        // 60 秒内，同一设备同一类型事件只推送一次。
        boolean needPush = alertDedupService.firstArrive(event.getEventType(), event.getDeviceCode(), 60);
        if (needPush) {
            alertPushService.pushAlert(toAlertMessage(event));
        }
    }

    private AlertMessage toAlertMessage(RiskEvent event) {
        AlertMessage message = new AlertMessage();
        message.setEventId(event.getId());
        message.setEventType(event.getEventType());
        message.setLevel(event.getRiskLevel());
        message.setTitle(event.getTitle());
        message.setDescription(event.getDescription());
        message.setDeviceCode(event.getDeviceCode());
        message.setLongitude(event.getLongitude());
        message.setLatitude(event.getLatitude());
        message.setImageUrl(event.getImageUrl());
        message.setVideoUrl(event.getVideoUrl());
        message.setOccurredAt(event.getOccurredAt());
        return message;
    }

    private long countByStatus(String status) {
        long count = 0;
        for (RiskEvent event : repository.values()) {
            if (status.equals(event.getStatus())) {
                count++;
            }
        }
        return count;
    }

    private long countByLevel(String level) {
        long count = 0;
        for (RiskEvent event : repository.values()) {
            if (level.equals(event.getRiskLevel())) {
                count++;
            }
        }
        return count;
    }

    private void addTrendItem(List<Map<String, Object>> list, String name, Number value) {
        Map<String, Object> item = new LinkedHashMap<String, Object>();
        item.put("name", name);
        item.put("value", value);
        list.add(item);
    }

    private void seed() {
        addSeedEvent("CROWD", "HIGH", "图书馆门前人员聚集", "图书馆门前出现短时间人员聚集", "CAMERA_001",
                118.303900, 32.274300, "UNHANDLED", LocalDateTime.now().minusMinutes(8));
        addSeedEvent("DEVICE_OFFLINE", "MEDIUM", "配电室设备离线", "配电室一号设备心跳超时", "POWER_001",
                118.301900, 32.274750, "UNHANDLED", LocalDateTime.now().minusMinutes(20));
        addSeedEvent("UNKNOWN_PERSON", "HIGH", "未知人员进入", "山下食堂附近识别到未知人员", "CAMERA_002",
                118.305100, 32.273900, "HANDLED", LocalDateTime.now().minusHours(1));
    }

    private void addSeedEvent(String type, String level, String title, String description, String deviceCode,
                              Double longitude, Double latitude, String status, LocalDateTime occurredAt) {
        RiskEvent event = new RiskEvent();
        event.setId(idGenerator.incrementAndGet());
        event.setEventType(type);
        event.setRiskLevel(level);
        event.setTitle(title);
        event.setDescription(description);
        event.setDeviceCode(deviceCode);
        event.setLongitude(longitude);
        event.setLatitude(latitude);
        event.setImageUrl("/static/event-" + event.getId() + ".jpg");
        event.setVideoUrl("/static/event-" + event.getId() + ".mp4");
        event.setStatus(status);
        event.setOccurredAt(occurredAt);
        repository.put(event.getId(), event);
    }
}
