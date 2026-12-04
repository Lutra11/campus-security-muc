<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { add_chzu, init_map, map, mapboxgl, destroy_map } from '@/utils/add_capmus_feature'
import * as turf from '@turf/turf'

const basicMapbox = ref(null) //地图容器

//添加事故发生点

function add_fire_hydrant() {
    map.on('load', () => {
        map.loadImage(
            require('@/assets/pic/facility/消防栓2.png'),
            (error, image) => {
                if (error) throw error;

                map.addImage('fire_faility_image', image);

                map.addSource('fire_faility_source', {
                    'type': 'geojson',
                    'data': fire_hydrant_json
                });

                map.addLayer({
                    'id': 'fire_faility',
                    'type': 'symbol',
                    'source': 'fire_faility_source',
                    'layout': {
                        'icon-image': 'fire_faility_image',
                        'icon-size': [
                            'interpolate',
                            ['linear'],
                            ['zoom'],
                            14, 0.03,
                            18, 0.1
                        ],
                        'icon-allow-overlap': true
                    }
                });
            }
        );
    });

    const popup = new mapboxgl.Popup({
        closeButton: false,
        closeOnClick: false
    });

    //弹窗设置
    map.on('mouseenter', 'fire_faility', (e) => {
        map.getCanvas().style.cursor = 'pointer';

        const coordinates = e.features[0].geometry.coordinates.slice();
        const description =
            `
                <div>类型：${e.features[0].properties.type}</div>
                <div>水压：${e.features[0].properties.水压}</div>
                <div>检修时间：${e.features[0].properties.检修时间}</div>
                <div>损坏次数：${e.features[0].properties.损坏次数}</div>
            `

        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
            coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
        }

        popup.setLngLat(coordinates).setHTML(description).addTo(map);
    });

    map.on('mouseleave', 'fire_faility', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
    });


}

const fire_hydrant_json = require("@/assets/geojson/facility/fire_hydrant.json")//消防栓点数据
const border = require('@/assets/geojson/campus/chzuRange.json')//学校边界点数据

//构建缓冲区
var isAdd_buffer = false
function add_fire_buffer() {
    if (isAdd_buffer == false) {
        isAdd_buffer = true
        //添加消防栓缓冲区
        var buffer_layer = {
            "type": "FeatureCollection",
            "features": []
        }
        // 遍历每个点要素
        fire_hydrant_json.features.forEach(function (feature) {
            //转化为turf能识别的要素，原来的feature有其他的属性，不干净
            let point = turf.point(feature.geometry.coordinates);
            // 使用Turf生成扇形区域
            let buffered = turf.buffer(point, 100, { units: 'meters' });
            // 将扇形区域添加到新的GeoJSON对象中
            buffer_layer.features.push(buffered);
        });

        // 将新的GeoJSON对象添加到地图中
        map.addSource(`sector_source`, {
            type: 'geojson',
            data: buffer_layer
        });

        map.addLayer({
            id: `sector_lay`,
            type: 'fill',
            source: `sector_source`,
            layout: {},
            paint: {
                'fill-color': '#FFAE42',
                'fill-opacity': 0.3
            }
        });
    } else if (isAdd_buffer == true) {
        isAdd_buffer = false
        map.removeLayer('sector_lay')
        map.removeSource('sector_source')
    }
}

//构建泰森多边形
var isAdd_voronoi = false
function add_fire_voronoi() {
    if (isAdd_voronoi == false) {
        isAdd_voronoi = true
        // 添加消防栓的泰森多边形
        var voronoiCutting = {
            "type": "FeatureCollection",
            "features": []
        }
        //选择绘制的矩形    
        var options = {
            bbox: [
                118.29233208238588, 32.267336453692636,
                118.31322309253477, 32.28112058471821,
            ]
        };
        //输入消防栓点和矩形绘制泰森多边形
        var voronoiPolygons = turf.voronoi(fire_hydrant_json, options);
        //边界点要素集（面）的 数组
        var voronoiPolygons_features = voronoiPolygons.features

        //-----根据学校的范围对泰森多边形进行裁剪

        //对泰森多边形的每个面进行循环，与校园边界求交集，然后更新泰森多边形的范围为学校的边界
        for (let i = 0; i < voronoiPolygons_features.length; i++) {
            //泰森多边形(feature collect)的每个多边形 feature
            const feature = voronoiPolygons_features[i]
            //对泰森每个多边形与学校边界进行裁剪
            let intersection = turf.intersect(feature, border.features[0]);
            //把裁剪后的形状加到新geojson变量中
            voronoiCutting.features.push(intersection)
        }


        map.addSource(`voronoi_source`, {
            type: 'geojson',
            data: voronoiCutting
        });
        //绘制裁剪后的多边形面
        map.addLayer({
            'id': 'voronoi',
            'type': 'fill',
            'source': 'voronoi_source',
            'layout': {

            },
            'paint': {
                'fill-color': '#ffffff',
                'fill-opacity': 0.5
            }
        }, "chzu_border");
        //绘制裁剪后的多边形边线
        map.addLayer({
            'id': 'voronoi_line',
            'type': 'line',
            'source': 'voronoi_source',
            'layout': {},
            'paint': {
                'line-color': '#00FFFF',
                'line-width': 3
            }
        }, "chzu_border");
    } else if (isAdd_voronoi == true) {
        isAdd_voronoi = false
        map.removeLayer('voronoi_line')
        map.removeLayer('voronoi')
        map.removeSource('voronoi_source')
    }
}

//添加或者删除点击添加消防栓
function click_add_fire_hydrant() {
    if (isClick_add_fire_hydrant.value == false) {
        isClick_add_fire_hydrant.value = true

        map.on('click', click_add_fire_hydrant_linter_fuc);

    } else if (isClick_add_fire_hydrant.value == true) {
        isClick_add_fire_hydrant.value = false

        map.off('click', click_add_fire_hydrant_linter_fuc)

        console.log('已删除点击事件！');
    }
}

//更新消防栓图层
var isClick_add_fire_hydrant = ref(false)
function click_add_fire_hydrant_linter_fuc(e) {
    //获取点击经纬度
    //将经纬度包装添加到消防栓geojson数据中
    fire_hydrant_json.features.push(
        {
            "type": "Feature",
            "properties": {
                "type": "消防栓",
                "水压": "null",
                "检修时间": "null",
                "损坏次数": null
            },
            "geometry": {
                "coordinates": [
                    e.lngLat.lng,
                    e.lngLat.lat
                ],
                "type": "Point"
            }
        }
    )

    //更新消防栓图层
    map.getSource('fire_faility_source').setData(fire_hydrant_json);
}



const key_unit_json = require("@/assets/geojson/facility/key_unit.json")
function add_key_unit() {
    map.on('load', () => {
        map.loadImage(
            require('@/assets/pic/facility/重点保护对象.webp'),
            (error, image) => {
                if (error) throw error;

                map.addImage('key_unit_icon', image);

                map.addSource('key_unit_source', {
                    'type': 'geojson',
                    'data': key_unit_json
                });

                map.addLayer({
                    'id': 'key_unit',
                    'type': 'symbol',
                    'source': 'key_unit_source',
                    'layout': {
                        'icon-image': 'key_unit_icon',
                        'icon-size': [
                            'interpolate',
                            ['linear'],
                            ['zoom'],
                            14, 0.01,
                            18, 0.04
                        ],
                        'icon-allow-overlap': true,
                        "visibility": "none"
                    }
                });

            }
        );
    });

    const popup = new mapboxgl.Popup({
        closeButton: false,
        closeOnClick: false
    });

    //弹窗设置
    map.on('mouseenter', 'key_unit', (e) => {
        map.getCanvas().style.cursor = 'pointer';

        const coordinates = e.features[0].geometry.coordinates.slice();
        const description =
            `
                <div>名称：${e.features[0].properties.name}</div>
                <div>地点：${e.features[0].properties.postion}</div>
                <div>被保护财产：${e.features[0].properties.property}</div>
            `

        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
            coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
        }

        popup.setLngLat(coordinates).setHTML(description).addTo(map);
    });

    map.on('mouseleave', 'key_unit', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
    });
}

//显示重点保护单位
function show_key_unit() {
    var visibility = map.getLayoutProperty('key_unit', 'visibility');

    if (visibility === 'visible') {
        map.setLayoutProperty('key_unit', 'visibility', 'none');
    } else {
        map.setLayoutProperty('key_unit', 'visibility', 'visible');
    }
}

//开启添加重点对象
var isClick_add_key_unit = ref(false)
function start_add_new_key_unit() {
    if (isClick_add_key_unit.value == false) {
        isClick_add_key_unit.value = true

        map.on('click', click_add_key_unit_linter_fuc);

    } else if (isClick_add_key_unit.value == true) {
        isClick_add_key_unit.value = false

        map.off('click', click_add_key_unit_linter_fuc)

        console.log('已删除点击事件！');
    }
}

//添加重点对象
var isShow_key_unit_pop = ref(false)
var click_e = null
function click_add_key_unit_linter_fuc(e) {
    isShow_key_unit_pop.value = true
    click_e = e
}

//弹窗确定添加重点对象
function sure_add_key_unit(e) {
    isShow_key_unit_pop.value = false
    //将经纬度包装添加到重点对象的geojson数据中
    key_unit_json.features.push(
        {
            "type": "Feature",
            "properties": {
                "type": "消防栓",
                "水压": "null",
                "检修时间": "null",
                "损坏次数": null
            },
            "geometry": {
                "coordinates": [
                    click_e.lngLat.lng,
                    click_e.lngLat.lat
                ],
                "type": "Point"
            }
        }
    )

    //更新消防栓图层
    map.getSource('key_unit_source').setData(key_unit_json);
}


function fire_hydrant_transfer(event_type) {
    switch (event_type) {
        case '添加消防栓': click_add_fire_hydrant(); break;
        case '缓冲区': add_fire_buffer(); break;
        case '泰森': add_fire_voronoi(); break;
        case '添加重点单位': start_add_new_key_unit(); break;
        case '显示重点单位': show_key_unit(); break;
        default: break;
    }
}

defineExpose({ fire_hydrant_transfer })

onMounted(() => {
    init_map(basicMapbox.value)
    add_chzu();
    add_fire_hydrant();
    add_key_unit()
});

onBeforeUnmount(() => { destroy_map() });
</script>


<template>
    <div>
        <div ref="basicMapbox" class="map"></div>
        <div class="pop" v-if="isShow_key_unit_pop">
            <div class="left">单位名称</div>
            <div class="right">
                <input placeholder="">
            </div>
            <div class="left">防护目标</div>
            <div class="right">
                <input placeholder="">
            </div>
            <div class="left">地点</div>
            <div class="right">
                <input placeholder="">
            </div>

            <span @click="sure_add_key_unit" class="click_change">确定</span>
        </div>
    </div>
</template>


<style scoped lang="less">
.map {
    position: relative;
    width: 100vw;
    height: 93vh;
}

.pop {
    position: absolute;
    top: 40%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 20vw;
    height: 17vh;
    color: white;
    background-color: rgba(27, 44, 73, 0.8);
    line-height: 5vh;

    div {
        display: inline-block
    }

    .left {
        width: 6vw;
        text-align: center;
    }

    .right {

        left: 4vw;
        width: 14vw;
        height: 5vh;
    }

    input {

        width: 12vw;
        height: 2.5vh;
        font-size: 16px;
        color: white;
        background-color: #ffffff1f;
        border: #ffffffc0 solid 1.5px;
    }
}

.click_change {
    position: relative;
    display: inline-block;
    top: 3.5vh;
    width: 3vw;
    height: 3vh;
    left: 8.5vw;
    color: #ffffff;
    font-size: 16px;
    background: rgba(255, 255, 255, 0.096);
    border: #ffffffc7 solid 1px;
    padding: 2px 4.5vhpx;
    cursor: pointer;
    border-radius: 3px;
    text-align: center;
    line-height: 3vh;

    &:hover {
        background: rgba(38, 125, 255, 0.514);
    }
}


:deep(.mapboxgl-ctrl-attrib-inner),
:deep(.mapboxgl-ctrl-logo) {
    display: none;

}
</style>
