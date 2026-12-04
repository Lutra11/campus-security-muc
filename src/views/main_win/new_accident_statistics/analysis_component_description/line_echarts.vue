<template>
    <div class="charts" ref="chart"></div>
</template>
<script setup>
import { onMounted, ref } from "vue";
import * as echarts from "echarts";
const chart = ref(null);
const option = {
    color: ['#06a0ab', '#0682ab', '#065aab', '#066eab', '#0696ab'],
    tooltip: {
        trigger: 'axis'
    },
    legend: {
        top: '5%',
        itemWidth: 5,
        itemHeight: 5,
        data: ['动物侵入','矛盾冲突','交通事故', '摔倒受伤',  '校园盗窃'],
        textStyle: { color: "#fff" }
    },
    grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
    },

    xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月'],
        axisLabel: {
            color: "#fff",
            fontSize:'10'
        }
    },
    yAxis: {
        type: 'value',
        axisLabel: {
            color: "#fff",
            fontSize:'10'
        }
    },
    series: [
        {
            name: '动物侵入',
            type: 'line',
            data: [0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
            smooth: true,
            stack: 'Total',
            areaStyle: {},
            emphasis: {
                focus: 'series'
            },
        },
        {
            name: '矛盾冲突',
            type: 'line',
            smooth: true,
            data: [0, 0, 2, 3, 1, 0, 1, 0, 2, 2],
            stack: 'Total',
            areaStyle: {},
            emphasis: {
                focus: 'series'
            },
        },
        {
            name: '交通事故',
            type: 'line',
            data: [1, 8, 6, 4, 4, 3, 1, 0, 12, 7],
            smooth: true,
            stack: 'Total',
            areaStyle: {},
            emphasis: {
                focus: 'series'
            },
        },
        {
            name: '摔倒受伤',
            type: 'line',
            smooth: true,
            data: [6, 11, 6, 4, 5, 8, 6, 2, 11, 6],
            stack: 'Total',
            areaStyle: {},
            emphasis: {
                focus: 'series'
            },
        },

        {
            name: '校园盗窃',
            type: 'line',
            data: [4, 8, 4, 6, 6, 4, 1, 0, 11, 6],
            smooth: true,
            stack: 'Total',
            areaStyle: {},
            emphasis: {
                focus: 'series'
            },
        },

    ]
}
let charts = null;
onMounted(() => {
    charts = echarts.init(chart.value);
    charts.setOption(option);
});
</script>

<style scoped lang="less">
.charts {
    position: absolute;
    top: 5vh;
    left: 0.5vw;
    width: 21vw;
    height: 12vw;
    background-color: rgba(0, 48, 80, 0);
}
</style>
