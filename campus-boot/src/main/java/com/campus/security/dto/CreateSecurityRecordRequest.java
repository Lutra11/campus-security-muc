package com.campus.security.dto;

import com.fasterxml.jackson.annotation.JsonAlias;

import javax.validation.constraints.NotBlank;

/**
 * 新增安全备案请求。
 *
 * JsonAlias 用来兼容前端旧字段 describe：
 * 旧前端传 describe，后端仍然能映射到 description。
 */
public class CreateSecurityRecordRequest {

    @NotBlank(message = "单位不能为空")
    private String unit;

    @NotBlank(message = "时间不能为空")
    private String time;

    @NotBlank(message = "申请人不能为空")
    private String name;

    @NotBlank(message = "地点不能为空")
    private String place;

    @JsonAlias("describe")
    private String description;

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
}
