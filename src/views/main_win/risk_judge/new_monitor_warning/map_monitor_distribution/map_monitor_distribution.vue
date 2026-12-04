<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'

import * as turf from '@turf/turf'
import { add_chzu, init_map, map, mapboxgl, destroy_map } from '@/utils/add_capmus_feature'

const basicMapbox = ref(null) //地图容器


//添加其他地图要素
var markers = []
async function add_feature() {
    map.on('load', () => {
        const monitorPoints_json = require('@/assets/geojson/facility/monitorPoints.json')

        var monitorPoints = monitorPoints_json.features
        //添加监控的点
        for (const item of monitorPoints) {
            // 创建标记点
            const el_img = document.createElement('img'); //这里可以是任意标签
            el_img.className = 'marker';
            el_img.src = require('@/assets/icon/monitor.png'); //图片路径赋值
            el_img.style.width = '20px'
            el_img.style.height = '20px'
            //添加气泡弹窗
            let mhtml =
                `<div>
                    <div>监控名：${item.properties.name}</div>
                    <div>编号：${item.properties.id}</div>
                    <div>状态：${item.properties.状态}</div>
                    <div>检修时间：${item.properties.检修时间}</div>
                    <div>检修时间：${item.properties.网点}</div>
                    <img class="pop_video" src="./static/img/图片室外.webp" alt="图片描述" loading="lazy" decoding="async">
                </div>`

            let popup = new mapboxgl.Popup().setHTML(mhtml)

            markers.push(new mapboxgl.Marker(el_img).setLngLat(item.geometry.coordinates)
                .setPopup(popup).addTo(map))
        }
    })
}

//监控盲区设置
var monitor_blind_isActive = ref(null)
async function monitor_blind() {

    if (monitor_blind_isActive.value == null) {
        monitor_blind_isActive.value = false
        var geojson = require("@/assets/geojson/facility/monitorPoints.json")
        var newGeojson = {
            "type": "FeatureCollection",
            "features": []
        }

        // 遍历每个点要素
        geojson.features.forEach(function (feature) {
            // 获取点的坐标和属性
            var center = feature.geometry.coordinates;
            var bearing1 = Math.random() * 360; // 随机生成方位角
            var bearing2 = bearing1 + 180; // 角度为x，可以根据需要修改x的值

            // 使用Turf生成扇形区域
            var sector = turf.sector(center, 0.1, bearing1, bearing2);

            // 将扇形区域添加到新的GeoJSON对象中
            newGeojson.features.push(sector);
        });

        // 将新的GeoJSON对象添加到地图中
        map.addSource(`sector_source`, {
            type: 'geojson',
            data: newGeojson
        });
    }

    //添加监控盲区
    if (monitor_blind_isActive.value == false) {
        monitor_blind_isActive.value = true
        //添加盲区山下
        map.addLayer({
            id: `sector_lay`,
            type: 'fill',
            source: `sector_source`,
            layout: {},
            paint: {
                'fill-color': '#FFAE42',
                'fill-opacity': 0.2
            }
        });
        //盲区轮廓线
        map.addLayer({
            id: `sector-outline`,
            type: 'line',
            source: `sector_source`,
            layout: {},
            paint: {
                'line-color': '#fff',
                'line-width': 0
            }
        });
    } else if (monitor_blind_isActive.value == true) {
        //删除盲区面
        monitor_blind_isActive.value = false
        map.removeLayer("sector_lay");
        map.removeLayer("sector-outline");
    }
}

function map_monitor(type) {
    switch (type) {
        case '监控盲区': monitor_blind(); break;
        case '危险识别点': monitor_risk_points(); break;
        default: break;
    }
}
const event_video_risk_json = require('@/assets/geojson/event/event_video_risk.json')
function monitor_risk_points() {

    //添加危险的时事件点
    if (map.getSource('event_video_risk')) {
        map.removeLayer('event_video_risk')
        map.removeSource('event_video_risk')
        return
    }

    map.addSource('event_video_risk', {
        type: 'geojson',
        data: event_video_risk_json
    });

    map.loadImage(
        require('@/assets/icon/risk.png'),
        (error, image) => {
            map.addImage('risk', image);

            map.addLayer({
                'id': 'event_video_risk',
                'type': 'symbol',
                'source': 'event_video_risk',
                'layout': {
                    'icon-image': 'risk',
                    'icon-size': [
                        'interpolate', ['linear'], ['zoom'],
                        15, 0.01,
                        18, 0.06
                    ],
                }
            });
        }
    );

    const popup = new mapboxgl.Popup({
        closeButton: false,
        closeOnClick: false
    });

    map.on('mouseenter', 'event_video_risk', (e) => {
        map.getCanvas().style.cursor = 'pointer';

        const coordinates = e.features[0].geometry.coordinates.slice();
        const description =
            `
                <div>描述：${e.features[0].properties.name}</div>
                <div>状态：${e.features[0].properties.state}</div>
            `

        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
            coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
        }

        popup.setLngLat(coordinates).setHTML(description).addTo(map);
    });

    map.on('mouseleave', 'event_video_risk', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
    });
}

defineExpose({ map_monitor })

onMounted(() => {
    init_map(basicMapbox.value)
    add_chzu()
    add_feature();
});

onBeforeUnmount(() => { destroy_map() });
</script>


<template>
    <div class="my_map">
        <div ref="basicMapbox" class="map"></div>
    </div>
</template>


<style scoped lang="scss">
.map {
    position: relative;
    width: 100vw;
    height: 93vh;
}

:deep(.pop_video) {
    position: relative;
    width: 100%;
    height: auto;
    background-color: aqua;
}

:deep(.mapboxgl-ctrl-attrib-inner),
:deep(.mapboxgl-ctrl-logo) {
    display: none;
}
</style>
