<template>
    <div style="position: relative;">
        <div class="top_box">
            <span class="title_style">数据来源</span>
            <img src="./img/数据来源_标题分割线.png" style="position: absolute;left: 0;top: 1vh;width: 19vw;height: auto;">

            <!-- echart 容器 -->
            <div id="mains" ref="chart"></div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref, onBeforeUnmount } from "vue";
import * as echarts from "echarts";
const chart = ref(null);
let interval
const option = {
    legend: {
        bottom: "0%",
        // right: "0%",
        // 小图标的宽度和高度
        itemWidth: 10,
        itemHeight: 10,
        textStyle: {
            color: "rgba(255,255,255,.8)",
            fontSize: "12"
        },
        type: 'scroll',
        // orient: 'vertical',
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
            radius: [20, 60],
            center: ['50%', '55%'],
            roseType: 'area',
            itemStyle: {
                borderRadius: 3,

            },
            // 引导线调整
            labelLine: {
                // 连接扇形图线长
                length: 6,
                // 连接文字线长
                length2: 8
            },
            label: {
                fontSize: 13,
                formatter: '{b}\n{c}',
                lineHeight: 15,//标签间距
                color: "#fff",
            },
            data: [
                { value: 3240, name: '微博' },
                { value: 2930, name: '短视频' },
                { value: 2980, name: 'bilibili' },
                { value: 3350, name: '百度贴吧' },
                { value: 2850, name: '今日校园' },
            ]
        }
    ]
};

let this_charts = null;
onMounted(() => {
    this_charts = echarts.init(chart.value);
    this_charts.setOption(option);
    // console.log(option.series[0].data)
    interval = setInterval(() => {
        // 当第一个数据大于value大于5000时复位数据
        if (option.series[0].data[0].value > 5000) {
            var new_data = [
                { value: 3240, name: '微博' },
                { value: 2930, name: '短视频' },
                { value: 2980, name: 'bilibili' },
                { value: 3350, name: '百度贴吧' },
                { value: 2850, name: '今日校园' },
            ]
            option.series[0].data = new_data
            this_charts.setOption(option);
        // 否则每个数据每x秒自增0-10内
        } else {
            for (let i = 0; i < option.series[0].data.length; i++) {
                option.series[0].data[i].value += Math.floor(Math.random()*5)+1;
                this_charts.setOption(option);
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
#mains {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: 0.5vh;
    width: 20vw;
    height: 25vh;
    background-color: rgba(35, 35, 35, 0);
}

.top_box {
    position: absolute;
    top: 1vh;
    left: 0.5vw;
    width: 19vw;
    height: 27vh;
    background: rgba(255, 255, 255, 0);
    z-index: 16;
}

.title_style {
    position: absolute;
    left: 1.8vw;
    top: 1.4vh;
    z-index: 18;
    font-family: 'albb';
    font-size: 1.1em;
    color: white;
    font-weight: 600;
    letter-spacing: 1px;
}
</style>