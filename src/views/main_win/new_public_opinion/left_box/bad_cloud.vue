<template>
  <div class="box">
    <span class="title_style">负面词云</span>
    <img
      src="./img/留言_标题分割线.png"
      style="position: absolute; left: 0; top: 0; width: 19vw; height: auto"
    />
    <div ref="my_echarts" class="my_echarts"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import * as echarts from "echarts";
import "echarts-wordcloud";



var my_echarts = ref(null);
var myChart = ref(null);
var option = "";

function resizeChart() {
  myChart.value?.resize();
}


const datas = [
  { name: "食堂事物馊味", value: 750 },
  { name: "电梯启动不了", value: 950 },
  { name: "大功率电器", value: 789 },
  { name: "风扇冒烟", value: 863 },
  { name: "宿舍漏水", value: 873 },
  { name: "宿舍跳闸", value: 459 },
  { name: "山上野猪", value: 869 },
  { name: "有人钓鱼", value: 819 },
  { name: "爬树", value: 532 },
  { name: "翻墙", value: 1047 },
  { name: "人群拥挤", value: 566 },
  { name: "电瓶车头盔", value: 865 },
  { name: "夜不归宿", value: 894 },
  { name: "校园带刀", value: 451 },
];

function init_echarts() {
  if (!my_echarts.value) return;
  myChart.value = echarts.init(my_echarts.value);

  const color = [
    "#86D4FF",
    "#FF8F6C",
    "#2CF263",
    "#9FA8F7",
    "#1274FF",
    "#E6613D",
    "#FFC629",
    "#FFAB2E",
    "#F78289",
    "#FF6C96",
    "#45BFD4",
    "#4E31FF",
    "#31FBFB",
    "#86D4FF",
    "#BF8AFD",
    "#FFF500",
    "#DE58FF",
    "#72ED7C",
    "#0BEEB8",
    "#931CFF",
  ];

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
          color: (v) => `${color[v.dataIndex]}`,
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

onMounted(() => {
  init_echarts();
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", resizeChart);
  myChart.value?.dispose();
  myChart.value = null;
});
</script>

<style scoped lang="less">
.box {
  position: relative;
  top: 63vh;
  left: 0.5vw;
  width: 19vw;
  height: 30vh;
  background: rgba(255, 255, 255, 0);
  z-index: 16;
}

.title_style {
  position: absolute;
  left: 1.8vw;
  top: 0.6vh;
  z-index: 18;
  font-family: "albb";
  font-size: 1.1em;
  color: rgb(255, 255, 255);
  font-weight: 600;
  letter-spacing: 1px;
}

.my_echarts {
  position: absolute;
  bottom: 4vh;
  left: 50%;
  transform: translateX(-50%);
  width: 17vw;
  height: 20vh;
}
</style>
