<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { add_chzu, init_map, map, mapboxgl, destroy_map } from '@/utils/add_capmus_feature'

const basicMapbox = ref(null) //地图容器
//添加事故发生点
async function add_feature() {
    map.on('load', () => {
        map.addSource('event_points_source', {
            type: 'geojson',
            data: require('@/assets/geojson/event/event_points.json')
        });

        map.addLayer({
            'id': 'event_points',
            'type': 'circle',
            'source': 'event_points_source',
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
                    'match',
                    ['get', '属性类别'],
                    '人员危害', '#DC143C',
                    '资产危害', '#FFD700',
                    '#8F00FF'
                ],
                'circle-stroke-color': 'white'
            }
        });

        //添加热力图
        map.addLayer(
            {
                'id': 'event-heat',
                'type': 'heatmap',
                'source': 'event_points_source',
                'maxzoom': 16.5,
                'paint': {
                    'heatmap-weight': 1,
                    'heatmap-intensity': 1,
                    'heatmap-color': [
                        'interpolate',
                        ['linear'],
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
    })
    //危险事件点弹窗
    const popup = new mapboxgl.Popup({
        closeButton: false,
        closeOnClick: false
    });

    map.on('mouseenter', 'event_points', (e) => {
        map.getCanvas().style.cursor = 'pointer';
        //获得点经纬度
        const coordinates = e.features[0].geometry.coordinates.slice();

        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
            coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
        }

        const description =
            `<div>
             <div>属性类别：${e.features[0].properties.属性类别}</div>
             <div>类型：${e.features[0].properties.类型}</div>
             <div>年份：${e.features[0].properties.年}年</div>
             <div>月份：${e.features[0].properties.月}月</div>  
             <div>小时：${e.features[0].properties.时}时</div> 
            </div>`

        popup.setLngLat(coordinates).setHTML(description).addTo(map);
    });

    map.on('mouseleave', 'event_points', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
    });

}



onMounted(() => {
    init_map(basicMapbox.value)
    add_chzu()
    add_feature();
});

onBeforeUnmount(() => { destroy_map() });
</script>


<template>
    <div style="position: relative;">
        <div ref="basicMapbox" class="map"></div>
        <div class="box_position">--校园事故热力图--</div>
        <div class="box_first">
            <div class="title">图例</div>
            <div style="position: absolute; left: 1vw;top:1vh">
                <div class="group_one">
                    <span class="card"></span>
                    <span class="card_text">人员危害</span>
                </div>
                <div class="group_two">
                    <span class="card"></span>
                    <span class="card_text">资产危害</span>
                </div>
                <div class="group_three">
                    <span class="card"></span>
                    <span class="card_text">其他危害</span>
                </div>
            </div>
        </div>
    </div>
</template>


<style scoped lang="scss">
.box_first {
    position: absolute;
    bottom: 1vh;
    left: 0.5vw;
    width: 7vw;
    height: 16vh;
    background: rgba(9, 28, 63, 0.616);
    animation: animateName 2s forwards;

    .title {
        position: absolute;
        top: 0.5vh;
        width: 7vw;
        height: 3vh;
        background: rgba(255, 255, 255, 0);

        font-family: "ziku";
        font-size: 1em;
        color: white;
        letter-spacing: 3px;
        text-align: center;
        line-height: 3vh;
    }

    .group_one {
        position: absolute;
        left: 0.5vw;
        top: 3vh;
        width: 0vw;
        height: 4vh;
        background: rgba(245, 222, 179, 0);

        .card {
            position: absolute;
            left: -0.5vw;
            top: 1vh;
            width: 1.5vh;
            height: 1.5vh;
            background: #dc143c;
            border-radius: 0.75vh;
        }

        .card_text {
            position: absolute;
            left: 1.5vw;
            width: 10vw;
            font-family: "ziku";
            font-size: 0.9em;
            color: white;
            letter-spacing: 1px;
            line-height: 4vh;
        }
    }

    .group_two {
        position: absolute;
        left: 0.5vw;
        top: 6vh;
        width: 0vw;
        height: 4vh;
        background: rgba(245, 222, 179, 0);

        .card {
            position: absolute;
            left: -0.5vw;
            top: 1vh;
            width: 1.5vh;
            height: 1.5vh;
            background: #ffe34f;
            border-radius: 0.75vh;
        }

        .card_text {
            position: absolute;
            left: 1.5vw;
            width: 10vw;
            font-family: "ziku";
            font-size: 0.9em;
            color: white;
            letter-spacing: 1px;
            line-height: 4vh;
        }
    }

    .group_three {
        position: absolute;
        left: 0.5vw;
        top: 9vh;
        width: 0vw;
        height: 4vh;
        background: rgba(245, 222, 179, 0);

        .card {
            position: absolute;
            left: -0.5vw;
            top: 1vh;
            width: 1.5vh;
            height: 1.5vh;
            background: #8f00ff;
            border-radius: 0.75vh;
        }

        .card_text {
            position: absolute;
            left: 1.5vw;
            width: 10vw;
            font-family: "ziku";
            font-size: 0.9em;
            color: white;
            letter-spacing: 1px;
            line-height: 4vh;
        }
    }
}

.box_position {
    z-index: 30;
    position: absolute;
    left: 1vw;
    top: 1vh;
    width: 22vw;
    height: 4vh;
    background: rgb(15, 37, 66);
    border-bottom: 2px solid rgba(255, 255, 255, 0.76);

    line-height: 4vh;
    font-family: 'ziku';
    font-size: 1.2em;
    color: rgb(255, 255, 255);
    text-align: center;
    letter-spacing: 2px;
}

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