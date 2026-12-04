<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { useStore } from 'vuex'
const store = useStore()

// mapboxgl地图
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
// mapboxgl汉化
import MapboxLanguage from '@mapbox/mapbox-gl-language';
import { configureMapbox } from '@/utils/mapbox';

const basicMapbox = ref(null) //地图容器
var map; // 地图对象

//初始化加载底图
async function init() {
    configureMapbox();
    map = new mapboxgl.Map({
        container: basicMapbox.value,
        style: 'mapbox://styles/1820796799/clmk58ojl01si01qx2m585y2l',
        center: [118.3039, 32.2743],
        zoom: 15.5,
        bearing: 20, //目标方位角
        pitch: 50,
        projection: 'globe', // 为 3D 地球
        antialias: false, //抗锯齿，通过false关闭提升性能
        boxZoom: true
    });

    map.addControl(new MapboxLanguage({ defaultLanguage: 'zh-Hans' }));

    map.on('style.load', () => {
        map.addSource('mapbox-dem', {
            'type': 'raster-dem',
            'url': 'mapbox://mapbox.mapbox-terrain-dem-v1',
            'tileSize': 512,
            'maxzoom': 14
        });
        map.setTerrain({ 'source': 'mapbox-dem', 'exaggeration': 1.5 });
    });
}

//添加滁州学院要素
async function add_chzu() {
    //挂在事件，当地图加载完毕触发
    map.on('load', () => {
        //添加校园面
        map.addSource('chzu_all', {
            type: 'geojson', data: store.state.host + '/geojson/chzuID.json'
        });

        let hoveredName = null;

        map.addLayer({
            'id': 'chzu_all_lay',
            'type': 'fill',
            'source': 'chzu_all',
            'layout': {
                // 'text-field':  ['get', 'name'],
            },
            'paint': {
                'fill-color': '#7DF9FF',
                'fill-opacity': [
                    'case',
                    ['boolean', ['feature-state', 'hover'], false],
                    1,
                    0.5
                ]
            }
        });

        map.on('mousemove', 'chzu_all_lay', (e) => {
            if (e.features.length > 0) {
                if (hoveredName !== null) {
                    map.setFeatureState(
                        { source: 'chzu_all', id: hoveredName },
                        { hover: false }
                    );
                }
                hoveredName = e.features[0].id;
                map.setFeatureState(
                    { source: 'chzu_all', id: hoveredName },
                    { hover: true }
                );
            }
        });

        map.on('mouseleave', 'chzu_all_lay', () => {
            if (hoveredName !== null) {
                map.setFeatureState(
                    { source: 'chzu_all', id: hoveredName },
                    { hover: false }
                );
            }
            hoveredName = null;
        });

        //添加面边线
        map.addLayer({
            'id': 'chzu_all_line',
            'type': 'line',
            'source': 'chzu_all',
            'layout': {},
            'paint': {
                'line-color': '#627BC1',
                'line-width': 1
            }
        });
    })


}

async function add_feature() {
    var guard_json
    map.on('load', () => {
        //获得保安JSON点数据
        fetch(store.state.host + '/geojson/guardMarker.json').then(response => {
            if (!response.ok) { throw new Error('Network response was not ok'); }
            return response.json(); // 将响应解析为 JSON
        }).then(jsonData => {

            guard_json = jsonData.features
            //添加保安的点
            for (const item of guard_json) {
                // 创建标记点
                const el_img = document.createElement('img'); //这里可以是任意标签
                el_img.className = 'marker';
                el_img.src = store.state.host + "/pic/保安.png"; //图片路径赋值
                el_img.style.width = '20px'
                el_img.style.height = '25px'
                //添加气泡弹窗
                let mhtml = `<div class="malert">
                					<h2 class="pti1">${item.properties.name}</h2>
                					<div class="pti2">${"状态:值班"}</div>
                				</div>`
 
                let popup = new mapboxgl.Popup().setHTML(mhtml)

                // 添加自定义标记点
                new mapboxgl.Marker(el_img).setLngLat(item.geometry.coordinates)
                    .setPopup(popup).addTo(map);
            }
        })

        //添加保安巡逻数据
        map.addSource('guard_line_source', {
            type: 'geojson', data: store.state.host + '/geojson/guardLine.json'
        });

        map.addLayer({
            'id': 'guard_line_lay',
            'type': 'line',
            'source': 'guard_line_source',
            'layout': {
                'line-join': 'round',
                'line-cap': 'round'
            },
            'paint': {
                'line-color': '#87a1d8',
                'line-width': 4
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

async function add_label() {

}

async function async_await() {
    await init();
    await add_chzu();
    await add_feature();
    await add_click_event();
    await add_label();
}


onMounted(() => {
    async_await()
});

function fly_guard() {
    map.flyTo({
        center: [80, 36],
        zoom: 5,
        pitch: 0,
        bearing: 0,
        duration: 6000,
        essential: false
    });
}

onBeforeUnmount(() => {
    map = null;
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
