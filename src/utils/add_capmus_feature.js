import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import MapboxLanguage from '@mapbox/mapbox-gl-language';
import { configureMapbox } from './mapbox';
var map;

export function init_map(basicMapbox, map_configuration) {
    configureMapbox();
    if (map_configuration == null) {
        map_configuration = {
            container: basicMapbox,
            style: 'mapbox://styles/1820796799/clmk58ojl01si01qx2m585y2l',
            center: [118.3039, 32.2743],
            zoom: 15.5,
            bearing: 20, //目标方位角
            pitch: 50,
            projection: 'globe', // 为 3D 地球
            antialias: false, //抗锯齿，通过false关闭提升性能
            boxZoom: true
        }
    }

    map = new mapboxgl.Map(map_configuration);

    map.addControl(new MapboxLanguage({ defaultLanguage: 'zh-Hans' }));
    return map;
    
    // map.on('style.load', () => {
    //     map.addSource('mapbox-dem', {
    //         'type': 'raster-dem',
    //         'url': 'mapbox://mapbox.mapbox-terrain-dem-v1',
    //         'tileSize': 512,
    //         'maxzoom': 14
    //     });
    //     map.setTerrain({ 'source': 'mapbox-dem', 'exaggeration': 1.5 });
    // });
}

export function add_chzu() {
    //挂在事件，当地图加载完毕触发
    map.on('load', () => {
        //添加校园边界
        map.addSource('chzu_border_source', {
            type: 'geojson', data: require('@/assets/geojson/campus/chzuBorder.json')
        });

        map.addLayer({
            'id': 'chzu_border',
            'type': 'line',
            'source': 'chzu_border_source',
            'layout': {},
            'paint': {
                'line-color': '#00FFFF',
                'line-width': 3
            }
        });

        //添加校园面
        map.addSource('chzu_all', {
            type: 'geojson', data: require('@/assets/geojson/campus/chzuID.json')
        });

        map.addLayer({
            'id': 'chzu_all_lay',
            'type': 'fill',
            'source': 'chzu_all',
            'layout': {

            },
            'paint': {
                'fill-color': [
                    'case',
                    ['==', ['get', 'area_type'], '水体'], '#7DF9FF',
                    ['==', ['get', 'area_type'], '操场'], '#F5F5DC',
                    '#FFB04F' // 默认颜色
                ],
                'fill-opacity': [
                    'case',
                    ['boolean', ['feature-state', 'hover'], false],
                    1,
                    0.5
                ]
            }
        });


        //添加建筑边界
        map.addLayer({
            'id': 'chzu_all_line',
            'type': 'line',
            'source': 'chzu_all',
            'layout': {},
            'paint': {
                'line-color': '#8C92AC',
                'line-width': 1
            }
        });

        //添加学校路网
        map.addSource('road_source', {
            type: 'geojson', data: require('@/assets/geojson/campus/road.json')
        });


        map.addLayer({
            'id': 'road',
            'type': 'line',
            'source': 'road_source',
            'layout': {
                'line-join': 'round',
                'line-cap': 'round'
            },
            'paint': {
                'line-color': '#FF837D',
                'line-width': 1,
                'line-opacity': 1
            }
        });
    })

    return;
}

export function getmap(){
    return map
}

export function destroy_map(targetMap = map) {
    if (!targetMap) return;
    if (targetMap === map) map = null;
    targetMap.remove?.();
}

export { map, mapboxgl }
