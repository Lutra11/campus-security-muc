<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { add_chzu, init_map, map, mapboxgl, destroy_map } from '@/utils/add_capmus_feature'

const basicMapbox = ref(null) //地图容器

//添加事故发生点
async function add_feature() {
    map.on('load', () => {
        map.loadImage(
            require('@/assets/icon/量具.webp'),
            (error, image) => {
                if (error) throw error;

                map.addImage('weather_faility_image', image);

                map.addSource('weather_faility_source', {
                    'type': 'geojson',
                    'data': require('@/assets/geojson/facility/weather_facility.json')
                });

                map.addLayer({
                    'id': 'weather_faility',
                    'type': 'symbol',
                    'source': 'weather_faility_source',
                    'layout': {
                        'icon-image': 'weather_faility_image',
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

        const popup = new mapboxgl.Popup({
            closeButton: false,
            closeOnClick: false
        });

        map.on('mouseenter', 'weather_faility', (e) => {
            map.getCanvas().style.cursor = 'pointer';

            const coordinates = e.features[0].geometry.coordinates.slice();
            const description =
            `
                <div>类型：${e.features[0].properties.type}</div>
                <div>${e.features[0].properties.value}</div>
            `

            while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
                coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
            }

            popup.setLngLat(coordinates).setHTML(description).addTo(map);
        });

        map.on('mouseleave', 'weather_faility', () => {
            map.getCanvas().style.cursor = '';
            popup.remove();
        });
    });
    return;
}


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
