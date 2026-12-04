<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { add_chzu, init_map, map, mapboxgl, destroy_map } from '@/utils/add_capmus_feature'

const basicMapbox = ref(null) //地图容器


async function add_feature() {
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

        //添加保安巡逻数据
        // map.addSource('guard_line_source', {
        //     type: 'geojson', data: require('@/assets/geojson/personnel/guardLine.json')
        // });

        // let hoveredName_line = null;
        // map.addLayer({
        //     'id': 'guard_line_lay',
        //     'type': 'line',
        //     'source': 'guard_line_source',
        //     'layout': {
        //         'line-join': 'round',
        //         'line-cap': 'round'
        //     },
        //     'paint': {
        //         'line-color': '#B8FF7D',
        //         'line-width': [
        //             'case',
        //             ['boolean', ['feature-state', 'hover'], false],
        //             6,
        //             4
        //         ],
        //         'line-opacity': [
        //             'case',
        //             ['boolean', ['feature-state', 'hover'], false],
        //             1,
        //             0.8
        //         ]
        //     }
        // });

        map.on('mousemove', 'guard_line_lay', (e) => {
            if (e.features.length > 0) {
                if (hoveredName_line !== null) {
                    map.setFeatureState(
                        { source: 'guard_line_source', id: hoveredName_line },
                        { hover: false }
                    );
                }
                console.log(e.features[0]);
                hoveredName_line = e.features[0].id;
                map.setFeatureState(
                    { source: 'guard_line_source', id: hoveredName_line },
                    { hover: true }
                );
            }
        });

        map.on('mouseleave', 'guard_line_lay', () => {
            if (hoveredName_line !== null) {
                map.setFeatureState(
                    { source: 'guard_line_source', id: hoveredName_line },
                    { hover: false }
                );
            }
            hoveredName_line = null;
        });

        //添加现在的危险事件点
        map.addSource('now_event_points_source', {
            type: 'geojson',
            data: require('@/assets/geojson/event/now_event_points.json')
        });

        map.addLayer({
            'id': 'now_event_points',
            'type': 'circle',
            'source': 'now_event_points_source',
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
}

async function add_click_event() {
    //图层点击事件
    map.on('click', 'chzu_all_lay', (e) => {
        console.log(e.features[0].properties.name);
    });
}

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