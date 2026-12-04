package com.campus.security.controller;

import com.campus.security.common.ApiResult;
import com.campus.security.dto.CreateSecurityRecordRequest;
import com.campus.security.model.SecurityRecord;
import com.campus.security.service.SecurityRecordService;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import javax.validation.Valid;
import java.util.List;

/**
 * 安全备案表接口。
 *
 * /api/security-records 是推荐的新接口。
 * /records_table* 是为了兼容当前前端原型中已有的旧接口命名。
 */
@RestController
public class SecurityRecordController {

    private final SecurityRecordService securityRecordService;

    public SecurityRecordController(SecurityRecordService securityRecordService) {
        this.securityRecordService = securityRecordService;
    }

    @GetMapping("/api/security-records")
    public ApiResult<List<SecurityRecord>> list() {
        return ApiResult.success(securityRecordService.list());
    }

    @PostMapping("/api/security-records")
    public ApiResult<SecurityRecord> add(@RequestBody @Valid CreateSecurityRecordRequest request) {
        return ApiResult.success(securityRecordService.add(request));
    }

    @DeleteMapping("/api/security-records/{id}")
    public ApiResult<Void> delete(@PathVariable Long id) {
        securityRecordService.delete(id);
        return ApiResult.success();
    }

    /**
     * 旧接口：前端当前 axios 直接期望 response.data 是数组，所以这里不套 ApiResult。
     */
    @GetMapping("/records_table")
    public List<SecurityRecord> legacyList() {
        return securityRecordService.list();
    }

    @PostMapping("/records_table/add")
    public SecurityRecord legacyAdd(@RequestBody @Valid CreateSecurityRecordRequest request) {
        return securityRecordService.add(request);
    }

    @GetMapping("/records_table/del/{id}")
    public String legacyDelete(@PathVariable Long id) {
        securityRecordService.delete(id);
        return "ok";
    }
}
