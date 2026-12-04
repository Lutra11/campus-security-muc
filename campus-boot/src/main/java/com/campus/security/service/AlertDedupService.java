package com.campus.security.service;

import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.util.Iterator;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * 预警去重服务。
 *
 * 这里用 ConcurrentHashMap 模拟 Redis TTL。
 * 真实项目建议用 Redis:
 *
 * SET alert:dedup:{eventType}:{deviceCode} 1 NX EX 60
 *
 * NX 表示 Key 不存在才设置成功，EX 表示设置过期时间。
 */
@Service
public class AlertDedupService {

    private final Map<String, Long> expireAtMap = new ConcurrentHashMap<String, Long>();

    /**
     * @return true 表示这是一条新预警，需要推送；false 表示短时间内重复，不推送。
     */
    public boolean firstArrive(String eventType, String deviceCode, long ttlSeconds) {
        cleanExpiredKeys();

        String safeDeviceCode = StringUtils.hasText(deviceCode) ? deviceCode : "UNKNOWN_DEVICE";
        String key = "alert:dedup:" + eventType + ":" + safeDeviceCode;
        long now = System.currentTimeMillis();
        long newExpireAt = now + ttlSeconds * 1000;
        AtomicBoolean firstArrival = new AtomicBoolean(false);

        expireAtMap.compute(key, (ignored, expireAt) -> {
            if (expireAt == null || expireAt <= now) {
                firstArrival.set(true);
                return newExpireAt;
            }
            return expireAt;
        });
        return firstArrival.get();
    }

    private void cleanExpiredKeys() {
        long now = System.currentTimeMillis();
        Iterator<Map.Entry<String, Long>> iterator = expireAtMap.entrySet().iterator();
        while (iterator.hasNext()) {
            Map.Entry<String, Long> entry = iterator.next();
            if (entry.getValue() <= now) {
                expireAtMap.remove(entry.getKey(), entry.getValue());
            }
        }
    }
}
