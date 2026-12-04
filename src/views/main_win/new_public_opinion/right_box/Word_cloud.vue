<template>
    <div class="box">
        <span class="title_style">{{ word_cloud.text }}</span>
        <!-- <img src="./img/留言_标题分割线.png" style="position: absolute;left: 0;top: 0;width: 19vw;height: auto;"> -->
        <div ref="my_echarts" class="my_echarts"></div>
    </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, reactive } from "vue"
import * as echarts from "echarts";
import "echarts-wordcloud";

defineExpose({ ceshi })

var my_echarts = ref(null)
var myChart = ref(null)
var option = ""
var word_cloud = reactive({
      text: '词云：人才公寓',
    })

function resizeChart() {
    myChart.value?.resize()
}


const datas = [
    { name: "挺羡慕", value: 1764 },
    { name: "好豪华呀", value: 1045 },
    { name: "漂亮", value: 1534 },
    { name: "非常气派", value: 863 },
    { name: "我也想住这里", value: 1658 },
    { name: "独立卫浴", value: 459 },
    { name: "有空调", value: 869 },
    { name: "单间宿舍", value: 684 },
    { name: "建好了", value: 532 },
    { name: "研究生宿舍", value: 1988 },
    { name: "安静", value: 566 },
    { name: "阳台能防雨吗", value: 865 },
    { name: "高档", value: 765 },
    { name: "宽敞", value: 769 },
    { name: "马上入住", value: 486 },
    { name: "我想报考", value: 964 },
    { name: "领包入住", value: 1438 },
    { name: "楼下超市", value: 654 },
    { name: "有没有电梯", value: 1023 },
    { name: "去那读研", value: 963 },
    { name: "消防设施健全吗", value: 586 },
];
const datas_apartment = [
    { name: "挺羡慕", value: 1764 },
    { name: "好豪华呀", value: 1045 },
    { name: "漂亮", value: 1534 },
    { name: "非常气派", value: 863 },
    { name: "我也想住这里", value: 1658 },
    { name: "独立卫浴", value: 459 },
    { name: "有空调", value: 869 },
    { name: "单间宿舍", value: 684 },
    { name: "建好了", value: 532 },
    { name: "研究生宿舍", value: 1988 },
    { name: "安静", value: 566 },
    { name: "阳台能防雨吗", value: 865 },
    { name: "高档", value: 765 },
    { name: "宽敞", value: 769 },
    { name: "马上入住", value: 486 },
    { name: "我想报考", value: 964 },
    { name: "领包入住", value: 1438 },
    { name: "楼下超市", value: 654 },
    { name: "有没有电梯", value: 1023 },
    { name: "去那读研", value: 963 },
    { name: "消防设施健全吗", value: 586 },
];
const datas_dormitory = [
    { name: "上床下桌", value: 1972 },
    { name: "宽敞", value: 851 },
    { name: "有独立卫浴吗", value: 1534 },
    { name: "有电梯吗", value: 863 },
    { name: "光线明亮", value: 1658 },
    { name: "有空调", value: 459 },
    { name: "有自己的储物柜", value: 869 },
    { name: "有风扇", value: 819 },
    { name: "通风情况好", value: 532 },
    { name: "离食堂近", value: 1988 },
    { name: "绿化环境好", value: 566 },
    { name: "水电设施完善", value: 865 },
    { name: "有新洗衣机", value: 894 },
    { name: "舒适", value: 769 },
    { name: "人脸识别进入", value: 486 },
    { name: "阳台能被阳光晒到吗", value: 964 },
    { name: "学生关系和睦", value: 1438 },
    { name: "宿管认真负责", value: 654 },
    { name: "宿舍检查", value: 1108 },
    { name: "部分寝室过于吵闹", value: 923 },
    { name: "有点漏雨", value: 763 },
    { name: "大功率电器", value: 963 },
];
const datas_canteen = [
    { name: "种类丰富", value: 1240 },
    { name: "食材新鲜", value: 1151 },
    { name: "新建电动扶梯", value: 1534 },
    { name: "宽敞明亮", value: 863 },
    { name: "还有奶茶店", value: 873 },
    { name: "价格便宜", value: 459 },
    { name: "性价比高", value: 869 },
    { name: "食品安全保证", value: 819 },
    { name: "大厅座位足够", value: 532 },
    { name: "用餐环境比较吵", value: 1047 },
    { name: "选爱吃的", value: 566 },
    { name: "有自选餐", value: 865 },
    { name: "分量足", value: 894 },
    { name: "干净卫生", value: 742 },
    { name: "口味好", value: 486 },
    { name: "打菜快", value: 964 },
    { name: "支付方便", value: 1438 },
    { name: "人好多", value: 654 },
    { name: "有时候没有座位", value: 1108 },
    { name: "太拥挤了", value: 586 },
    { name: "部分窗口比较贵", value: 646 },
    { name: "部分学生用餐素质较低", value: 586 },
];

function init_echarts() {
    if (!my_echarts.value) return
    myChart.value = echarts.init(my_echarts.value);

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
                data: datas,
            },
        ],

    };
    myChart.value.setOption(option);
    //使echarts图表自适应dom容器
    window.addEventListener("resize", resizeChart);
    // myChart.on("click", (params) => {
    //     getItemInfo(params.data.id);
    // });
}
// 点击词云项
// function getItemInfo(id) {
//     console.log("---", id);
// }
function ceshi(Echarts_hot_words_index) {
    if (!myChart.value || !option) return
    if (Echarts_hot_words_index === '人才公寓') {
        word_cloud.text = "热词：人才公寓"
        option.series[0].data = datas_apartment
        myChart.value.setOption(option);
    } else if (Echarts_hot_words_index === '宿舍') {
        word_cloud.text = "热词：宿舍"
        option.series[0].data = datas_dormitory
        myChart.value.setOption(option);
    } else if (Echarts_hot_words_index === '食堂') {
        word_cloud.text = "热词：食堂"
        option.series[0].data = datas_canteen
        myChart.value.setOption(option);
    }
}

onMounted(() => {
    init_echarts()
})

onBeforeUnmount(() => {
    window.removeEventListener("resize", resizeChart)
    myChart.value?.dispose()
    myChart.value = null
})


</script>

<style scoped lang="less">
.box {
    position: relative;
    top: 61vh;
    left: 0.5vw;
    width: 19vw;
    height: 30vh;
    background: rgba(255, 255, 255, 0);
    z-index: 16;
}

.title_style {
    position: absolute;
    left: 0vw;
    top: 2vh;
    z-index: 18;
    font-family: 'albb';
    font-size: 1.1em;
    color: rgb(255, 255, 255);
    font-weight: 600;
    letter-spacing: 1px;
}

.my_echarts {
    position: absolute;
    bottom: 3vh;
    left: 50%;
    transform: translateX(-50%);
    width: 17vw;
    height: 20vh;
}
</style>
