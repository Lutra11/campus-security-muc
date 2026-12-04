# 校园安全监测预警平台（campus-security-muc）

中央民族大学丰台校区 3D 数字孪生校园安全监测预警平台。Vue 3 + Three.js 程序化三维场景（新中式建筑/实体道路/植被/地面整块上色），Spring Boot 参考后端。

**在线演示**: https://lutra11.github.io/campus-security-muc/ （账号 admin / 密码 123456）

## 技术栈

| 层 | 技术 |
|---|---|
| 前端 | Vue 3 + Vue Router (hash) + Vuex + Element Plus + ECharts |
| 3D 引擎 | Three.js 程序化建模：46 栋新中式建筑、147 段实体路面、2692 树/1433 灌木/731 花 InstancedMesh 植被、操场跑道/水体专项纹理 |
| 地图兼容 | 26 个旧 Mapbox 页面经 `vue.config.js` 别名无缝切换到 three.js 场景（零页面改动） |
| 后端（参考实现） | Spring Boot 8102：登录/预警/风险事件/安防记录 REST + WebSocket 推送 |

## 目录结构

```
├── campus-boot/            # Spring Boot 参考后端（端口 8102）
├── public/                 # 静态资源（geojson 卫片底图、fonts、icon）
├── scripts/                # split-deploy-assets 构建辅助 + 校验脚本
├── src/
│   ├── three-map/          # three.js 3D 场景核心（campusMap/campusFeatures/roadEnhance/vegetation/groundEnhance + compat 兼容层）
│   ├── views/              # 页面（登录/安全概况/时空分析/事故统计/风险研判/舆情/人事）
│   ├── store/              # Vuex（host 指向本地后端 8102）
│   └── assets/geojson/muc/ # 校园 GIS 数据（roads/areas/buildings/border）
└── tests/                  # three-map 单测
```

## 快速开始

```bash
npm install
npm run serve   # 开发服务器 http://localhost:8088（默认 8088，本项目惯用 8098）
```

后端（可选，9 张业务页需要；3D 场景/地图/登录均不依赖）：

```bash
cd campus-boot
# 凭据经环境变量注入，勿硬编码
set CAMPUS_SECURITY_DEMO_USERNAME=admin
set CAMPUS_SECURITY_DEMO_PASSWORD=change-me
set CAMPUS_SECURITY_DEMO_TOKEN=change-me
mvn spring-boot:run   # http://127.0.0.1:8102
```

## 构建

```bash
npm run build   # 产物 dist/，构建后大资产移至 deploy-assets/（部署时需合并回 dist）
```

## 部署

- **GitHub Pages**：push 到 main 即自动构建部署（.github/workflows/deploy.yml），在线地址见上。
- 本地静态预览：`npx http-server dist -p 9100`（需先把 `deploy-assets/{geojson,media}` 移回 `dist/`）。

## 说明

- 旧 2D Mapbox 页面（事故统计/风险研判等）已通过 `mapbox-gl$` webpack 别名指向 `src/three-map/compat/mapbox-gl.js` 兼容层，行为与原 API 兼容，场景为同一套 three.js 最新场景。
- 演示账号为前端内置演示值，后端参考实现的凭据从环境变量读取。
```
