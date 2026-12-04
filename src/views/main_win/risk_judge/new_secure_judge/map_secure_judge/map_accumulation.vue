<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { add_chzu, init_map, map, mapboxgl, destroy_map } from '@/utils/add_capmus_feature'
import * as turf from '@turf/turf'
const basicMapbox = ref(null) //地图容器

const monitorPoints_json = require('@/assets/geojson/facility/monitorPoints.json')
//添加事故发生点
var markers = []
async function add_feature() {
    map.on('load', () => {
        map.loadImage(
            require('@/assets/icon/monitor.png'),
            (error, image) => {
                map.addImage('monitor', image);
                map.addSource('monitor_points_source', {
                    type: 'geojson',
                    data: monitorPoints_json
                });
                map.addLayer({
                    'id': 'monitor_points',
                    'type': 'symbol',
                    'source': 'monitor_points_source',
                    'layout': {
                        'icon-image': 'monitor',
                        'icon-size': [
                            'interpolate', ['linear'], ['zoom'],
                            15, 0.01,
                            18, 0.02
                        ],
                    }
                });
            }
        );
    });
    const popup = new mapboxgl.Popup({
        closeButton: false,
        closeOnClick: false
    });

    map.on('mouseenter', 'monitor_points', (e) => {
        map.getCanvas().style.cursor = 'pointer';

        const coordinates = e.features[0].geometry.coordinates.slice();
        const description =
            `
                <div>类型：${e.features[0].properties.type}</div>
                <div>识别到人数：${e.features[0].properties.count}</div>
            `

        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
            coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
        }

        popup.setLngLat(coordinates).setHTML(description).addTo(map);
    });

    map.on('mouseleave', 'monitor_points', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
    });

}


var isLoad_heatMap = false
function add_heatMap() {
    if (isLoad_heatMap == false) {
        isLoad_heatMap = true
        //添加热力图
        map.addLayer(
            {
                'id': 'event-heat',
                'type': 'heatmap',
                'source': 'monitor_points_source',
                'maxzoom': 18,
                'paint': {
                    'heatmap-weight': ['get', 'count'],
                    'heatmap-intensity': 0.2,
                    'heatmap-color': [
                        'interpolate',
                        ["exponential", 1],
                        ['heatmap-density'],
                        0, 'rgba(0,0,0,0)',
                        0.3, '#FFC55C',
                        1, '#BA181C'
                    ],
                    'heatmap-radius': [
                        'interpolate',
                        ['linear'],
                        ['zoom'],
                        14, 20,
                        16, 50
                    ],
                    'heatmap-opacity': [
                        'interpolate',
                        ['linear'],
                        ['zoom'],
                        14, 1,
                        18, 0.4
                    ]
                }
            }
        );
    } else if (isLoad_heatMap == true) {
        isLoad_heatMap = false
        map.removeLayer("event-heat")
    }
}

function accumulation_transfer(event_type) {
    switch (event_type) {
        case "聚集区域分析": accumulation_analysis(); break;
        case "热力图": add_heatMap(); break;
        default: break;
    }
}


//人流量热力分析
const border = require('@/assets/geojson/campus/chzuRange.json')//学校边界点数据
var isLoad_accumulation_analysis = false
function accumulation_analysis() {
    if (isLoad_accumulation_analysis == false) {
        isLoad_accumulation_analysis = true
        var bbox = [
            118.29233208238588, 32.267336453692636,
            118.31322309253477, 32.28112058471821,
        ];
        var cellSide = 50;
        var options = { units: 'meters' };

        var hexgrid = turf.hexGrid(bbox, cellSide, options);

        var hexgridCutting = {
            "type": "FeatureCollection",
            "features": []
        }
        var hexgrid_features = hexgrid.features

        //-----根据学校的范围对泰森多边形进行裁剪

        //对泰森多边形的每个面进行循环，与校园边界求交集，然后更新泰森多边形的范围为学校的边界
        for (let i = 0; i < hexgrid_features.length; i++) {
            //泰森多边形(feature collect)的每个多边形 feature
            const feature = hexgrid_features[i]
            //对泰森每个多边形与学校边界进行裁剪
            let intersection = turf.intersect(feature, border.features[0]);
            //把裁剪后的形状加到新geojson变量中
            if (intersection != null) {
                intersection.id = i
                intersection.properties.count = 0
                hexgridCutting.features.push(intersection)
            }

        }

        // 创建一个空对象来存储每个六边形的总人数
        const hexagonCounts = {};

        // 遍历每个点并将它们分配到六边形
        monitorPoints_json.features.forEach(pointFeature => {
            //获得监控点坐标
            const pointCoords = pointFeature.geometry.coordinates;
            //遍历六边形
            hexgridCutting.features.forEach(hexagonFeature => {
                //判断点和六边形是否相交
                if (turf.booleanPointInPolygon(pointCoords, hexagonFeature.geometry)) {

                    const count = pointFeature.properties.count;    //获得监控点count
                    hexagonFeature.properties.count += count
                }
            });

        });

        console.log(monitorPoints_json)

        map.addSource('hexgrid_source', {
            'type': 'geojson',
            'data': hexgridCutting
        });
        // 六边形图层
        map.addLayer({
            'id': 'hexgrid',
            'type': 'fill',
            'source': 'hexgrid_source',
            'layout': {

            },
            'paint': {
                'fill-color': [
                    'step',
                    ['get', 'count'],
                    '#e5f8ff',
                    4, '#afcbff',
                    15, '#789eff',
                    35, '#4271ff',
                ],
                'fill-opacity': [
                    'case',
                    ['boolean', ['feature-state', 'hover'], false],
                    1,
                    0.7
                ]
            }
        });
        //添加标注
        map.addLayer({
            id: "hexgrid_source_text",
            type: "symbol",
            source: "hexgrid_source",
            layout: {
                "text-field": ["get", "count"], // 使用 'name' 属性作为标注文本
                "text-size": ["interpolate", ["linear"], ["zoom"], 15, 7, 18, 30],
                "text-keep-upright": false,
            },
            paint: {
                "text-color": "black", // 标注文本颜色
            },
        });

        let hoveredName = null;
        map.on('mousemove', 'hexgrid', (e) => {
            if (e.features.length > 0) {
                if (hoveredName !== null) {
                    map.setFeatureState(
                        { source: 'hexgrid_source', id: hoveredName },
                        { hover: false }
                    );
                }
                hoveredName = e.features[0].id;
                map.setFeatureState(
                    { source: 'hexgrid_source', id: hoveredName },
                    { hover: true }
                );
            }
        });

        map.on('mouseleave', 'hexgrid', () => {
            if (hoveredName !== null) {
                map.setFeatureState(
                    { source: 'hexgrid_source', id: hoveredName },
                    { hover: false }
                );
            }
            hoveredName = null;
        });
    } else if (isLoad_accumulation_analysis == true) {
        isLoad_accumulation_analysis = false
        map.removeLayer("hexgrid")
        map.removeLayer('hexgrid_source_text')
        map.removeSource("hexgrid_source")
    }
}



defineExpose({ accumulation_transfer })


onMounted(() => {
    init_map(basicMapbox.value)
    add_chzu();
    add_feature();
});


onBeforeUnmount(() => { destroy_map() });
</script>


<template>
    <div>
        <div ref="basicMapbox" class="map"></div>
    </div>
</template>



<style scoped lang="scss">
.map {
    position: relative;
    width: 100vw;
    height: 93vh;
}


:deep(.mapboxgl-ctrl-attrib-inner),
:deep(.mapboxgl-ctrl-logo) {
    display: none;
}
</style>