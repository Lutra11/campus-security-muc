<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { add_chzu, init_map, map, mapboxgl, destroy_map } from '@/utils/add_capmus_feature'
const basicMapbox = ref(null) //地图容器

const guard_points = require('@/assets/geojson/personnel/guardMarker.json')
function add_feature() {
    map.on('load', () => {
        //获得保安JSON点数据
        map.addSource('guard_points_source', {
            type: 'geojson', data: guard_points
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

        //添加保安亭
        map.addSource('guard_booth_source', {
            type: 'geojson', 'data': {
                'type': 'FeatureCollection',
                'features': [
                    {
                        "type": "Feature",
                        "properties": {
                            "name": "西区大门岗亭",
                            "watchman":'张国强'
                        },
                        "geometry": {
                            "coordinates": [
                                118.302499438148,
                                32.27300916024198
                            ],
                            "type": "Point"
                        }
                    },
                    {
                        "type": "Feature",
                        "properties": {
                            "name": "东区大门岗亭",
                            "watchman":'王军'
                        },
                        "geometry": {
                            "coordinates": [
                                118.31152762989603,
                                32.278741409530724
                            ],
                            "type": "Point"
                        }
                    },
                    {
                        "type": "Feature",
                        "properties": {
                            "name": "会峰湖岗亭",
                            "watchman":'李中冰'
                        },
                        "geometry": {
                            "coordinates": [
                                118.30030527432416,
                                32.27319191656085
                            ],
                            "type": "Point"
                        }
                    },
                    {
                        "type": "Feature",
                        "properties": {
                            "name": "东区中心岗亭",
                            "watchman":'张国强'
                        },
                        "geometry": {
                            "coordinates": [
                                118.30648259579851,
                                32.2762214229638
                            ],
                            "type": "Point"
                        }
                    }
                ]
            }
        });


        map.loadImage(
            require('@/assets/icon/保安亭白.png'),
            (error, image) => {
                map.addImage('booth', image);

                map.addLayer({
                    'id': 'guard_booth',
                    'type': 'symbol',
                    'source': 'guard_booth_source',
                    'layout': {
                        'icon-image': 'booth',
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

    map.on('mouseenter', 'guard_booth', (e) => {
        map.getCanvas().style.cursor = 'pointer';

        const coordinates = e.features[0].geometry.coordinates.slice();
        const description =
            `
                <div>岗亭名：${e.features[0].properties.name}</div>
                <div>值班人：${e.features[0].properties.watchman}</div>
            `

        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
            coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
        }

        popup.setLngLat(coordinates).setHTML(description).addTo(map);
    });

    map.on('mouseleave', 'guard_booth', () => {
        map.getCanvas().style.cursor = '';
        popup.remove();
    });
}

//更新保安的位置
var updateSource_Interval
function updata_guard_position() {
    updateSource_Interval = setInterval(async () => {
        //遍历每个保安点
        for (let i = 0; i < guard_points.features.length; i++) {
            //输入原来坐标，返回更新后的坐标
            const new_LanLat = upddata_LanLat(guard_points.features[i].geometry.coordinates)
            //对数据进行更新
            guard_points.features[i].geometry.coordinates[0] = new_LanLat[0]
            guard_points.features[i].geometry.coordinates[1] = new_LanLat[1]
        }
        //更新保安图层
        map.getSource('guard_points_source').setData(guard_points);
    }, 4000);
}

//输入经纬度，返回更新后的位置
function upddata_LanLat(old_data) {
    const x = 0.00005; // 范围的最小值
    let d_x = (Math.random() * 2 * x) - x;
    const newLan = old_data[0] + d_x
    const newLat = old_data[1] + d_x
    //生成偏移距离
    return [newLan, newLat]
}

//创建保安巡逻路线
function create_route() {

}

//保安移动到指定点

onMounted(() => {
    init_map(basicMapbox.value)
    add_chzu()
    add_feature();
    updata_guard_position()
});

onBeforeUnmount(() => {
    clearInterval(updateSource_Interval)
    destroy_map()
});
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