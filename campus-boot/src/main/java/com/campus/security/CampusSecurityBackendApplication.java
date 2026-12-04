package com.campus.security;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * 后端参考工程启动类。
 *
 * 面试复习时可以这样理解：
 * 1. Controller 层接收前端请求。
 * 2. Service 层处理业务逻辑。
 * 3. 现在用内存集合模拟数据库，真实项目中替换为 MySQL + MyBatis-Plus。
 * 4. WebSocket 用于风险预警实时推送。
 */
@SpringBootApplication
public class CampusSecurityBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(CampusSecurityBackendApplication.class, args);
    }
}
