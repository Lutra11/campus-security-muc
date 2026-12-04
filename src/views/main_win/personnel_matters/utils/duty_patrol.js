//============================================================================================================ 
//创建保安巡逻路线
let isAdd_line = false
var currentMap
const raw_guardLine_json = require('@/assets/geojson/personnel/guardLine.json')

//根据index显示巡逻路线
export function create_patrol_line(map, index) {
    currentMap = map
    if (isAdd_line == false) {
        isAdd_line = true
        //获得index对应的巡逻路线
        const now_guardLine = {
            "type": "FeatureCollection",
            "features": []
        }
        now_guardLine.features.push(raw_guardLine_json.features[index])
        //添加保安巡逻数据
        currentMap.addSource('guard_line', {
            type: 'geojson', data: now_guardLine
        });
        currentMap.addLayer({
            'id': 'guard_line_lay',
            'type': 'line',
            'source': 'guard_line',
            'layout': {
                'line-join': 'round',
                'line-cap': 'round'
            },
            'paint': {
                'line-color': '#F6C324',
                'line-width': 4,
                'line-opacity': 1
            }
        });
    } else if (isAdd_line == true) {
        isAdd_line = false
        try {
            currentMap.removeLayer('guard_line_lay')
            currentMap.removeSource('guard_line')
        } catch (error) {
            console.log(error);
        }

    }

}

//绘制新巡逻路线
let isDraw_line = false

//点击过程中的临时点数据
var temp_line = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": {},
            "geometry": {
                "coordinates": [],
                "type": "LineString"
            }
        }
    ]
}


//开启和关闭绘制
export function draw_patrol_line(map) {
    currentMap = map
    if (isDraw_line == false) {
        isDraw_line = true
        console.log('开启监听');
        //开启点击监听
        currentMap.on('click', click_add_line_linter_fuc);

        //创建一个空数据源与空图层
        currentMap.addSource('new_guard_line', {
            type: 'geojson', data: temp_line
        });
        currentMap.addLayer({
            'id': 'new_guard_line_lay',
            'type': 'line',
            'source': 'new_guard_line',
            'layout': {
                'line-join': 'round',
                'line-cap': 'round'
            },
            'paint': {
                'line-color': '#77ABEE',
                'line-width': 5,
                'line-opacity': 1
            }
        });

    } else if (isDraw_line == true) {
        isDraw_line = false
        console.log('移除监听');
        //删除点击监听
        currentMap.off('click', click_add_line_linter_fuc);

        //判断新的巡逻路线数据是否为空
        if (temp_line.features[0].geometry.coordinates != []) {
            //删除临时线
            currentMap.removeLayer('new_guard_line_lay')
            currentMap.removeSource('new_guard_line')
            //更新巡逻路线数据源
            const feature = {
                "type": "Feature",
                "properties": {},
                "geometry": {
                    "coordinates": temp_line.features[0].geometry.coordinates,
                    "type": "LineString"
                }
            }

            raw_guardLine_json.features.push(feature)

            //删除临时存放新的巡逻路线的数据
            temp_line.features[0].geometry.coordinates = []
        }
    }
}


//监听点击事件
function click_add_line_linter_fuc(e) {
    //获得点击的点坐标,追加到临时线数据中
    temp_line.features[0].geometry.coordinates.push(
        [e.lngLat.lng, e.lngLat.lat]
    )
    //更新临时线数据源
    currentMap.getSource('new_guard_line').setData(temp_line);
}

