<template>
    <div class="charts" ref="chart"></div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import * as echarts from "echarts";
const chart = ref(null);
const option = {
    tooltip: {
        trigger: 'item'
    },
    legend: {
        top: '30%',
        right: '2%',
        itemWidth: 10,
        itemHeight: 10,
        textStyle: {
            color: "rgba(255,255,255,.8)",
            fontSize: "13"
        },
        type: 'scroll',
        orient: 'vertical',
        itemGap: 15,//图例之间的间距
        borderColor: 'none',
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
            radius: ['30%', '58%'],
            center: ['45%', '50%'],
            avoidLabelOverlap: false,
            itemStyle: {
                borderRadius: 4,
                borderWidth: 1
            },
            label: {
                show: false,
                position: 'center'
            },
            emphasis: {
                label: {
                    show: true,
                    fontSize: 16,
                    fontWeight: 'bold'
                }
            },
            // 引导线调整
            labelLine: {
                // 连接扇形图线长
                length: 15,
                // 连接文字线长
                length2: 10
            },
            label: {
                fontSize: 15,
                formatter: '{b}\n{c}',
                lineHeight: 15,//标签间距
                color: "#fff",
            },
            data: [
                { value: 68, name: '交通事故' },
                { value: 96, name: '摔倒受伤' },
                { value: 11, name: '矛盾冲突' },
                { value: 92, name: '校园盗窃' },
                { value: 5, name: '动物入侵' },

            ]
        }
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
    position: fixed;
    top: 5vh;
    left: 1vw;
    width: 20vw;
    height: 25vh;
    background-color: rgba(0, 48, 80, 0);
}
</style>