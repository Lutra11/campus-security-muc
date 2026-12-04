<template>
    <div class="charts" ref="chart"></div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import * as echarts from "echarts";
const option = {
    legend: {
        // data: ["1", "2", "3"],
        left: '10%',
        top: '0%',
        textStyle: {
            color: "#fff"
        },
    },
    xAxis: {
        type: 'category',
        axisLabel: {
            color: "rgba(255,255,255,.7)",
            fontSize: "12"
        },
        axisTick: {
            show: false
        },
        data: ['00:00', '01:00', '02:00', '03:00', '04:00', '05:00', '06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00', '24:00']
    },
    yAxis: {
        type: 'value',
        axisLabel: {
            color: "rgba(255,255,255,.6)",
            fontSize: "12"
        },
    },
    grid: {
        top: "15%",
        left: '3%',
        right: '4%',
        bottom: '25%',
        containLabel: true
    },
    tooltip: {
        trigger: 'axis',
        axisPointer: {
            type: 'cross',
            animation: false,
            label: {
                backgroundColor: '#505765'
            }
        }
    },
    dataZoom: [
        {
            show: true,
            realtime: true,
            start: 0,
            end: 100,
            height: 20,//组件高度
        },
        {
            type: 'inside',
            realtime: true,
            start: 10,
            end: 50,
        }
    ],
    series: [
        {
            name: '服务器1',
            data: [0.8, 0.3, 0.72, 0.1, 0.7, 0.21, 0.12, 0.5, 0.75, 0.32, 0.25, 0.75, 0.33, 0.5, 0.82, 0.65, 0.53, 0.22, 0.32, 0.37, 0.65, 0.22, 0.32],
            type: 'line',
            smooth: true
        },
        {
            name: '服务器2',
            data: [0.72, 0.2, 0.82, 0.3, 0.62, 0.2, 0.2, 0.3, 0.62, 0.21, 0.21, 0.68, 0.2, 0.41, 0.75, 0.16, 0.49, 0.32, 0.41, 0.56, 0.15, 0.34, 0.68],
            type: 'line',
            smooth: true
        },
        {
            name: '服务器3',
            data: [0.82, 0.32, 0.78, 0.5, 0.68, 0.27, 0.15, 0.20, 0.72, 0.11, 0.31, 0.71, 0.30, 0.31, 0.69, 0.1, 0.3, 0.4, 0.11, 0.56, 0.3, 0.74, 0.28],
            type: 'line',
            smooth: true
        },
    ]
}
let charts = null;
onMounted(() => {
    charts = echarts.init(chart.value);
    charts.setOption(option);
});
const chart = ref(null);

</script>

<style scoped lang="less">
.charts {
    position: absolute;
    top: 0vh;
    width: 19vw;
    height: 25vh;
}
</style>