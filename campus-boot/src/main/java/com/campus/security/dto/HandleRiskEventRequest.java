package com.campus.security.dto;

import javax.validation.constraints.NotBlank;

/**
 * 风险事件处理请求。
 *
 * 事件闭环：未处理 -> 处理中/已处理。
 */
public class HandleRiskEventRequest {

    @NotBlank(message = "处理人不能为空")
    private String handlerName;

    private String handleRemark;

    public String getHandlerName() {
        return handlerName;
    }

    public void setHandlerName(String handlerName) {
        this.handlerName = handlerName;
    }

    public String getHandleRemark() {
        return handleRemark;
    }

    public void setHandleRemark(String handleRemark) {
        this.handleRemark = handleRemark;
    }
}
