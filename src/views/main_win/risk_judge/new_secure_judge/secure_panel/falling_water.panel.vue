<template>
    <div class="left_echarts">
        <div class="point_chart" ref="chart"></div>
    </div>
    <div class="title">消费异常人员表</div>
    <div class="time">
        <el-date-picker  type="datetimerange" unlink-panels range-separator="至"
            :start-placeholder="timeDefaultShow_start" :end-placeholder="timeDefaultShow" :shortcuts="shortcuts" />
    </div>
    <div class="right">
        <div class="right_table">
            <div class="table_bar">
                <div class="table_bar_column">学号</div>
                <div class="table_bar_column">姓名</div>
                <div class="table_bar_column">消费次数</div>
                <div class="table_bar_column">消费均额</div>
                <div class="table_bar_column_class">主要消费类型</div>
                <div class="table_bar_column">详情</div>

            </div>
            <div class="table_box">
                <div class="v_for" v-for="(item, index) in tabledata" :key="index">
                    <div class="care_column">
                        {{ item.id }}
                    </div>
                    <div class="care_column">
                        {{ item.name }}
                    </div>
                    <div class="care_column">
                        {{ item.number }}
                    </div>
                    <div class="care_column">
                        {{ item.money }}
                    </div>
                    <div class="care_column_class">
                        {{ item.class }}
                    </div>
                    <div class="care_column">
                        <span @click="click_consume_panel">详情</span>
                    </div>

                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import * as echarts from 'echarts';
import { onMounted, ref } from "vue";

const chart = ref(null);
const datas = require('@/assets/geojson/analysis/consume.json')

//日期选择器
var timeDefaultShow = new Date();
const year = timeDefaultShow.getFullYear();
const month = (timeDefaultShow.getMonth() + 1).toString().padStart(2, '0');
const day = timeDefaultShow.getDate().toString().padStart(2, '0');
timeDefaultShow = `${year}-${month}-${day}`;
var timeDefaultShow_start = `${year}-${month - 1}-${day}`;
const date_value = ref([
    new Date(2023, 9, 1, 0, 0),
    new Date(2023, 10, 1, 0, 0),
])
//日期选择快捷键
const shortcuts = [
    {
        text: '本月',
        value: [new Date(), new Date()],
    },
    {
        text: '今年',
        value: () => {
            const end = new Date()
            const start = new Date(new Date().getFullYear(), 0)
            return [start, end]
        },
    },
    {
        text: '六个月内',
        value: () => {
            const end = new Date()
            const start = new Date()
            start.setMonth(start.getMonth() - 6)
            return [start, end]
        },
    },
]

var newdatas = []


for (let i = 0; i < datas.length; i++) {
    let item = [0, 0]
    item[0] = Math.floor(datas[i][0] / 2.8)
    item[1] = Math.floor(datas[i][1] / 8000)
    if (item[1] > Math.ceil(Math.random() * 10)) {
        newdatas.push(item)
    }
}

const emit = defineEmits(['click_consume_panel'])
function click_consume_panel() {
    emit('click_consume_panel')
}

const option = {
    title: {
        text: '学生校园卡金额统计',
        show: true,
        left: '30%',
        top: '-2%',
        textStyle: {
            color: '#fff',
            fontFamily: 'ziku'

        }
    },

    backgroundColor: '#0000',//设置无背景色 
    visualMap: {
        min: 3,
        max: 20,
        dimension: 1,
        orient: 'vertical',
        right: 0,
        top: 'center',
        text: ['最高金额', '最少金额'],
        textStyle: {
            fontSize: 13,//字体大小
            color: '#ffffff'//字体颜色
        },
        calculable: true,
        inRange: {
            color: ['#f2c31a', '#24b7f2']
        }
    },
    tooltip: {
        trigger: 'item',
        axisPointer: {
            type: 'cross'
        }
    },
    grid: {
        left: '10%',
        right: '20%',
        top: '15%',
        bottom: "20%"
    },
    xAxis: [
        {
            splitLine: { show: false },//去除网格线
            type: 'value',
            name: '月消费次数',
            nameTextStyle: {
                color: '#fff' // 单位字体颜色
            },
            nameLocation: 'middle',
            nameGap: 25,
            axisLabel: {
                color: '#fff',// x轴字体颜色
            },

        }
    ],
    yAxis: [
        {
            splitLine: { show: false },//去除网格线
            type: 'value',
            name: '月消费均额',
            nameTextStyle: {
                color: '#fff' // 单位字体颜色
            },
            axisLabel: {
                color: '#fff',// x轴字体颜色
            },
        }
    ],
    series: [
        {
            name: 'price-area',
            type: 'scatter',
            symbolSize: 5,
            data: newdatas
        }
    ]
}
let charts = null;
onMounted(() => {
    charts = echarts.init(chart.value);
    charts.setOption(option);
});
const tabledata = [
    {
        id: "2021210039",
        name: "朱晓明",
        number: "70",
        money: "4",
        class: "饮食消费",
    },
    {
        id: "2021210011",
        name: "黄敏",
        number: "78",
        money: "4.5",
        class: "饮食消费",
    },
    {
        id: "2021210039",
        name: "黄妮妮",
        number: "79",
        money: "5",
        class: "饮食消费",
    },
    {
        id: "2021210041",
        name: "于磊",
        number: "80",
        money: "6",
        class: "饮食消费",
    },
    {
        id: "2021210091",
        name: "闫硕",
        number: "87",
        money: "6.5",
        class: "饮食消费",
    },
    {
        id: "2021210102",
        name: "尹豪",
        number: "75",
        money: "5.5",
        class: "饮食消费",
    },
]
</script>

<style scoped lang="less">
.left_echarts {
    position: absolute;
    left: 26vw;
    width: 20vw;
    height: 22vh;

    .point_chart {
        position: absolute;
        top: 2vh;
        left: 0.5vw;
        width: 19vw;
        height: 26vh;
    }

}

.title {
    position: absolute;
    left: 1vw;
    top: 5.5vh;
    color: #fff;
    font-family: 'ziku';
    font-size: 2vh;
}

.time {
    position: absolute;
    left: 10vw;
    top: 4.5vh;
    color: #fff;
    font-family: 'ziku';
    font-size: 2vh;
    z-index: 11;

    :deep(.el-input__wrapper ){
        background-color: rgba(255, 255, 255, 0);
        border: 2px solid rgba(43, 135, 158, 0.7);
        height: 3vh;
        width: 13.8vw;
    }

    :deep(.el-date-editor.el-input__wrapper ){
        box-shadow: 0px 0px 0px 0px
    }
}

.right {
    position: absolute;
    width: 26vw;
    height: 23vh;



    .right_table {
        position: absolute;
        top: 4.5vh;
        left: 0.5vw;
        width: 25vw;
        height: 21vh;


        .table_bar {
            position: absolute;
            width: 25vw;
            height: 4vh;
            background: rgba(9, 148, 228, 0.808);
            display: flex;
            flex-direction: row;
            line-height: 4vh;
            text-align: center;
            font-size: 0.9em;
            font-family: 'ziku';
            color: white;

            .table_bar_column {
                width: 4vw;
            }

            .table_bar_column_class {
                width: 5vw;
            }
        }

        .table_box {
            position: absolute;
            top: 4vh;
            width: 25vw;
            height: 17.5vh;
            overflow: hidden;
            overflow-y: scroll;

            .v_for {
                display: flex;
                flex-direction: row;
                color: rgb(255, 255, 255);
                font-size: 0.7em;
                font-family: 'albb';
                font-weight: 600;

                &:nth-child(2n) {
                    background: rgba(15, 104, 156, 0.527);
                    transition: 0.5s;

                    &:hover {
                        background: rgba(15, 104, 156, 0.527);
                    }
                }

                &:nth-child(2n-1) {
                    background: rgba(15, 104, 156, 0.733);
                    transition: 0.5s;

                    &:hover {
                        background: rgba(15, 104, 156, 0.527);
                    }
                }

                .care_column {
                    width: 4vw;
                    height: 4vh;
                    text-align: center;
                    line-height: 4vh;

                    span {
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
                }

                .care_column_class {
                    width: 5vw;
                    height: 4vh;
                    text-align: center;
                    line-height: 4vh;
                }

            }
        }
    }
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
