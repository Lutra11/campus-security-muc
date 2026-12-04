<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { add_chzu, init_map, map, mapboxgl, destroy_map } from '@/utils/add_capmus_feature'
import { simulated_tube_burst, tube_burst_analysis, add_listen_one_pipeline, clear_map } from './pipelilne.js'
import * as turf from '@turf/turf'
const basicMapbox = ref(null) //地图容器

const pipeline_points_json = require('@/assets/geojson/facility/pipeline_points.json')

async function add_feature() {
    map.on('load', () => {
        //添加给水管线
        map.addSource('pipeline_source', {
            type: 'geojson',
            data: require('@/assets/geojson/facility/pipeline.json'),
            'lineMetrics': true,
        });

        map.addLayer({
            'id': 'pipeline',
            'type': 'line',
            'source': 'pipeline_source',
            'layout': {
                'line-join': 'round',
                'line-cap': 'round'
            },
            'paint': {
                'line-color': [
                    'case',
                    ['boolean', ['feature-state', 'hover'], false],
                    '#69FFB4',
                    '#1ECBE1'
                ],
                'line-width':
                    [
                        'interpolate', ['linear'], ['zoom'],
                        15, [
                            'case',
                            ['boolean', ['feature-state', 'hover'], false],
                            6,
                            3
                        ],
                        18, [
                            'case',
                            ['boolean', ['feature-state', 'hover'], false],
                            16,
                            12
                        ]
                    ]
            }
        });
        add_other()
        map.addSource('pipeline_points_source', {
            type: 'geojson', data: pipeline_points_json
        });

        //添加阀门点
        map.loadImage(
            require('@/assets/icon/阀门.png'),
            (error, image) => {
                if (error) throw error;

                map.addImage('pipeline_point', image);

                map.addLayer({
                    'id': 'pipeline_points',
                    'type': 'symbol',
                    'source': 'pipeline_points_source',
                    'layout': {
                        'icon-image': 'pipeline_point',
                        'icon-size': [
                            'interpolate',
                            ['linear'],
                            ['zoom'],
                            14, 0.003,
                            17, 0.015
                        ],
                        'icon-allow-overlap': true
                    }
                });
            }

        );

        let hoveredPipeline = null;

        map.on('mousemove', 'pipeline', (e) => {
            map.getCanvas().style.cursor = 'pointer';

            if (e.features.length > 0) {
                if (hoveredPipeline !== null) {
                    map.setFeatureState(
                        { source: 'pipeline_source', id: hoveredPipeline },
                        { hover: false }
                    );
                }
                hoveredPipeline = e.features[0].id;
                map.setFeatureState(
                    { source: 'pipeline_source', id: hoveredPipeline },
                    { hover: true }
                );
            }
        });

        map.on('mouseleave', 'pipeline', () => {
            if (hoveredPipeline !== null) {
                map.setFeatureState(
                    { source: 'pipeline_source', id: hoveredPipeline },
                    { hover: false }
                );
            }
            hoveredPipeline = null;
        });

        map.on('mouseleave', 'pipeline', () => {
            map.getCanvas().style.cursor = '';
        });


        let hoveredPipeline_points = null;

        map.on('mousemove', 'pipeline_points', (e) => {
            map.getCanvas().style.cursor = 'pointer';

            if (e.features.length > 0) {
                if (hoveredPipeline_points !== null) {
                    map.setFeatureState(
                        { source: 'pipeline_points_source', id: hoveredPipeline_points },
                        { hover: false }
                    );
                }
                hoveredPipeline_points = e.features[0].id;
                map.setFeatureState(
                    { source: 'pipeline_points_source', id: hoveredPipeline_points },
                    { hover: true }
                );
            }
        });

        map.on('mouseleave', 'pipeline_points', () => {
            if (hoveredPipeline_points !== null) {
                map.setFeatureState(
                    { source: 'pipeline_points_source', id: hoveredPipeline_points },
                    { hover: false }
                );
            }
            hoveredPipeline_points = null;
        });

        map.on('mouseleave', 'pipeline_points_source', () => {
            map.getCanvas().style.cursor = '';
        });
    })
}

function add_other() {
    const pipeline_json = require('@/assets/geojson/facility/pipeline.json')
    //电信管
    var elec = turf.transformTranslate(pipeline_json, 3, 3, { units: 'meters' });

    map.addSource('pipeline_elec_source', {
        type: 'geojson',
        data: elec
    })

    //排水管
    var leave = turf.transformTranslate(pipeline_json, -3, -3, { units: 'meters' });
    map.addSource('pipeline_leave_source', {
        type: 'geojson',
        data: leave
    });


    var gas = turf.transformTranslate(pipeline_json, 10, 10, { units: 'meters' });

    map.addSource('pipeline_gas_source', {
        type: 'geojson',
        data: gas
    })
}


//模拟爆管点
function add_simulated_tube_burst() {
    simulated_tube_burst(map)
}


//进行爆管分析
function burst_analysis() {
    tube_burst_analysis(pipeline_points_json)
}

function query_tube_flow() {
    add_listen_one_pipeline(map)
}


function clear() {
    clear_map()
}

function switch_pipeline(type) {
    if (type == "给水管") {
        //隐藏原来图层，显示给水管  

        map.addLayer({
            'id': 'pipeline',
            'type': 'line',
            'source': 'pipeline_source',
            'layout': {
                'line-join': 'round',
                'line-cap': 'round'
            },
            'paint': {
                'line-color': [
                    'case',
                    ['boolean', ['feature-state', 'hover'], false],
                    '#69FFB4',
                    '#1ECBE1'
                ],
                'line-width':
                    [
                        'interpolate', ['linear'], ['zoom'],
                        15, [
                            'case',
                            ['boolean', ['feature-state', 'hover'], false],
                            6,
                            3
                        ],
                        18, [
                            'case',
                            ['boolean', ['feature-state', 'hover'], false],
                            16,
                            12
                        ]
                    ]
            }
        });
        try {
            map.removeLayer('pipeline_leave')
            map.removeLayer('pipeline_elec')
            map.removeLayer('pipeline_gas')
        } catch (error) {

        }

    } else if (type == "排水管") {
        map.addLayer({
            'id': 'pipeline_leave',
            'type': 'line',
            'source': 'pipeline_leave_source',
            'layout': {
                'line-join': 'round',
                'line-cap': 'round'
            },
            'paint': {
                'line-color': [
                    'case',
                    ['boolean', ['feature-state', 'hover'], false],
                    '#69FFB4',
                    '#009874'
                ],
                'line-width':
                    [
                        'interpolate', ['linear'], ['zoom'],
                        15, [
                            'case',
                            ['boolean', ['feature-state', 'hover'], false],
                            6,
                            3
                        ],
                        18, [
                            'case',
                            ['boolean', ['feature-state', 'hover'], false],
                            16,
                            12
                        ]
                    ]
            }
        });
        try {
            map.removeLayer('pipeline_elec')
            map.removeLayer('pipeline')
            map.removeLayer('pipeline_gas')
        } catch (error) {

        }

    } else if (type == "电信管") {
        map.addLayer({
            'id': 'pipeline_elec',
            'type': 'line',
            'source': 'pipeline_elec_source',
            'layout': {
                'line-join': 'round',
                'line-cap': 'round'
            },
            'paint': {
                'line-color': [
                    'case',
                    ['boolean', ['feature-state', 'hover'], false],
                    '#69FFB4',
                    '#0080FF'
                ],
                'line-width':
                    [
                        'interpolate', ['linear'], ['zoom'],
                        15, [
                            'case',
                            ['boolean', ['feature-state', 'hover'], false],
                            6,
                            3
                        ],
                        18, [
                            'case',
                            ['boolean', ['feature-state', 'hover'], false],
                            16,
                            12
                        ]
                    ]
            }
        });



        try {
            map.removeLayer('pipeline_leave')
            map.removeLayer('pipeline')
            map.removeLayer('pipeline_gas')
        } catch (error) {

        }
    } else if (type == "天然气管") {
        map.addLayer({
            'id': 'pipeline_gas',
            'type': 'line',
            'source': 'pipeline_gas_source',
            'layout': {
                'line-join': 'round',
                'line-cap': 'round'
            },
            'paint': {
                'line-color': [
                    'case',
                    ['boolean', ['feature-state', 'hover'], false],
                    '#69FFB4',
                    '#00FF80'
                ],
                'line-width':
                    [
                        'interpolate', ['linear'], ['zoom'],
                        15, [
                            'case',
                            ['boolean', ['feature-state', 'hover'], false],
                            6,
                            3
                        ],
                        18, [
                            'case',
                            ['boolean', ['feature-state', 'hover'], false],
                            16,
                            12
                        ]
                    ]
            }
        });

        try {
            map.removeLayer('pipeline_leave')
            map.removeLayer('pipeline')
            map.removeLayer('pipeline_elec')
        } catch (error) {

        }
    }
}

defineExpose({ add_simulated_tube_burst, burst_analysis, query_tube_flow, clear, switch_pipeline })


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
        <div class="pipeline_control">

        </div>
    </div>
</template>


<style scoped lang="scss">
.map {
    position: relative;
    width: 100vw;
    height: 93vh;
}

.pipeline_control {}

:deep(.mapboxgl-ctrl-attrib-inner),
:deep(.mapboxgl-ctrl-logo),
:deep(.mapboxgl-ctrl-attrib),
:deep(.mapboxgl-compact) {
    display: none;
}
</style>