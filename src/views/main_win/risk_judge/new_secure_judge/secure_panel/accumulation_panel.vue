<template>
    <div>
        <span class="title">监控人流量矩形数图</span>
        <span class="time"><el-date-picker v-model="value3" type="datetime" :placeholder="timeDefaultShow"
                :default-time="defaultTime" /></span>
        <span class="gather" @click="accumulation_transfer('聚集区域分析')" :class="{ active: isgather }">聚集区域分析</span>
        <span class="hot" @click="accumulation_transfer('热力图')" :class="{ active: ishot }">监控人流热力图</span>

        <div class="rectangle_chart" ref="echarts_ref"></div>
    </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
const emit = defineEmits(["accumulation_transfer"])
//日期选择器
var timeDefaultShow = new Date();
const year = timeDefaultShow.getFullYear();
const month = (timeDefaultShow.getMonth() + 1).toString().padStart(2, '0');
const day = timeDefaultShow.getDate().toString().padStart(2, '0');
timeDefaultShow = `${year}-${month}-${day}`;

const value3 = ref('')
const defaultTime = new Date(2023, 10, 10, 12, 0, 0)

const shortcuts = [
    {
        text: 'Today',
        value: new Date(),
    },
    {
        text: 'Yesterday',
        value: () => {
            const date = new Date()
            date.setTime(date.getTime() - 3600 * 1000 * 24)
            return date
        },
    },
    {
        text: 'A week ago',
        value: () => {
            const date = new Date()
            date.setTime(date.getTime() - 3600 * 1000 * 24 * 7)
            return date
        },
    },
]



var isgather = ref(false)
var ishot = ref(false)
function accumulation_transfer(event_type) {
    emit('accumulation_transfer', event_type)
    if (event_type == "聚集区域分析") {
        isgather.value = !isgather.value
    }
    else if (event_type == '热力图') {
        ishot.value = !ishot.value
    }
}

import * as echarts from 'echarts';
var echarts_ref = ref(null)
var myChart

const monitor_josn = require('@/assets/geojson/facility/monitorPoints.json')

var echarts_data = []

for (let i = 0; i < monitor_josn.features.length; i++) {
    const feature = monitor_josn.features[i]
    const count = feature.properties.count
    const name = feature.properties.name
    if (count > 30) {
        echarts_data.push({
            name: name,
            value: count
        })
    }

}

var option = {
    tooltip: {
        trigger: 'item',
    },
    series: [
        {
            type: 'treemap',
            data: echarts_data,
            levels: [
                {
                    color: ['#123654', '#073a64', '#1B517E'],
                    colorMappingBy: 'value',
                    itemStyle: {
                        gapWidth: 1
                    }
                }
            ],

        },

    ]
};

onMounted(() => {
    myChart = echarts.init(echarts_ref.value);
    myChart.setOption(option);
})

</script>



<style scoped lang="less">
.rectangle_chart {
    position: absolute;
    top: 8vh;
    width: 46vw;
    height: 22vh;
}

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


.hot,
.gather {
    position: absolute;
    top: 0;
    display: inline-block;
    width: 6vw;
    height: 3vh;
    line-height: 3vh;
    text-align: center;
    font-size: 0.9em;
    font-family: "ziku";
    border-radius: 3px;
    color: rgb(255, 255, 255);
    background: rgba(13, 78, 175, 0.74);
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
        background: rgba(50, 163, 255, 0.718);
    }

    &.active {
        background: rgba(50, 163, 255, 0.718);
    }
}

.gather {
    top: 5vh;
    right: 7vw;
}

.hot {
    top: 5vh;
    right: 0.5vw;
}
</style>
