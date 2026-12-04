package com.campus.security.service;

import com.campus.security.dto.CreateSecurityRecordRequest;
import com.campus.security.exception.BusinessException;
import com.campus.security.model.SecurityRecord;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

/**
 * 安全备案服务。
 *
 * 用内存 Map 模拟 records_table 表。
 */
@Service
public class SecurityRecordService {

    private final Map<Long, SecurityRecord> repository = new ConcurrentHashMap<Long, SecurityRecord>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    public SecurityRecordService() {
        addSeed("后勤处", "2026-05-12 09:00", "张老师", "图书馆", "消防设施检修备案");
        addSeed("保卫处", "2026-05-12 10:00", "李老师", "山下食堂", "监控设备巡检备案");
    }

    public List<SecurityRecord> list() {
        List<SecurityRecord> list = new ArrayList<SecurityRecord>(repository.values());
        Collections.sort(list, new Comparator<SecurityRecord>() {
            @Override
            public int compare(SecurityRecord o1, SecurityRecord o2) {
                return o2.getId().compareTo(o1.getId());
            }
        });
        return list;
    }

    public SecurityRecord add(CreateSecurityRecordRequest request) {
        SecurityRecord record = new SecurityRecord();
        record.setId(idGenerator.getAndIncrement());
        record.setUnit(request.getUnit());
        record.setTime(request.getTime());
        record.setName(request.getName());
        record.setPlace(request.getPlace());
        record.setDescription(request.getDescription());
        record.setCreatedAt(LocalDateTime.now());
        repository.put(record.getId(), record);
        return record;
    }

    public void delete(Long id) {
        SecurityRecord removed = repository.remove(id);
        if (removed == null) {
            throw new BusinessException(404, "安全备案不存在");
        }
    }

    private void addSeed(String unit, String time, String name, String place, String description) {
        CreateSecurityRecordRequest request = new CreateSecurityRecordRequest();
        request.setUnit(unit);
        request.setTime(time);
        request.setName(name);
        request.setPlace(place);
        request.setDescription(description);
        add(request);
    }
}
