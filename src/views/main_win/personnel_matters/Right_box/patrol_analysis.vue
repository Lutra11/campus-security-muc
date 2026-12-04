<script setup>
import { getmap } from '@/utils/add_capmus_feature.js'
import { guard_history, patrol_buffer, add_lineByIndex } from '../utils/patrol_anaysis.js'
import { reactive } from 'vue'
function click_guard_history() {
    guard_history(getmap())
}

const guard_line_json = require('@/assets/geojson/personnel/guardLine.json')
var isAdd_buffer = false
//巡逻路线缓冲区
function click_patrol_buffer() {
    const map = getmap()
    if (isAdd_buffer == false) {
        isAdd_buffer = true

        let buffer_layer = patrol_buffer(guard_line_json, 30)

        // 将新的GeoJSON对象添加到地图中
        map.addSource(`line_buffer_source`, {
            type: 'geojson',
            data: buffer_layer
        });

        map.addLayer({
            id: `line_buffer`,
            type: 'fill',
            source: `line_buffer_source`,
            layout: {},
            paint: {
                'fill-color': '#FFFFF0',
                'fill-opacity': 0.2
            }
        });
    } else if (isAdd_buffer == true) {
        isAdd_buffer = false
        map.removeLayer('line_buffer')
        map.removeSource('line_buffer_source')
    }
}


const guardLine_json = require('@/assets/geojson/personnel/guard_history_line.json')
//根据index显示保安一天内的路线
function click_guard_day_line(index) {
    add_lineByIndex(getmap(), guardLine_json, index)
}


const partol_list = reactive(
    [
        {
            name: "张国强",
            date: "10月10",
            start_time: "6:55",
            end_time: "20:58",
        },
        {
            name: "张小磊",
            date: "10月10",
            start_time: "6:55",
            end_time: "20:58",
        },
        {
            name: "王军",
            date: "10月10",
            start_time: "6:56",
            end_time: "20:59",
        },
        {
            name: "李中冰",
            date: "10月10",
            start_time: "7:30",
            end_time: "20:40",
        },
        {
            name: "朱小明",
            date: "10月10",
            start_time: "7:10",
            end_time: "21:33",
        },
        {
            name: "郑东河",
            date: "10月10",
            start_time: "6:44",
            end_time: "20:20",
        },
        {
            name: "刘东华",
            date: "10月10",
            start_time: "6:44",
            end_time: "20:20",
        }

    ]
)

</script>

<template>
    <div class="patrol_analysis">

        <div class="patrol_panning_table">
            <img src="./img/安保_标题分割线.png" class="top_box_title_img">
            <span class="title_style">今日巡逻分析</span>

            <span @click="click_patrol_buffer" class="bar_box">巡逻缓冲区</span>
            <div class="care_box_bar">
                <div class="care_box_bar_column">姓名</div>
                <div class="care_box_bar_column">日期</div>
                <div class="care_box_bar_column">上班时间</div>
                <div class="care_box_bar_column">下班时间</div>
                <div class="care_box_bar_column">今日路线</div>
            </div>

            <div class="care_box">
                <div class="v_for" v-for="(item, index) in partol_list" :key="index">
                    <span class="care">

                        <div class="care_column">
                            {{ item.name }}
                        </div>
                        <div class="care_column">
                            {{ item.date }}
                        </div>
                        <div class="care_column">
                            {{ item.start_time }}
                        </div>
                        <div class="care_column" ref='is_state'>
                            {{ item.end_time }}
                        </div>
                        <div class="care_column">
                            <div>
                                <span @click="click_guard_day_line(index)" class="click_change"
                                    onselectstart="return false;">详情</span>
                            </div>

                        </div>
                    </span>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang="less">
.patrol_analysis {
    position: relative;
    top: 8vh;
    left: 0.5vw;
    width: 19vw;
    height: 35vh;
    background: rgba(103, 202, 22, 0);

    .top_box_title_img {
        position: absolute;
        top: 0.5vh;
        left: -0.2vw;
        width: 19.2vw;
        height: auto;
    }

    .title_style {
        position: absolute;
        left: 1.8vw;
        top: 1vh;
        z-index: 18;
        font-family: 'albb';
        font-size: 1.1em;
        color: rgb(255, 255, 255);
        font-weight: 600;
        letter-spacing: 1px;
    }


    .bar_box {
        position: absolute;
        right: 0vw;
        top: 0.4vh;
        width: 6vw;
        height: 3vh;
        background: rgba(23, 119, 197, 0.6);
        border-radius: 3px;
        cursor: pointer;

        color: white;
        font-family: 'ziku';
        font-size: 0.9em;
        letter-spacing: 1px;
        line-height: 3vh;
        text-align: center;

        &:hover {
            background: rgba(23, 119, 197, 0.8);
        }
    }

    .care_box_bar {
        position: absolute;
        top: 4.15vh;
        left: 0;
        width: 19vw;
        height: 4vh;
        background: rgba(12, 84, 126, 0.438);
        z-index: 20;
        display: flex;
        line-height: 4vh;
        text-align: center;
        font-size: 0.9em;
        font-family: 'ziku';
        color: white;

        .care_box_bar_column {
            flex: 6;

            &:nth-child(1) {
                flex: 4;
            }

            &:nth-child(2) {
                flex: 4;
            }

            &:nth-child(3) {
                flex: 4;
            }

            &:nth-child(4) {
                flex: 4;
            }

            &:nth-child(5) {
                flex: 4;
            }
        }
    }

    .care_box {
        position: absolute;
        top: 8vh;
        left: 0;
        width: 19vw;
        height: 34vh;
        overflow: auto;
        overflow-x: scroll;
        overflow-y: scroll;

        .v_for {
            &:nth-child(2n) {
                background: rgba(12, 84, 126, 0.438);
                transition: 0.5s;

                &:hover {
                    background: rgba(15, 104, 156, 0.527);
                }
            }

            &:nth-child(2n-1) {
                background: rgba(27, 123, 179, 0.616);
                transition: 0.5s;

                &:hover {
                    background: rgba(19, 129, 192, 0.527);
                }
            }

            .care {
                width: 19vw;
                height: auto;
                background: rgba(245, 222, 179, 0);
                display: flex;
                color: rgb(255, 255, 255);
                font-size: 0.7em;
                font-family: 'albb';
                font-weight: 600;
                margin-bottom: 0px;

                .care_column {
                    flex: 6;
                    line-height: 6vh;
                    text-align: center;

                    .box_img {
                        position: absolute;
                    }

                    .img {
                        margin: 5px;
                        width: 2vw;
                        height: 5vh;
                    }

                    .click_change {
                        width: 3vw;
                        height: 2vh;
                        background: rgba(38, 125, 255, 0.74);
                        padding: 6px 12px;
                        cursor: pointer;
                        border-radius: 2px;

                        &:hover {
                            background: rgba(38, 125, 255, 0.514);
                        }
                    }

                    &:nth-child(1) {
                        flex: 4;

                    }

                    &:nth-child(2) {
                        flex: 4;

                    }

                    &:nth-child(3) {
                        flex: 4;

                    }

                    &:nth-child(4) {
                        flex: 4;

                    }

                    &:nth-child(5) {
                        flex: 4;

                    }
                }


            }
        }
    }
}

/*定义滚动条的高宽*/
::-webkit-scrollbar {
    width: 6px;
    height: 1px;
}

/*CSS的坐标系，左上角为(0,0),往右往下为增加，往上往左为减少*/
/*显示滚动条上方的渐增按钮*/
::-webkit-scrollbar-button:start:decrement,
/*显示滚动条上方的渐减按钮*/
::-webkit-scrollbar-button:end:increment {
    display: none;
}

/*隐藏滚动条上方的渐增按钮*/
::-webkit-scrollbar-button:vertical:start:increment,
::-webkit-scrollbar-button:vertical:end:decrement {
    display: none;
}

/* 垂直滚动条的第三层轨道的上段 */
::-webkit-scrollbar-track-piece:vertical:start {
    background: rgba(145, 145, 145, 0.555);
    background-repeat: no-repeat, repeat-y;
}

/* 垂直滚动条的第三层轨道的下段 */
::-webkit-scrollbar-track-piece:vertical:end {
    background: rgba(145, 145, 145, 0.555);
    background-repeat: no-repeat, repeat-y;
    background-position: bottom left, 0 0;
}

/* 垂直滚动条的滑动块 */
::-webkit-scrollbar-thumb:vertical {
    min-height: 40px;
    height: auto;
    max-height: 60px;
    overflow: hidden;
    border-radius: 3px;
    background-size: top 100%;
    background-color: rgba(240, 248, 255, 0.76);
}
</style>