package com.campus.security.service;

import com.campus.security.dto.AlertMessage;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

/**
 * WebSocket 预警推送服务。
 *
 * 后端业务代码只需要调用 pushAlert，真正的 WebSocket 发送细节封装在这里。
 */
@Service
public class AlertPushService {

    private final SimpMessagingTemplate messagingTemplate;

    public AlertPushService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    public void pushAlert(AlertMessage message) {
        // 前端订阅 /topic/alerts 后，可以实时收到这里推送的消息。
        messagingTemplate.convertAndSend("/topic/alerts", message);
    }
}
