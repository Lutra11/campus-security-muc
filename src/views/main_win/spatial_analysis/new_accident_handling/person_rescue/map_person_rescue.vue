<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { add_chzu, init_map, map, mapboxgl, destroy_map } from '@/utils/add_capmus_feature'
import * as person_rescue from './person_rescue'

const basicMapbox = ref(null) //地图容器

function add_guard() {
    map.on('load', () => {
        //获得保安JSON点数据
        map.addSource('guard_points_source', {
            type: 'geojson', data: require('@/assets/geojson/personnel/guardMarker.json')
        });

        map.loadImage(
            require('@/assets/icon/保安.png'),
            (error, image) => {
                map.addImage('guard', image);

                map.addLayer({
                    'id': 'points',
                    'type': 'symbol',
                    'source': 'guard_points_source',
                    'layout': {
                        'icon-image': 'guard',
                        'icon-size': [
                            'interpolate', ['linear'], ['zoom'],
                            15, 0.01,
                            18, 0.04
                        ],
                    }
                });
            }
        );
    })

    const popup = new mapboxgl.Popup({
        closeButton: false,
        closeOnClick: false
    });

    map.on('mouseenter', 'points', (e) => {
        map.getCanvas().style.cursor = 'pointer';

        const coordinates = e.features[0].geometry.coordinates.slice();
        const description =
            `
                <div>人员姓名${e.features[0].properties.name}</div>
                <div>职务：${e.features[0].properties.type}</div>
            `

        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
            coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
        }

        popup.setLngLat(coordinates).setHTML(description).addTo(map);
    });

    map.on('mouseleave', 'points', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
    });
}

function add_danger() {
    map.on('load', () => {
        //获得保安JSON点数据
        map.addSource('danger_points_source', {
            type: 'geojson', data: require('@/assets/geojson/event/people_danger.json')
        });

        map.addLayer({
            'id': 'danger_points',
            'type': 'circle',
            'source': 'danger_points_source',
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

    map.on('mouseenter', 'danger_points', (e) => {
        map.getCanvas().style.cursor = 'pointer';

        const coordinates = e.features[0].geometry.coordinates.slice();
        const description =
            `
                <div>事故：${e.features[0].properties.type}</div>
                <div>时间：${e.features[0].properties.time}</div>
                <div>状态：${e.features[0].properties.state}</div>
            `

        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
            coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
        }

        popup.setLngLat(coordinates).setHTML(description).addTo(map);
    });

    map.on('mouseleave', 'danger_points', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
    });
}

function match(index){
    person_rescue.guard_match_danger(map,index)
}

defineExpose({match})

onMounted(() => {
    init_map(basicMapbox.value)
    add_chzu()
    add_guard()
    add_danger()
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