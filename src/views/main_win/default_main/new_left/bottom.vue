<template>
    <img src="./img/设备_标题分割线.png"
        style="position: absolute;left: 0.4vw;bottom: 31.5vh;z-index: 15;width: 19vw;height: auto;">
    <div class="card_box">
        <img src="./img/卡片-设备.png" style="position: absolute;left: 0;top: 0;width: 19vw;height: auto;">
        <span class="number_style_lian">1740</span>
        <span class="number_style_li">8</span>
    </div>
    <div class="bottom_box">
        <span class="title_style">设备总览</span>
        <!-- echart 容器 -->
        <div id="mains" ref="chart"></div>
    </div>
</template>
<script setup>
import { onMounted, ref } from "vue";
import * as echarts from "echarts";
const chart = ref(null);

const option = {
    legend: {
        bottom: "5%",
        right: "0%",
        // 小图标的宽度和高度
        itemWidth: 10,
        itemHeight: 10,
        textStyle: {
            color: "rgba(255,255,255,.8)",
            fontSize: "12"
        },
        type: 'scroll',
        orient: 'vertical',

        itemGap: 15,//图例之间的间距

    },
    tooltip: {//提示框组件
        trigger: 'item', //item数据项图形触发，主要在散点图，饼图等无类目轴的图表中使用。
        axisPointer: {
            // 坐标轴指示器，坐标轴触发有效
            type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
        },
        formatter: '{b} : {c}' //{a}（系列名称），{b}（数据项名称），{c}（数值）, {d}（百分比）
    },

    series: [
        {
            color: [
                "#065aab",
                "#066eab",
                "#0682ab",
                "#0696ab",
                "#06a0ab",
            ],
            type: 'pie',
            radius: [20, 80],
            center: ['36%', '60%'],
            roseType: 'area',
            itemStyle: {
                borderRadius: 3,

            },
            // 引导线调整
            labelLine: {
                // 连接扇形图线长
                length: 3,
                // 连接文字线长
                length2: 3
            },
            label: {
                fontSize: 13,
                formatter: '{b}\n{c}',
                lineHeight: 15,//标签间距
                color: "#fff",
            },
            data: [
                { value: 280, name: '中央空调' },
                { value: 310, name: '烟雾报警器' },
                { value: 335, name: '户外监控' },
                { value: 380, name: '充电桩' },
                { value: 435, name: '路灯' },
            ]
        }
    ]
};

let currentOptions = option;
let this_charts = null;

onMounted(() => {
    this_charts = echarts.init(chart.value);
    this_charts.setOption(currentOptions);
});

</script>

<style scoped lang="less">
.card_box {
    position: absolute;
    left: 0.5vw;
    bottom: 22vh;
    height: 8vh;
    width: 19vw;
    background: rgba(245, 222, 179, 0);
    z-index: 16;
    color: white;
    font-family: 'shuzi';
    text-shadow: 0 0 5px white,0 0 50px white;
    font-size: 1.8vw;
    .number_style_lian{
        position: absolute;
        left: 3.8vw;
        top: 2.3vh;
    }
    .number_style_li{
        position: absolute;
        left: 13.5vw;
        top: 2.3vh;
    }
}

.bottom_box {
    position: absolute;
    bottom: 0vh;
    width: 20vw;
    height: 32vh;
    background-color: rgba(250, 235, 215, 0);
    z-index: 16;
}

.title_style {
    position: absolute;
    left: 2.1vw;
    top: -2.6vh;
    z-index: 16;
    font-family: 'albb';
    font-size: 1vw;
    color: white;
    font-weight: 600;
    letter-spacing: 1px;
    //text-shadow: 0 0 5px white,0 0 50px white;
}

// .number {
//     position: absolute;
//     top: 4vh;
//     width: 20vw;
//     height: 4vh;
//     background-color: rgba(148, 0, 0, 0);
// }

//echars 背景
#mains {
    position: absolute;
    left: 0;
    bottom: 1.2vh;
    width: 20vw;
    height: 28.5vh;
    background-color: rgba(35, 35, 35, 0);
}

.text {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 7vw;
    height: 21vh;
    background-color: rgba(250, 235, 215, 0);

    p {
        text-align: center;
        line-height: 4vh;
    }
}
</style>