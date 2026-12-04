import * as turf from '@turf/turf'

//保安历史轨迹分析
export function guard_history(currentMap) {

}

//巡逻路线缓冲区

export function patrol_buffer(feature_json, distance) {
    //添加消防栓缓冲区
    var buffer_layer = {
        "type": "FeatureCollection",
        "features": []
    }

    // 遍历每个点要素
    feature_json.features.forEach(function (feature) {
        // 使用Turf生成扇形区域
        let buffered = turf.buffer(feature, distance, { units: 'meters' });

        // 将扇形区域添加到新的GeoJSON对象中
        buffer_layer.features.push(buffered);
    });

    return buffer_layer
}

export function add_lineByIndex(map, geojson, index) {
    //如果数据源已经定义，则直接返回，并删除对应的源和图层
    if (typeof map.getSource(`guard_${index}`) != "undefined") {
        //添加第index个数据
        map.removeLayer(`guard_${index}`)
        map.removeSource(`guard_${index}`)
        return
    }

    const features = geojson.features

    let feature
    if (index < features.length) {
        feature = features[index]
    }

    map.addSource(`guard_${index}`, {
        type: 'geojson', data: feature
    });


    map.addLayer({
        'id': `guard_${index}`,
        'type': 'line',
        'source': `guard_${index}`,
        'layout': {
            'line-join': 'round',
            'line-cap': 'round'
        },
        'paint': {
            'line-color': '#FFE5B4',
            'line-width': 4,
            'line-opacity': 1
        }
    });

}