<template>
  <div class="risk_right">

      <div class="charts" ref="chart"></div>


    <div class="buttons">
      <button class="tb1" @click="changeChart(1)">近三年</button>
      <button class="tb2" @click="changeChart(2)">近一年</button>
      <button class="tb3" @click="changeChart(3)">近三月</button>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import * as echarts from "echarts";

const chart = ref(null);
const options1 = {
  title: {
    text: "过去三年校园各区域危险发生次数",
    textStyle: {
      color: "white",
    },
  },
  tooltip: {
    trigger: "item",
    formatter: "{a} <br/>{b}: {c} ({d}%)",
  },
  series: [
    {
      itemStyle: {
        normal: {
          shadowColor: "#0D98BA",
          shadowOffsetX: 0,
          shadowOffsetY: 0,
          shadowBlur: 10,
        }
      },
      name: "危险发生次数",
      type: "pie",
      selectedMode: "single",
      radius: [0, "30%"],
      label: {
        position: "inner",
        fontSize: 14,
      },
      labelLine: {
        show: false,
      },
      data: [
        { value: 470, name: "东区" },
        { value: 612, name: "西区" },
        { value: 120, name: "后山", selected: true },
      ],
    },
    {
      itemStyle: {
        normal: {
          shadowColor: "#0D98BA",
          shadowOffsetX: 0,
          shadowOffsetY: 0,
          shadowBlur: 10,
        }
      },
      name: "危险发生次数",
      type: "pie",
      radius: ["45%", "60%"],
      labelLine: {
        length: 30,
      },
      label: {
        formatter: "{b|{b}}\n{c|{c}}",
        borderColor: '#8C8D8E',
        borderWidth: 1,
        borderRadius: 4,
        rich: {
          b: {
            color: "#f0f0f4",
            fontSize: 14,
            fontWeight: "bold",
            lineHeight: 33,
          },
          c: {
            color: "#f0f0f4",
            fontSize: 13,
            fontWeight: "bold",
            align: 'center'
          },
        },
      },
      data: [
        { value: 156, name: "东区操场" },
        { value: 148, name: "东区教学楼" },
        { value: 143, name: "东区宿舍" },
        { value: 23, name: "前门" },
        { value: 176, name: "西区宿舍" },
        { value: 43, name: "知行桥" },
        { value: 29, name: "西区操场" },
        { value: 165, name: "西区教学楼" },
        { value: 24, name: "东南二门" },
        { value: 175, name: "综合性教学楼" },
      ],
    },
  ],
};
const options2 = {
  title: {
    text: "过去一年校园各区域危险发生次数",
    textStyle: {
      color: "white",
    },
  },
  tooltip: {
    trigger: "item",
    formatter: "{a} <br/>{b}: {c} ({d}%)",
  },
  series: [
    {
      name: "危险发生次数",
      type: "pie",
      selectedMode: "single",
      radius: [0, "30%"],
      label: {
        position: "inner",
        fontSize: 14,
      },
      labelLine: {
        show: false,
      },
      data: [
        { value: 161, name: "东区" },
        { value: 200, name: "西区" },
        { value: 10, name: "后山", selected: true },
      ],
    },
    {
      name: "危险发生次数",
      type: "pie",
      radius: ["45%", "60%"],
      labelLine: {
        length: 30,
      },
      label: {
        formatter: "{b|{b}}\n{c|{c}}",
        borderColor: '#8C8D8E',
        borderWidth: 1,
        borderRadius: 4,
        rich: {
          b: {
            color: "#f0f0f4",
            fontSize: 14,
            fontWeight: "bold",
            lineHeight: 33,
          },
          c: {
            color: "#f0f0f4",
            fontSize: 13,
            fontWeight: "bold",
            align: 'center'
          },
        },
      },
      data: [
        { value: 54, name: "东区操场" },
        { value: 43, name: "东区教学楼" },
        { value: 54, name: "东区宿舍" },
        { value: 10, name: "前门" },
        { value: 61, name: "西区宿舍" },
        { value: 19, name: "知行桥" },
        { value: 15, name: "西区操场" },
        { value: 54, name: "西区教学楼" },
        { value: 8, name: "东南二门" },
        { value: 43, name: "综合性教学楼" },
      ],
    },
  ],
};
const options3 = {
  title: {
    text: "过去三月校园各区域危险发生次数",
    textStyle: {
      color: "white",
    },
  },
  tooltip: {
    trigger: "item",
    formatter: "{a} <br/>{b}: {c} ({d}%)",
  },
  series: [
    {

      name: "危险发生次数",
      type: "pie",
      selectedMode: "single",
      radius: [0, "30%"],
      label: {
        position: "inner",
        fontSize: 14,
      },
      labelLine: {
        show: false,
      },
      data: [
        { value: 75, name: "东区" },
        { value: 80, name: "西区" },
        { value: 4, name: "后山", selected: true },
      ],
    },
    {
      name: "危险发生次数",
      type: "pie",
      radius: ["45%", "60%"],
      labelLine: {
        length: 30,
      },
      label: {
        formatter: "{b|{b}}\n{c|{c}}",
        borderColor: '#8C8D8E',
        borderWidth: 1,
        borderRadius: 4,
        rich: {
          b: {
            color: "#f0f0f4",
            fontSize: 14,
            fontWeight: "bold",
            lineHeight: 33,
          },
          c: {
            color: "#f0f0f4",
            fontSize: 13,
            fontWeight: "bold",
            align: 'center'
          },
        },
      },
      data: [
        { value: 26, name: "东区操场" },
        { value: 23, name: "东区教学楼" },
        { value: 21, name: "东区宿舍" },
        { value: 5, name: "前门" },
        { value: 19, name: "西区宿舍" },
        { value: 9, name: "知行桥" },
        { value: 4, name: "西区操场" },
        { value: 34, name: "西区教学楼" },
        { value: 2, name: "东南二门" },
        { value: 12, name: "综合性教学楼" },
      ],
    },
  ],
};
let currentOptions = options1;
let charts = null;
onMounted(() => {
  charts = echarts.init(chart.value);
  charts.setOption(currentOptions);
});
function changeChart(chartNumber) {
  const charts = echarts.init(chart.value);
  if (chartNumber === 1) {
    currentOptions = options1;
  } else if (chartNumber === 2) {
    currentOptions = options2;
  } else if (chartNumber === 3) {
    currentOptions = options3;
  }
  charts.setOption(currentOptions);
}
</script>

<style scoped lang="less">
.risk_right {
  position: absolute;
  width: 27vw;
  height: 44vh;
  left: 0.5vw;
  background-image: url(../img/bg_report.png);
  background-size: 27vw 44vh;
  background-repeat: no-repeat;
}

.charts {
  height: 42vh;
  width: 27vw;
  background-color: rgb(100, 166, 241);
  background: rgba(0, 0, 0, 0);
  position: absolute;
  top: 1vh;
}

button {
  height: 3vh;
  width: 3vw;
  background-color: rgb(37, 121, 170);
  color: white;
  margin-left: 0.5vw;
  border-radius: 10%;
  font-size: 1.5vh;
  cursor: pointer;
}

button:hover {
  background-color: rgb(95, 196, 255);
}

.buttons {
  position: absolute;
  right: 1.6vw;
  top: 1vh;

}
</style>
