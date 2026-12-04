import * as turf from '@turf/turf'
var map
const danger_point_json = require('@/assets/geojson/event/people_danger.json')
const guard_json = require('@/assets/geojson/personnel/guardMarker.json')
const road_json = require('@/assets/geojson/campus/road.json')
var temp_points = {
    "type": "FeatureCollection",
    "features": []
}
const isAdd_points = []
//自动分配保安
export function guard_match_danger(currentMap, index) {
    map = currentMap
    if (typeof map.getLayer('nearest_path') != 'undefined') {
        map.removeLayer('nearest_path')
        map.removeSource('nearest_path_source')
        clearInterval(interval)
    }
    //如果第index个危险添还没添加加最近的保安
    if (isAdd_points[index] != true) {
        isAdd_points[index] = true
        //根据危险点匹配最近的保安
        var coord = danger_point_json.features[index].geometry.coordinates
        let nearest_guard = turf.nearestPoint(coord, guard_json);
        temp_points.features.push(nearest_guard)

        // map.addSource(`point_source_${index}`, {
        //     type: 'geojson',
        //     data: temp_points
        // });

        // map.addLayer({
        //     'id': `point_${index}`,
        //     'type': 'circle',
        //     'source': `point_source_${index}`,
        //     'paint': {
        //         'circle-radius': 10,
        //         'circle-stroke-width': [
        //             'interpolate', ['linear'], ['zoom'],
        //             15, 0,
        //             17, 3
        //         ],
        //         'circle-color': "#FFD700",
        //         'circle-stroke-color': '#FF7F50'
        //     }
        // });
        points_to_line(temp_points, index)
    } else {
        //如果第index个保安添加最近的点，再次触发的时候删除
        isAdd_points[index] = false
        // map.removeLayer(`point_${index}`)
        // map.removeSource(`point_source_${index}`)
    }

}
const chzuID_json = require('@/assets/geojson/campus/chzuID.json')
//绘制要走的路线
function points_to_line(guard_point, index) {
    //找到保安距离路最近的节点
    var road_guard = turf.nearestPointOnLine(road_json, guard_point.features[0], { units: 'meters' });
    //找到事故点距离路最近的节点
    var road_danger = turf.nearestPointOnLine(road_json, danger_point_json.features[index], { units: 'meters' });

    var options = {
        obstacles: chzuID_json,
        units: "meters",
        resolution: 5
    };

    const nearest_path = turf.shortestPath(road_guard, road_danger.geometry.coordinates, options);
    map.addSource(`nearest_path_source`, {
        type: 'geojson', data: nearest_path
    });

    map.addLayer({
        'id': `nearest_path`,
        'type': 'line',
        'source': `nearest_path_source`,
        'layout': {
            'line-join': 'round',
            'line-cap': 'round'
        },
        'paint': {
            'line-color': '#7FFFD4',
            'line-width': 4,
            'line-opacity': 1
        }
    });
    guard_move(guard_point, nearest_path, index)
}

var interval
//保安移动逻辑
function guard_move(guard_point, nearest_path, index) {
    //匹配是第几个保安
    const guard_point_coord = guard_point.features[0].geometry.coordinates
    let guard_index
    for (let i = 0; i < guard_json.features.length; i++) {
        if (guard_point_coord[0] == guard_json.features[i].geometry.coordinates[0]
            && guard_point_coord[1] == guard_json.features[i].geometry.coordinates[1]) {
            guard_index = i
        }
    }

    //计算要切分成几段，5米有段
    const interval_length = 10
    const chunk = turf.lineChunk(nearest_path, interval_length, { units: 'meters' });
    //获得路径的点坐标数组

    const max_length = chunk.features.length
    let now_point = 0
    //更新保安的点坐标
    interval = setInterval(() => {
        now_point++
        if (now_point >= max_length) {
            clearInterval(interval);
        }

        guard_json.features[guard_index] = chunk.features[now_point]
        map.getSource(`guard_points_source`).setData(guard_json);

    }, 2000);


}
