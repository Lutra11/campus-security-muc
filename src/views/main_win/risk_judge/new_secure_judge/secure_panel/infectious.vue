<template>
    <span class="title">校园传染病上报人数</span>
    <div class="time">
        <el-date-picker v-model="date_value" type="datetimerange" unlink-panels range-separator="至"
            :start-placeholder="timeDefaultShow_start" :end-placeholder="timeDefaultShow" :shortcuts="shortcuts" />
    </div>
    <div class="charts" ref="chart"></div>
</template>


<script setup>
import { onMounted, ref } from "vue";
import * as echarts from "echarts";
//日期选择器
var timeDefaultShow = new Date();
const year = timeDefaultShow.getFullYear();
const month = (timeDefaultShow.getMonth() + 1).toString().padStart(2, '0');
const day = timeDefaultShow.getDate().toString().padStart(2, '0');
timeDefaultShow = `${year}-${month}-${day}`;
var timeDefaultShow_start = `${year}-${month - 1}-${day}`;

const value3 = ref('')

const chart = ref(null);
const option = {
    grid: {
        top: '5%',
        left: '3%',
        right: '4%',
        bottom: '20%',
        containLabel: true
    },
    xAxis: {
        type: 'category',
        axisLabel: {
            color: "#fff",
            fontSize: '13'
        },
        data: ['9.1', '9.2', '9.3', '9.4', '9.5', '9.6', '9.7', '9.8', '9.9', '9.10', '9.11', '9.12', '9.13', '9.14', '9.15', '9.16', '9.17', '9.18', '9.19', '9.20', '9.21', '9.22', '9.23', '9.24', '9.25', '9.26', '9.27', '9.28', '9.29', '9.30']
    },
    yAxis: {
        type: 'value',
        axisLabel: {
            color: "#fff",
            fontSize: '14'
        }
    },
    dataZoom: [
        {
            type: 'inside',
            start: 0,
            end: 100,
            height: 10,//组件高度
            top: '100%'
        },

        {
            start: 0,
            end: 10
        },

    ],
    series: [
        {
            data: [0, 1, 1, 0, 1, 2, 5, 4, 4, 3, 1, 1, 1, 2, 1, 2, 2, 4, 2, 1, 0, 1, 1, 0, 1, 2, 2, 1, 1, 1],
            type: 'line',
            smooth: true
        }
    ]
};
let charts = null;
onMounted(() => {
    charts = echarts.init(chart.value);
    charts.setOption(option);
});
</script>



<style scoped lang="less">
.title {
    position: absolute;
    left: 0.5vw;
    top: 5vh;
    width: 10vw;
    font-family: 'ziku';
    font-size: 1.1em;
    color: white;
    letter-spacing: 1px;
}

.time {
    position: absolute;
    top: 4.5vh;
    left: 11vw;

    :deep(.el-date-editor::placeholder ){
        color: rgb(255, 255, 255);
    }

    :deep(.el-input__wrapper ){
        color: #fff;
        background-color: rgba(255, 255, 255, 0);
        border: 2px solid rgba(43, 135, 158, 0.7);
        height: 3vh;
        width: 15vw;
    }

    :deep(.el-date-editor.el-input__wrapper ){
        box-shadow: 0px 0px 0px 0px
    }
}

.charts {
    position: absolute;
    left: 0.5vw;
    bottom: 1vh;
    width: 45vw;
    height: 22vh;
}
</style>