<template>
    <div class="weather_panel">
        <span class="time">
            <el-date-picker v-model="value3" type="datetime" :placeholder="timeDefaultShow"
                :default-time="defaultTime" />
            </span>
        <div class="charts" ref="chart"></div>
        <div class="title_posiiton">
            <img src="./img/浓云.png">
            <div class="weather_title">今日气象信息</div>
        </div>
        <div class="total_title_text">危险级别：</div>
        <table class="total">
            <tbody>
                <tr class="number">
                    <td>5</td>
                    <td>2</td>
                    <td>0</td>
                    <td>2</td>
                    <td>0</td>
                    <td>0</td>
                    <td>0</td>
                    <td>2.5</td>
                    <td>2</td>
                </tr>
                <tr>
                    <td>暴雨</td>
                    <td>雷电</td>
                    <td>大风</td>
                    <td>台风</td>
                    <td>雾霾</td>
                    <td>高温</td>
                    <td>低温</td>
                    <td>降雪</td>
                    <td>综合风险</td>
                </tr>
            </tbody>
        </table>
        <div>
            <span class="btn_add_risk_text">发布预警</span>
            <span class="btn_add_risk" @click="add_waether_warning">打开窗口</span>
        </div>

    </div>
    <!-- <button class="add_risk" @click="add_waether_warning">添加预警</button> -->
    <pop v-show="isShow_add_waether_warning_pop" @close_pop="close_pop"></pop>

    <!-- <div class="judge">
        <div>火灾预警</div>
        <div>大风预警</div>
        <div>冰雹预警</div>
        <div>中暑预警</div>
    </div> -->
</template>

<script setup>
import { ref, onMounted } from 'vue'
import pop from './pop/add_weather_warning_pop.vue'
var isShow_add_waether_warning_pop = ref(false)
function add_waether_warning() {
    isShow_add_waether_warning_pop.value = !isShow_add_waether_warning_pop.value
}

import * as echarts from "echarts";
const chart = ref(null);
const hours = [
    '00:00', '01:00', '02:00', '03:00', '04:00', '05:00', '06:00',
    '07:00', '08:00', '09:00', '10:00', '11:00',
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
    '18:00', '19:00', '20:00', '21:00', '22:00', '23:00'
];

const days = [
    '能见度(km)', '湿度(%)', '风速(m/s)',
    '降水(mm)', '气温(℃)'
];

const data = [
    [0, 0, 6], [0, 1, 7], [0, 2, 5], [0, 3, 4], [0, 4, 4], [0, 5, 8], [0, 6, 9], [0, 7, 14], [0, 8, 14], [0, 9, 15], [0, 10, 16], [0, 11, 18], [0, 12, 20], [0, 13, 20], [0, 14, 19], [0, 15, 16], [0, 16, 15], [0, 17, 14], [0, 18, 13], [0, 19, 10], [0, 20, 8], [0, 21, 7], [0, 22, 7], [0, 23, 7],
    [1, 0, 50], [1, 1, 50], [1, 2, 53], [1, 3, 61], [1, 4, 53], [1, 5, 45], [1, 6, 45], [1, 7, 59], [1, 8, 98], [1, 9, 100], [1, 10, 97], [1, 11, 91], [1, 12, 89], [1, 13, 85], [1, 14, 81], [1, 15, 76], [1, 16, 74], [1, 17, 73], [1, 18, 68], [1, 19, 67], [1, 20, 63], [1, 21, 61], [1, 22, 65], [1, 23, 55],
    [2, 0, 3], [2, 1, 2], [2, 2, 2], [2, 3, 2], [2, 4, 2], [2, 5, 3], [2, 6, 3], [2, 7, 3], [2, 8, 4], [2, 9, 3], [2, 10, 4], [2, 11, 5], [2, 12, 4], [2, 13, 2], [2, 14, 3], [2, 15, 3], [2, 16, 2], [2, 17, 4], [2, 18, 3], [2, 19, 3], [2, 20, 3], [2, 21, 3], [2, 22, 2], [2, 23, 1],
    [3, 0, 0], [3, 1, 0], [3, 2, 0], [3, 3, 0], [3, 4, 0], [3, 5, 0], [3, 6, 0], [3, 7, 0], [3, 8, 0], [3, 9, 10], [3, 10, 40], [3, 11, 10], [3, 12, 5], [3, 13, 0], [3, 14, 0], [3, 15, 0], [3, 16, 0], [3, 17, 0], [3, 18, 0], [3, 19, 0], [3, 20, 0], [3, 21, 0], [3, 22, 0], [3, 23, 0],
    [4, 0, 20], [4, 1, 20], [4, 2, 19], [4, 3, 19], [4, 4, 19], [4, 5, 18], [4, 6, 18], [4, 7, 19], [4, 8, 19], [4, 9, 20], [4, 10, 21], [4, 11, 24], [4, 12, 25], [4, 13, 24], [4, 14, 24], [4, 15, 24], [4, 16, 24], [4, 17, 23], [4, 18, 23], [4, 19, 23], [4, 20, 22], [4, 21, 22], [4, 22, 21], [4, 23, 21],
]
    .map(function (item) {
        return [item[1], item[0], item[2]];
    });

const option = {
    tooltip: {
        position: 'top'
    },
    grid: {
        height: '65%',
        width: '80%',
        left: '10%',
        right: '15%',
        top: '13%',
    },
    xAxis: {
        type: 'category',
        data: hours,
        axisLabel: {//y轴文字的配置
            textStyle: {
                color: "#fff",
            },
        },
        splitArea: {
            show: true
        }
    },
    yAxis: {
        type: 'category',
        data: days,
        axisLabel: {//y轴文字的配置
            textStyle: {
                color: "#fff",
            },
        },
        splitArea: {
            show: true
        }
    },
    visualMap: {
        min: 0,
        max: 100,
        calculable: true,
        orient: 'vertical',
        right: 'right',
        top: '10%',
        bottom: '1%',
        textStyle: { color: "#FFF" }
    },
    series: [
        {
            name: '',
            type: 'heatmap',
            data: data,
            label: {
                show: true
            },
            emphasis: {
                itemStyle: {
                    shadowBlur: 10,
                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
            }
        }
    ]
}
var timeDefaultShow = new Date();
const year = timeDefaultShow.getFullYear();
const month = (timeDefaultShow.getMonth() + 1).toString().padStart(2, '0');
const day = timeDefaultShow.getDate().toString().padStart(2, '0');
timeDefaultShow = `${year}-${month}-${day}`;

const value3 = ref('')
const defaultTime = new Date(2023, 10, 10, 12, 0, 0)

const shortcuts = [
    {
        text: 'Today',
        value: new Date(),
    },
    {
        text: 'Yesterday',
        value: () => {
            const date = new Date()
            date.setTime(date.getTime() - 3600 * 1000 * 24)
            return date
        },
    },
    {
        text: 'A week ago',
        value: () => {
            const date = new Date()
            date.setTime(date.getTime() - 3600 * 1000 * 24 * 7)
            return date
        },
    },
]
let charts = null;

function close_pop() {
    isShow_add_waether_warning_pop.value = false
}

onMounted(() => {
    charts = echarts.init(chart.value);
    charts.setOption(option);
});
</script>

<style scoped lang="less">
.weather_panel {
    position: absolute;
    width: 46vw;
    height: 28vh;

    .time {
        position: absolute;
        top: 0.5vh;
        left: 28vw;
        z-index: 11;

        :deep(.el-date-editor::placeholder ){
            color: rgb(255, 255, 255);
        }

        :deep(.el-input__wrapper ){
            color: #fff;
            background-color: rgba(255, 255, 255, 0);
            border: 2px solid rgba(43, 135, 158, 0.7);
            height: 2.5vh;
            width: 10vw;
        }

        :deep(.el-date-editor.el-input__wrapper ){
            box-shadow: 0px 0px 0px 0px
        }
    }

    .charts {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        top: 1vh;
        width: 42vw;
        height: 22vh;
    }

    .title_posiiton {
        position: absolute;
        left: 0vw;
        top: 0.8vh;

        img {
            position: absolute;
            top: 0;
            left: 0.5vw;
            width: 20px;
            height: auto;
        }

        .weather_title {
            position: absolute;
            left: 1.8vw;
            top: 0vh;
            width: 10vw;
            font-family: 'ziku';
            font-size: 1.1em;
            color: white;
            letter-spacing: 1px;
        }

    }

    .total {
        position: absolute;
        left: 6vw;
        bottom: 1vh;
        width: 33.9vw;
        height: 5vh;
        color: white;
        text-align: center;
        font-family: 'ziku';
        font-size: '0.9em';
        letter-spacing: 1px;

        .number td {
            color: #3a3a3afb;
            font-family: 'ziku';
            font-size: '0.9em';
            background-color: #fdffbe;

            &:nth-child(1) {
                background-color: rgb(255, 85, 85);
            }

            &:nth-child(2) {
                background-color: #ffd392;
            }

            &:nth-child(4) {
                background-color: #ffd392;
            }

            &:nth-child(8) {
                background-color: #ffd392;
            }

            &:nth-child(9) {
                background-color: #ffd392;
            }
        }
    }

    .btn_add_risk_text {
        position: absolute;
        right: 0.8vw;
        bottom: 1vh;
        width: 5vw;
        color: rgb(32, 162, 223);
        font-family: 'ziku';
        font-size: 1em;
        letter-spacing: 1px;
        line-height: 2.5vh;
        text-align: center;
    }

    .btn_add_risk {
        position: absolute;
        right: 0.8vw;
        bottom: 3.5vh;
        width: 5vw;
        height: 2.4vh;
        background: rgba(23, 119, 197, 0.6);
        border-radius: 1px;
        cursor: pointer;
        z-index: 20;

        color: white;
        font-family: 'ziku';
        font-size: 0.8em;
        letter-spacing: 1px;
        line-height: 2.5vh;
        text-align: center;

        &:hover {
            background: rgba(23, 119, 197, 0.8);
        }
    }

    .total_title_text {
        position: absolute;
        left: 2vw;
        bottom: 3.9vh;
        width: 5vw;
        font-family: 'ziku';
        font-size: 1em;
        color: white;
        letter-spacing: 1px;
    }
}

.judge {
    position: absolute;
    display: flex;
    flex-direction: column;
    right: 0.7vw;
    top: 12vh;
    width: 4.5vw;
    height: 15vh;
    text-align: center;
    overflow: hidden;
    overflow-y: scroll;


    div {
        margin-bottom: 2vh;
        width: 3.8vw;
        height: 4vh;
        line-height: 3vh;
        color: #fff;
        font-family: "ziku";
        background: rgba(23, 119, 197, 0.6);
        border-radius: 3px;
        cursor: pointer;
    }

    div:hover {
        background: rgba(50, 163, 255, 0.718);
    }
}

.add_risk {
    position: absolute;
    right: 1vw;
    top: 5vh;
    width: 4.5vw;
    height: 3vh;
    line-height: 3vh;
    color: #ffffff;
    font-size: 1em;
    font-family: "ziku";
    background: rgba(23, 119, 197, 0.6);
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.3;

    &:hover {
        background: rgba(50, 163, 255, 0.718);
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
    background: rgba(206, 206, 206, 0.13);
    background-repeat: no-repeat, repeat-y;
}

/* 垂直滚动条的第三层轨道的下段 */
::-webkit-scrollbar-track-piece:vertical:end {
    background: rgba(206, 206, 206, 0.13);
    background-repeat: no-repeat, repeat-y;
    background-position: bottom left, 0 0;
}

/* 垂直滚动条的滑动块 */
::-webkit-scrollbar-thumb:vertical {
    min-height: 5px;
    height: auto;
    max-height: 15px;
    overflow: hidden;
    border-radius: 3px;
    background-size: top 100%;
    background-color: rgba(255, 255, 255, 0.5);
}
</style>
