<template>
  <div class="month">
    <div class="charts" ref="chart"></div>
  </div>
</template>
  
<script>

import * as echarts from "echarts";
export default {
  name: "XueXiaofenQu",
  data() {
    return {
      chart: null, //echarts图表实例
    };
  },
  methods: {
    initChart() {
      // 初始化echarts
      this.chart = echarts.init(this.$refs.chart);
      const title = {
        text: '过去一个月各时段进出校人员统计',
        textStyle: {
          color: 'white',
        },
      }
      const tooltip = {
        trigger: 'axis',
      }
      const toolbox = {
        feature: {
          saveAsImage: {}
        }
      }
      const legend = {
        data: ['出校', '进校'],
        textStyle: {
          fontSize: 14,
          color: "white",
        },
        top: 30,
      }
      const grid = {
        left: '0%',
        right: '4%',
        bottom: '5%',
        containLabel: true
      }
      const xAxis = [
        {
          type: 'category',
          boundaryGap: false,
          data: ['0-6时', '6-8时', '8-10时', '10-12时', '12-14时', '14-16时', '16-18时', '18-20时', '20-22时', '22-24时'],
          axisLabel: {
            textStyle: {
              color: "white"
            }
          }
        }
      ]
      const yAxis = [
        {
          type: 'value',
          axisLabel: {
            textStyle: {
              color: "white"
            }
          }
        }
      ]
      this.chart.setOption({
        tooltip,
        grid,
        legend,
        xAxis,
        yAxis,
        title,
        toolbox,
        series: [
          {
            lineStyle: {
              shadowColor: "#5cfbff", //透明的颜色
              shadowOffsetX: 0,
              shadowOffsetY: 0,
              opacity: 1, //透明度
              shadowBlur: 8, //阴影大小
              type: "solid", //实线
              width: 2,
            },
            name: '出校',
            type: 'line',
            data: [20, 234, 674, 876, 765, 443, 546, 657, 43]
          },
          {
            lineStyle: {
              shadowColor: "#5cfbff", //透明的颜色
              shadowOffsetX: 0,
              shadowOffsetY: 0,
              opacity: 1, //透明度
              shadowBlur: 8, //阴影大小
              type: "solid", //实线
              width: 2,
            },
            name: '进校',
            type: 'line',
            data: [35, 430, 567, 764, 674, 453, 487, 754, 50]
          },

        ]
      });
    },
  },
  mounted() {
    this.$nextTick(() => {
      this.initChart();
    });
  },
};
</script>
  
<style scoped lang="less">
.month {
  position: absolute;
  width: 48.5vw;
  height: 26.5vh;
  background-repeat: no-repeat;
}

.charts {
  height: 100%;
  width: 100%;
  background-color: rgb(100, 166, 241);
  background: rgba(0, 0, 0, 0);
  position: absolute;
  top: 0.5vh;
  left: 1vw;

}
</style>