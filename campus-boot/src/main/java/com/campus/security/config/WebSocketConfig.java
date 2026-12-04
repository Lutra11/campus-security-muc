package com.campus.security.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

/**
 * WebSocket/STOMP 配置。
 *
 * 前端连接地址：ws://localhost:8102/ws/alert
 * 前端订阅主题：/topic/alerts
 *
 * STOMP 的好处是把原始 WebSocket 包装成“订阅/发布”的消息模型，
 * 对实时预警大屏这种场景比较直观。
 */
@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        registry.addEndpoint("/ws/alert")
                .setAllowedOriginPatterns("*");
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        // 服务端（后端)向 /topic 开头的主题广播消息。
        registry.enableSimpleBroker("/topic");
        // 客户端（前端）如果要向后端发消息，可以发到 /app 开头的地址。
        registry.setApplicationDestinationPrefixes("/app");
    }
}
