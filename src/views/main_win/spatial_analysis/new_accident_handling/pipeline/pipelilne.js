import * as turf from '@turf/turf'
//存储爆管点
var temp_points = {
    "type": "FeatureCollection",
    "features": []
}
var currentMap
//爆管点-----------------------------------------------------------------------------------------------------
var isClick_add_burst = false
//添加监听事件，点击添加爆管点
export function simulated_tube_burst(map) {
    currentMap = map
    if (isClick_add_burst == false) {
        isClick_add_burst = true
        console.log('添加点击事件！');
        currentMap.on('click', click_add_linter_fuc);

        currentMap.addSource('burst_point_source', {
            type: 'geojson',
            data: temp_points
        });

        currentMap.addLayer({
            'id': 'burst_point',
            'type': 'circle',
            'source': 'burst_point_source',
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

    } else if (isClick_add_burst == true) {
        isClick_add_burst = false
        currentMap.off('click', click_add_linter_fuc)
        console.log('已删除点击事件！');
    }

}


//点击添加爆管点
function click_add_linter_fuc(e) {
    //获取点击经纬度
    //将经纬度包装添加到消防栓geojson数据中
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
    currentMap.getSource('burst_point_source').setData(temp_points);
}


var isListen_click_pipeline = false
//添加点击事件的开启和关闭，点击管线
export function add_listen_one_pipeline(map) {
    currentMap = map
    if (isListen_click_pipeline == false) {
        isListen_click_pipeline = true
        console.log('添加点击事件！');
        currentMap.on('click', click_query_pipeline_flow);
    } else if (isListen_click_pipeline == true) {
        isListen_click_pipeline = false
        currentMap.off('click', click_query_pipeline_flow)
        console.log('已删除点击事件！');
    }
}

//点击事件，查询出点击的管线
function click_query_pipeline_flow(e) {
    const bbox = [
        [e.point.x - 5, e.point.y - 5],
        [e.point.x + 5, e.point.y + 5]
    ];
    // Find features intersecting the bounding box.
    const selectedFeatures = currentMap.queryRenderedFeatures(bbox, {
        layers: ['pipeline']
    });
    const lineCount = selectedFeatures[0].geometry.coordinates
    tube_flow(lineCount)
}



//管道流动效果---------------------------------------------------------------------------------------------
var interval
var chunk
export function tube_flow(lineCount) {
    // 创建一条线
    var lineCount = turf.lineString(lineCount);

    // 分割线段
    chunk = turf.lineChunk(lineCount, 1, { units: 'meters' });

    var colorNum = 0

    //三种交替的数组，六段
    var colorList = [
        'rgba(255,255,255,0)', 'rgba(255,255,255,0)',
        'blue', 'rgba(255,255,255,0)',
        'rgba(255,255,255,0)', 'rgba(255,255,255,0)'
    ]

    //遍历分割后的数组
    for (let i = 0; i < chunk.features.length; i++) {
        //第i段线的坐标数组
        var oneMarker = chunk.features[i].geometry.coordinates
        //对i取余进行分割，分成六个色段
        var pageNum = i % 6
        //创建六个名称
        var lineName = 'lineAllCount_' + i
        // 绘制渐变的线，输入i端线feature，和颜色数组交替
        addAllLineFn(lineName, chunk.features[i], colorList[pageNum])
    }

    //定时器动态修改线的颜色
    interval = setInterval(() => {
        //颜色变化的步进
        colorNum++
        //循环遍历分割后的线段数组
        for (let i = 0; i < chunk.features.length; i++) {
            //偏移值
            var countNumShow = colorNum % 6

            //第i个分割后的线段
            var pageNum = i % 6
            var lineName = 'lineAllCount_' + i

            //颜色偏移量
            var totalNum = pageNum - countNumShow

            if (totalNum <= 0) {
                currentMap.setPaintProperty(lineName, 'line-color', colorList[5 - Math.abs(totalNum)])
            }

            if (totalNum > 0) {
                currentMap.setPaintProperty(lineName, 'line-color', colorList[totalNum - 1])
            }
        }
        // 触发一个显示框的渲染。使用自定义图层时，当图层发生改变，使用此方法去重渲染。 
        // 在下一个显示框渲染前多次调用此方法也只会渲染一次

        // currentMap.triggerRepaint();
    }, 100);
}


function addAllLineFn(name, source, color) {
    // 添加数据源
    currentMap.addSource(name, {
        'type': 'geojson',
        'lineMetrics': true,    // 线渐变必须条件
        'data': source
    });
    // 添加一条线
    currentMap.addLayer({
        'id': name,
        'source': name,
        'type': 'line',
        'layout': {
            'visibility': 'visible',
            'line-join': 'round',
            'line-cap': 'round'
        },
        'paint': {
            'line-color': color,
            'line-width': 6,
        }
    });
}

//爆管分析---------------------------------------------------------------------------------------------
export function tube_burst_analysis(pipeline_points_json) {
    //计算爆管点附近最近的一个点
    const coord = temp_points.features[0].geometry.coordinates
    var nearest = turf.nearestPoint(coord, pipeline_points_json);

    //高亮需要关闭的闸门点

    currentMap.addSource('nearest_points_source', {
        type: 'geojson', data: nearest
    });

    currentMap.addLayer({
        'id': 'nearest_points',
        'type': 'circle',
        'source': 'nearest_points_source',
        'paint': {
            'circle-radius': [
                'interpolate', ['linear'], ['zoom'],
                15, [
                    'case',
                    ['boolean', ['feature-state', 'hover'], false],
                    10,
                    6
                ],
                18, [
                    'case',
                    ['boolean', ['feature-state', 'hover'], false],
                    16,
                    12
                ]
            ],
            'circle-stroke-width': [
                'interpolate', ['linear'], ['zoom'],
                15, 0,
                18, 1
            ],
            'circle-color': "#B469FF",
            'circle-stroke-color': '#69FFB4'
        }
    });
}

export function clear_map() {
    try {
        currentMap.removeLayer("nearest_points")
        currentMap.removeSource('nearest_points_source')

        clearInterval(interval);
        for (let i = 0; i < chunk.features.length; i++) {
            currentMap.removeLayer(`lineAllCount_${i}`)
            currentMap.removeSource(`lineAllCount_${i}`)
        }
        currentMap.removeLayer("burst_point")
        currentMap.removeSource('burst_point_source')
        temp_points = {
            "type": "FeatureCollection",
            "features": []
        }
    } catch (error) {

    }

}