<template>
    <div class="charts_box">
        <span class="title_style">区域热度</span>
        <span class="time"><el-date-picker v-model="value3" type="datetime" :placeholder="timeDefaultShow"
                :default-time="defaultTime" /></span>
        <img src="./img/走势_标题分割线.png" style="position: absolute;left: 0;top: 0;width: 19vw;height: auto;">
        <div class="charts" ref="chart"></div>
    </div>
</template>

<script setup>
import { onMounted, ref, onBeforeUnmount } from "vue";
import * as echarts from 'echarts';

const emits = defineEmits(['Echarts_hot_words_event'])
var datas = [13235, 10000, 8735, 6325, 4320, 3459, 2055, 1237]


//日期选择器
var timeDefaultShow = new Date();
const year = timeDefaultShow.getFullYear();
const month = (timeDefaultShow.getMonth() + 1).toString().padStart(2, '0');
const day = timeDefaultShow.getDate().toString().padStart(2, '0');
timeDefaultShow = `${year}-${month}-${day}`;

const value3 = ref('')
const chart = ref(null);
const option = {
    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'shadow'
        }
    },
    grid: {
        top: '30%',
        left: '3%',
        right: '4%',
        bottom: '0%',
        containLabel: true
    },
    xAxis: [
        {
            type: 'category',
            data: ['人才公寓', '宿舍', '食堂', '风雨操场', '知行桥', '图书馆', '地信楼', '逸夫楼'],
            axisTick: {
                alignWithLabel: true
            },
            axisLabel: {
                color: "rgba(255,255,255)",
                fontSize: "10",
                interval: 0,//使x轴文字显示全
                rotate: 40
            },
            axisTick: {
                show: false //不显示刻度
            },
        }
    ],
    yAxis: [
        {
            type: 'value',
            axisLabel: {
                fontSize: "10",
                color: "#fff"
            },
            // y轴线条样式
            axisLine: {
                lineStyle: {
                    color: "rgba(255,255,255,.1)",
                    // width: 1,
                    // type: "solid"
                }
            },
            // y 轴分隔线样式
            splitLine: {
                lineStyle: {
                    color: "rgba(255,255,255,.1)"
                }
            }
        }
    ],
    series: [
        {
            itemStyle: {
                color: '#229ECF',
                // 修改柱子圆角
                barBorderRadius: 5,
                // 阴影
                // normal: {
                //     shadowColor: "rgb(255,255,255,0.5)",
                //     shadowOffsetX: 0,
                //     shadowOffsetY: 0,
                //     shadowBlur: 10,
                // }
            },
            // 排序
            realtimeSort: true,
            name: '网络提及',
            type: 'bar',
            barWidth: '55%',
            data: datas
        }
    ]

}
let new_charts = null;
let interval
onMounted(() => {
    new_charts = echarts.init(chart.value);
    new_charts.setOption(option);

    // 这里点击不同的数据项显示对应的词云
    new_charts.on('click', function (params) {
        console.log(params.name);
        var Echarts_hot_words_index = params.name
        emits('Echarts_hot_words_event', Echarts_hot_words_index)
    });

    //随机加减
    // console.log('1111',option.series[0].data[0])
    interval = setInterval(() => {
        for (let i = 0; i < option.series[0].data.length; i++) {
            // 得到一个概率0-1内
            const randomChoice = Math.random();
            // 当有一个值小于0就复位数据
            if (option.series[0].data[i] < 0) {
                option.series[0].data = [13235, 10000, 8735, 6325, 4320, 3459, 2055, 1237]
                new_charts.setOption(option);
                // 值都大于零就接着往下执行,概率小于0.5对值进行随机自增
            } else if (randomChoice < 0.5) {
                option.series[0].data[i] += Math.floor(Math.random() * 500);
                new_charts.setOption(option);
            } else {
                option.series[0].data[i] -= Math.floor(Math.random() * 500);
                new_charts.setOption(option);
            }
        }
    }, 3000);
});
onBeforeUnmount(() => {
    // 组件销毁前清除定时器，避免内存泄漏
    clearInterval(interval);
});

</script>

<style scoped lang="less">
.charts_box {
    position: relative;
    top: 4vh;
    left: 0.5vw;
    width: 19vw;
    height: 25vh;
    background: rgba(209, 234, 241, 0);
    z-index: 16;
}

.time {
    z-index: 30;
    position: absolute;
    top: vh;
    left: 7vw;

    :deep(.el-date-editor::placeholder ){
        color: rgb(255, 255, 255);
    }

    :deep(.el-input__wrapper ){
        color: #fff;
        background-color: rgba(255, 255, 255, 0);
        border: 2px solid rgba(43, 135, 158, 0.7);
        height: 2.5vh;
        width: 15vw;
    }

    :deep(.el-date-editor.el-input__wrapper ){
        box-shadow: 0px 0px 0px 0px
    }
}

.title_style {
    position: absolute;
    left: 1.8vw;
    top: 0.6vh;
    z-index: 18;
    font-family: 'albb';
    font-size: 1.1em;
    color: rgb(255, 255, 255);
    font-weight: 600;
    letter-spacing: 1px;
}

.charts {
    position: absolute;
    bottom: -1vh;
    left: 50%;
    transform: translateX(-50%);
    width: 19vw;
    height: 27vh;
}
</style>