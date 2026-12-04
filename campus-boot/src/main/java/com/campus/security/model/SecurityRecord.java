package com.campus.security.model;

import java.time.LocalDateTime;

/**
 * 安全备案表。
 *
 * 对应前端中已经出现的 records_table 接口：
 * 时间、单位、申请人、地点、简述。
 */
public class SecurityRecord {

    private Long id;
    private String unit;
    private String time;
    private String name;
    private String place;
    private String description;
    private LocalDateTime createdAt;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUnit() {
        return unit;
    }

    public void setUnit(String unit) {
        this.unit = unit;
    }

    public String getTime() {
        return time;
    }

    public void setTime(String time) {
        this.time = time;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPlace() {
        return place;
    }

    public void setPlace(String place) {
        this.place = place;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    /**
     * 兼容前端旧字段 describe。
     * 当前 Vue 表格里使用的是 prop="describe"，所以这里额外提供 getter。
     */
    public String getDescribe() {
        return description;
    }

    public void setDescribe(String describe) {
        this.description = describe;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
