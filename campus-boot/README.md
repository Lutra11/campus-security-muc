# 校园安全信息管理系统后端参考工程

这个目录是为面试复习准备的 Java 后端参考程序，不影响根目录下现有 Vue 前端项目。

## 1. 这个后端示例包含什么

- Spring Boot REST API
- 统一响应结构 `ApiResult`
- 分页结构 `PageResult`
- 全局异常处理 `GlobalExceptionHandler`
- 风险事件接口
- 安全备案表接口
- 大屏统计接口
- GeoJSON 地图数据接口
- WebSocket 实时预警推送
- 用内存 Map 模拟数据库
- 用内存 TTL Map 模拟 Redis 预警去重

## 2. 为什么用内存数据

这是学习参考工程，重点是理解后端结构和面试口径。为了降低运行门槛，暂时没有接 MySQL、Redis、MyBatis-Plus。

真实项目中可以这样替换：

- `ConcurrentHashMap` 替换为 MySQL 表和 Mapper。
- `AlertDedupService` 中的内存去重替换为 Redis `SETNX + EXPIRE`。
- 图片、视频资源地址替换为文件服务器或对象存储 URL。

## 3. 运行方式

你的电脑需要安装 Maven。

```bash
cd backend-reference
mvn spring-boot:run
```

启动后默认端口：

```text
http://localhost:8102
```

根 Vue 项目里 `src/store/index.js` 的后端地址也是 `http://127.0.0.1:8102`，所以端口保持一致。

## 4. 常用接口

```text
GET  /api/dashboard/overview
GET  /api/risk-events?pageNo=1&pageSize=10
POST /api/risk-events
PUT  /api/risk-events/{id}/handle
GET  /api/map/devices
GET  /api/map/risk-events
GET  /api/security-records
POST /api/security-records
POST /api/alerts/mock
```

兼容前端原型中的旧接口：

```text
GET  /records_table
POST /records_table/add
GET  /records_table/del/{id}
GET  /data/RiskCount.json
```

## 5. WebSocket 预警

连接地址：

```text
ws://localhost:8102/ws/alert
```

订阅主题：

```text
/topic/alerts
```

你可以调用下面接口模拟一条预警：

```bash
curl -X POST "http://localhost:8102/api/alerts/mock?eventType=CROWD&deviceCode=CAMERA_001"
```

## 6. 建议学习顺序

1. 先看 `common` 包：统一响应、分页、业务异常。
2. 再看 `exception` 包：全局异常处理。
3. 看 `model` 和 `dto` 包：实体和请求/响应对象。
4. 看 `service` 包：核心业务逻辑。
5. 看 `controller` 包：接口如何暴露给前端。
6. 最后看 `config/WebSocketConfig.java` 和 `service/AlertPushService.java`：实时预警推送。
