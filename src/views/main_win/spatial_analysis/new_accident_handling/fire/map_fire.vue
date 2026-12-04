<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { add_chzu, init_map, map, mapboxgl, destroy_map } from '@/utils/add_capmus_feature'
import * as fire from "./fire.js"
const basicMapbox = ref(null) //地图容器


const fire_hydrant_json = require("@/assets/geojson/facility/fire_hydrant.json")//消防栓点数据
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
                <div>重点保护单位：${e.features[0].properties.name}</div>
                <div>位置：${e.features[0].properties.postion}</div>
                <div>保护目标：${e.features[0].properties.property}</div>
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

//点击火灾点
function add_fire_point() {
    fire.click_listen_add_fire_point(map)
}

//计算最短路径
var nearest_path_length = ref(0)
var isShow_add_shortest_path = ref(false)
function add_shortest_path() {
    nearest_path_length.value = fire.add_shortest_path(map)
    isShow_add_shortest_path.value = true
}

function clear() {
    fire.clear(map)
    isShow_add_shortest_path.value = false
}



defineExpose({ add_fire_point, add_shortest_path, clear })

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
        <div class="infor">
            <span class="neartst_text" v-show="isShow_add_shortest_path">最短路径{{ nearest_path_length }}米</span>
        </div>
    </div>
</template>


<style scoped lang="scss">
.map {
    position: relative;
    width: 100vw;
    height: 93vh;
}

.neartst_text {
    color: white;
    font-family: 'ziku';
    font-size: 1em;
    letter-spacing: 1px;
    line-height: 2vh;
    text-align: center;
}

.infor {
    position: absolute;
    left: 40vw;
    top: 30vh;
}

:deep(.mapboxgl-ctrl-attrib-inner),
:deep(.mapboxgl-ctrl-logo) {
    display: none;
}
</style>
