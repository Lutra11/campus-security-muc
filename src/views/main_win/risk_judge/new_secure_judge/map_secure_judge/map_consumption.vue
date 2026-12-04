<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { add_chzu, init_map, map, mapboxgl, destroy_map } from '@/utils/add_capmus_feature'

const basicMapbox = ref(null) //地图容器


function add_feature() {
    map.on('load', () => {
        //添加消费异常点
        map.addSource('consumption_infor_source', {
            type: 'geojson',
            data: require('@/assets/geojson/event/consumption_infor_point.json')
        });

        map.addLayer({
            'id': 'consumption_infor',
            'type': 'circle',
            'source': 'consumption_infor_source',
            'paint': {
                'circle-radius': [
                    'interpolate', ['linear'], ['zoom'],
                    15, 2,
                    17, 12
                ],
                'circle-stroke-width': [
                    'interpolate', ['linear'], ['zoom'],
                    15, 0,
                    17, 3
                ],
                'circle-color': [
                    'interpolate', ['linear'], ['zoom'],
                    14, ['to-color', "#E7D2CC"],
                    16, ['to-color', "#ff0000"]
                ],
                'circle-stroke-color': 'white'
            }
        });
    })

    const popup = new mapboxgl.Popup({
        closeButton: false,
        closeOnClick: false
    });

    map.on('mouseenter', 'consumption_infor', (e) => {
        map.getCanvas().style.cursor = 'pointer';
        //获得点经纬度
        const coordinates = e.features[0].geometry.coordinates.slice();

        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
            coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
        }

        const description =
            `<div>
             <div>消费点：${e.features[0].properties.name}</div>
            </div>`

        popup.setLngLat(coordinates).setHTML(description).addTo(map);
    });

    map.on('mouseleave', 'consumption_infor', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
    });

}

//添加事故发生点
async function add_consumption() {
    const layer = map.getLayer("consumption_info_heat")
    if (typeof layer != "undefined") {
        console.log("已定义");
        map.removeLayer('consumption_info_heat')
        return
    }
    //添加消费热力图
    map.addLayer(
        {
            'id': 'consumption_info_heat',
            'type': 'heatmap',
            'source': 'consumption_infor_source',
            'maxzoom': 18,
            'paint': {
                'heatmap-weight': ['get','count'],
                'heatmap-intensity': 0.2,
                'heatmap-color': [
                    'interpolate',
                    ["exponential", 1],
                    ['heatmap-density'],
                    0, 'rgba(0,0,0,0)',
                    0.3, '#FFC55C',
                    1, '#BA181C'
                ],
                'heatmap-radius': 50,
                'heatmap-opacity': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    16, 1,
                    18, 0.8
                ]
            }
        }
    );
}


function click_consume_panel(){
    add_consumption()
}

defineExpose({click_consume_panel})
onMounted(() => {
    init_map(basicMapbox.value)
    add_chzu()
    add_feature();
});

onBeforeUnmount(() => { destroy_map() });
</script>


<template>
    <div>
        <div ref="basicMapbox" class="map"></div>
        <!-- <button @click="add_consumption" style="position: absolute;left: 3vw;top: 3vh;">消费异常</button> -->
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