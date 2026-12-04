<template>
    <div class="box">
        <div class="title">负载状态</div>
        <div class="charts" ref="chart"></div>
    </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import * as echarts from "echarts";
import { init_echarts } from "./set_echarts.js"
const chart = ref(null);

var interval
function click_switch_echarts(value) {
    clearInterval(interval);
    init_echarts(chart.value, value)
}

defineExpose({ click_switch_echarts })

onMounted(() => {
    interval = init_echarts(chart.value, 15)
});

</script>

<style scoped lang="less">
.box {
    position: absolute;
    left: 0;
    top: 0;
    width: 10vw;
    height: 19vh;
}

.title {
    position: absolute;
    width: 10vw;
    height: 2vh;
    text-align: center;
    line-height: 2vh;
    color: rgb(255, 255, 255);
    font-family: 'ziku';
    font-size: 0.9em;
    letter-spacing: 1px;
}

.charts {
    position: absolute;
    top: 0.5vh;
    width: 10vw;
    height: 17vh;

}
</style>