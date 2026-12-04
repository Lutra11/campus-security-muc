<script setup>
import * as echarts from 'echarts';
import { onMounted } from 'vue';
import axios from 'axios'
import { useStore } from 'vuex'
const store = useStore()

var risk_date = []
var risk_amount = []

async function axios_risk_data() {
    return axios({
        method: 'get',
        url: store.state.host + '/data/RiskCount.json',
    }).then(function (response) {
        risk_date = []
        risk_amount = []
        response.data.forEach(item => {
            risk_date.push(item.name);
            risk_amount.push(item.value);
        });
    })
}

function create_echarts() {
    var chartDom = document.getElementById('sequential')
    var myChart = echarts.init(chartDom)
    var option

    option = {
        title: {
            text: '校园危险发生次数统计',
            left: '200',
            top:'30',
            textStyle:
            {
                color: 'white'
            }
        },
        grid: {
            bottom: 80
        },
        textStyle: {
            color: '#fff' // 设置图例字体颜色为白色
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
        legend: {
            data: ['危险次数'],
            top: 30,
            textStyle: {
                color: 'white'
            }
        },
        dataZoom: [
            {
                show: true,
                realtime: true,
                start: 85,
                end: 99
            },
            {
                type: 'inside',
                realtime: true,
                start: 10,
                end: 50
            }
        ],
        xAxis: [
            {
                type: 'category',
                boundaryGap: false,
                axisLine: { onZero: false },
                data: risk_date
            }
        ],
        yAxis: [
            {
                name: '危险次数',
                type: 'value'
            },
        ],
        series: [
            {
                name: '危险次数',
                type: 'line',
                areaStyle: {},
                lineStyle: {
                    width: 1
                },
                emphasis: {
                    focus: 'series'
                },
                data: risk_amount,
                smooth: true
            },
        ]
    };

    myChart.setOption(option)

}

async function order_axios() {
    await axios_risk_data()
    create_echarts()
}

onMounted(() => {
    order_axios()
})
</script>

<template>
    <div class="event_statistics_line">
        <div id="sequential"></div>
    </div>
</template>


<style scoped lang="less">
.event_statistics_line {
    width: 55vw;
    height: 32vh;
    position: fixed;
    left: 17vw;
    top: 69vh;
    background-image: url(../img/横框.png);
    background-size: 55vw 32vh;
}

#sequential {
    width: 55vw;
    height: 30vh;
}
</style>