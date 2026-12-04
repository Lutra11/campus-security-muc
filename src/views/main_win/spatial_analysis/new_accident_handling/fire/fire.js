import * as turf from '@turf/turf'
var temp_points = {
    "type": "FeatureCollection",
    "features": []
}
var map

//添加、删除点击监听事件
var isAdd_listen = false
export function click_listen_add_fire_point(currentMap) {
    map = currentMap
    if (isAdd_listen == false) {
        isAdd_listen = true
        console.log('添加点击事件！');
        map.on('click', listen_add_fire_point);


    } else if (isAdd_listen == true) {
        isAdd_listen = false
        map.off('click', listen_add_fire_point)
        console.log('已删除点击事件！');
    }
}

//监听点击事件，点击时添加点
function listen_add_fire_point(e) {
    console.log(temp_points.features[0]);
    if (typeof temp_points.features[0] == 'undefined') {

        map.addSource('point_source', {
            type: 'geojson',
            data: temp_points
        });

        map.addLayer({
            'id': 'point',
            'type': 'circle',
            'source': 'point_source',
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
    }
    temp_points.features.push(
        {
            "type": "Feature",
            "properties": {},
            "geometry": {
                "coordinates": [
                    e.lngLat.lng,
                    e.lngLat.lat
                ],
                "type": "Point"
            }
        }
    )

    map.getSource('point_source').setData(temp_points);
}

const fire_hydrant_json = require("@/assets/geojson/facility/fire_hydrant.json")//消防栓点数据
const chzuID_json = require('@/assets/geojson/campus/chzuID.json')
const border = require('@/assets/geojson/campus/chzuRange.json')
var nearest_path

//计算最短路径
export function add_shortest_path(currentMap) {
    map = currentMap
    //生成泰森多边形
    add_fire_voronoi()

    //计算距离着火点最近的消防栓
    const coord = temp_points.features[0].geometry.coordinates
    var nearest = turf.nearestPoint(coord, fire_hydrant_json);

    //消防栓作为起点，着火点作为重点，建筑面作为障碍物
    var options = {
        obstacles: chzuID_json,
        units: "meters",
        resolution: 5
    };
    nearest_path = turf.shortestPath(nearest, coord, options);
    map.addSource('nearest_path_source', {
        type: 'geojson', data: nearest_path
    });

    map.addLayer({
        'id': 'nearest_path',
        'type': 'line',
        'source': 'nearest_path_source',
        'layout': {
            'line-join': 'round',
            'line-cap': 'round'
        },
        'paint': {
            'line-color': '#0000FF',
            'line-width': 4,
            'line-opacity': 1
        }
    });
    var length = turf.length(nearest_path, { units: 'meters' });
    length = Math.round(length)
    return length
}


//构建泰森多边形
function add_fire_voronoi() {
    // 添加消防栓的泰森多边形
    var voronoiCutting = {
        "type": "FeatureCollection",
        "features": []
    }
    //选择绘制的矩形    
    var options = {
        bbox: [
            118.29233208238588, 32.267336453692636,
            118.31322309253477, 32.28112058471821,
        ]
    };
    //输入消防栓点和矩形绘制泰森多边形
    var voronoiPolygons = turf.voronoi(fire_hydrant_json, options);
    //边界点要素集（面）的 数组
    var voronoiPolygons_features = voronoiPolygons.features

    //-----根据学校的范围对泰森多边形进行裁剪

    //对泰森多边形的每个面进行循环，与校园边界求交集，然后更新泰森多边形的范围为学校的边界
    for (let i = 0; i < voronoiPolygons_features.length; i++) {
        //泰森多边形(feature collect)的每个多边形 feature
        const feature = voronoiPolygons_features[i]
        //对泰森每个多边形与学校边界进行裁剪
        let intersection = turf.intersect(feature, border.features[0]);
        //把裁剪后的形状加到新geojson变量中
        voronoiCutting.features.push(intersection)
    }


    map.addSource(`voronoi_source`, {
        type: 'geojson',
        data: voronoiCutting
    });
    //绘制裁剪后的多边形面
    map.addLayer({
        'id': 'voronoi',
        'type': 'fill',
        'source': 'voronoi_source',
        'layout': {

        },
        'paint': {
            'fill-color': '#ffffff',
            'fill-opacity': 0.5
        }
    }, "chzu_border");
    //绘制裁剪后的多边形边线
    map.addLayer({
        'id': 'voronoi_line',
        'type': 'line',
        'source': 'voronoi_source',
        'layout': {},
        'paint': {
            'line-color': '#00FFFF',
            'line-width': 1
        }
    }, "chzu_border");

}

export function clear() {
    try {
        map.removeLayer('voronoi_line')
        map.removeLayer('voronoi')
        map.removeSource('voronoi_source')

        map.removeLayer("nearest_path")
        map.removeSource('nearest_path_source')

        map.removeLayer("point")
        map.removeSource('point_source')
        temp_points = {
            "type": "FeatureCollection",
            "features": []
        }
    } catch (error) {

    }

}