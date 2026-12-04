<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { add_chzu, init_map, map, mapboxgl, destroy_map } from '@/utils/add_capmus_feature'

const basicMapbox = ref(null)

const traffic_json = require('@/assets/geojson/analysis/交通事故.json')

function add_traffic_Source() {
    map.on('load', () => {
        map.addSource("traffic_source", {
            type: "geojson",
            data: traffic_json
        })

        map.addSource(`traffic_cluster_source`, {
            type: 'geojson',
            data: traffic_json,
            cluster: true,
            clusterMaxZoom: 18,
            clusterRadius: 35
        });
    })
}



//添加交通事故聚类图
function add_cluster_layer() {
    const layer_cluster = map.getLayer('traffic_cluster_layer')
    if (typeof layer_cluster != "undefined") {
        map.removeLayer('traffic_cluster_layer')
        map.removeLayer('traffic_cluster_count')
    }
    const layer_heat = map.getLayer('traffic_heat_source')
    if (typeof layer_heat != "undefined") {
        map.removeLayer('traffic_heat_source')
    }

    map.addLayer({
        id: `traffic_cluster_layer`,
        type: 'circle',
        source: `traffic_cluster_source`,
        paint: {
            'circle-radius': [
                'interpolate',
                ['linear'],
                ['get', 'point_count'],
                1, 6,
                5, 15,
                10, 35
            ],
            'circle-stroke-width': [
                'interpolate', ['linear'], ['zoom'],
                16, 2,
                18, 0
            ],
            'circle-color': [
                'step',
                ['get', 'point_count'],
                '#E4F28C',
                1, '#F28CB1',
                5, '#9A8CF2',
                10, '#8CF2CD'
            ],
            'circle-stroke-color': 'white'
        }
    });

    //聚类图标签
    map.addLayer({
        id: `traffic_cluster_count`,
        type: 'symbol',
        source: `traffic_cluster_source`,
        filter: ['has', 'point_count'],
        layout: {
            'text-field': ['get', 'point_count_abbreviated'],
            'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Bold'],
            'text-size': 14
        }
    });
}

//添加交通事故热力图
function add_heat_layer() {
    const layer_heat = map.getLayer('traffic_heat_source')
    if (typeof layer_heat != "undefined") {
        map.removeLayer('traffic_heat_source')
    }

    const layer_cluster = map.getLayer('traffic_cluster_layer')
    if (typeof layer_cluster != "undefined") {
        map.removeLayer('traffic_cluster_layer')
        map.removeLayer('traffic_cluster_count')
    }
    map.addLayer(
        {
            'id': 'traffic_heat_source',
            'type': 'heatmap',
            'source': 'traffic_source',
            'maxzoom': 18,
            'paint': {
                'heatmap-weight': 1,
                'heatmap-intensity': 1,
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
                    14, 30,
                    18, 75
                ],
                'heatmap-opacity': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    14, 1,
                    18, 0.6
                ]
            }
        }
    );
}


function child_analysis_traffic_emit(type) {
    if (type == "聚类图") {
        add_cluster_layer()
    } else if (type == "热力图") {
        add_heat_layer()
    }
}

defineExpose({ child_analysis_traffic_emit })


onMounted(() => {
    init_map(basicMapbox.value)
    add_chzu()
    add_traffic_Source()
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