<template>
    <div class="cloud_pop">
        <div ref="title" class="title">舆论热点-逸夫楼</div>
        <div ref="my_echarts" class="my_echarts"></div>
    </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import * as echarts from "echarts";
import "echarts-wordcloud";
var my_echarts = ref(null)
var myChart
var option

function resizeChart() {
    myChart?.resize()
}


function init_echarts() {
    myChart = echarts.init(my_echarts.value);

    const color = [
        '#86D4FF',
        '#FF8F6C',
        '#2CF263',
        '#9FA8F7',
        '#1274FF',
        '#E6613D',
        '#FFC629',
        '#FFAB2E',
        '#F78289',
        '#FF6C96',
        '#45BFD4',
        '#4E31FF',
        '#31FBFB',
        '#86D4FF',
        '#BF8AFD',
        '#FFF500',
        '#DE58FF',
        '#72ED7C',
        '#0BEEB8',
        '#931CFF',
    ]

    option = {
        tooltip: {
            show: true,
        },
        series: [
            {
                name: "",
                type: "wordCloud",
                sizeRange: [12, 40],
                rotationRange: [-20, 20],
                shape: "rectangle",
                left: "center",
                top: "center",
                width: "100%",
                height: "100%",
                gridSize: 7,
                textPadding: 0,
                autoSize: {
                    enable: true,
                    minSize: 4,
                },
                textStyle: {
                    fontFamily: "sans-serif",
                    fontWeight: "bold",
                    color: v => (
                        `${color[v.dataIndex]}`
                    ),

                },
                // 鼠标进入样式
                emphasis: {
                    focus: "self",
                    textStyle: {
                        shadowBlur: 5,
                        shadowColor: "#F5F5F5",
                    },
                },
                data: other,
            },
        ],

    };
    myChart.setOption(option);

    window.addEventListener("resize", resizeChart);

}

onBeforeUnmount(() => {
    window.removeEventListener("resize", resizeChart)
    myChart?.dispose()
    myChart = null
})

const yifu = [
    { name: "教室宽敞明亮", value: 1764 },
    { name: "教学设施完善", value: 1045 },
    { name: "适合多种教学环境", value: 1534 },
    { name: "部分教室隔音不好", value: 863 },
    { name: "老师认真负责", value: 1658 },
    { name: "有饮水机", value: 459 },
    { name: "有空调", value: 869 },
    { name: "一楼文具店", value: 769 },
    { name: "墙面有部分脱落", value: 486 },
    { name: "教室很多", value: 964 },
    { name: "多媒体教学", value: 1438 },
    { name: "前后监控", value: 654 },
    { name: "桌椅整齐干净", value: 1023 },
    { name: "周围环境安静", value: 963 },
    { name: "部分设施老化", value: 1086 },
]

const shitang = [
    { name: "价格便宜", value: 459 },
    { name: "性价比高", value: 1669 },
    { name: "食品安全保证", value: 819 },
    { name: "大厅座位足够", value: 532 },
    { name: "用餐环境比较吵", value: 1047 },
    { name: "选爱吃的", value: 566 },
    { name: "有自选餐", value: 865 },
    { name: "分量足", value: 894 },
    { name: "干净卫生", value: 742 },
    { name: "种类丰富", value: 1240 },
    { name: "食材新鲜", value: 1151 },
    { name: "新建电动扶梯", value: 1134 },
    { name: "宽敞明亮", value: 863 },
    { name: "有时候没有座位", value: 1108 },
    { name: "太拥挤了", value: 586 },
    { name: "部分窗口比较贵", value: 646 },
]

const other = [
    { name: "光线明亮", value: 1458 },
    { name: "有空调", value: 459 },
    { name: "有自己的储物柜", value: 869 },
    { name: "有风扇", value: 819 },
    { name: "通风情况好", value: 532 },
    { name: "离食堂近", value: 1088 },
    { name: "绿化环境好", value: 1766 },
    { name: "水电设施完善", value: 865 },
    { name: "舒适", value: 1169 },
    { name: "人脸识别进入", value: 486 },
    { name: "有点漏雨", value: 763 },
    { name: "建筑修建时间久", value: 964 },
    { name: "学生关系和睦", value: 1338 },
    { name: "经常有安保人员巡逻", value: 869 },
    { name: "宿管认真负责", value: 654 },
]

function echarts_setOption(name) {
    if (name == "教学区" || name == "学术核心区" || name == "逸夫楼") {
        option.series[0].data = yifu
    } else if (name == "宿舍生活区" || name == "山下食堂") {
        option.series[0].data = shitang
    } else {
        option.series[0].data = other
    }
    myChart.setOption(option);
}

defineExpose({ echarts_setOption })

onMounted(() => {
    init_echarts()
})
</script>

<style scoped lang="less">
.cloud_pop {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);

    background-color: #2952a3c9;
    width: 25.1vw;
    height: 34.4vh;

    .title {

        width: 25vw;
        height: 4vh;
        font-size: 20px;
        color: aliceblue;
        text-align: center;
        line-height: 35px;
        border: solid 1.5px rgb(113, 134, 204);
        background-color: #2142859d;

    }

    .my_echarts {
        width: 25vw;
        height: 30vh;
        border: solid 1.5px rgb(113, 134, 204);
        background-color: #2952a3bb;


    }

}
</style>
