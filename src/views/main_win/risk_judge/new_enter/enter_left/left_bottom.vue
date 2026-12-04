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
        text: '今日各时段进出校人数',
        textStyle: {
          color: 'white',
        },
      }
      const tooltip = {
        trigger: 'axis',
        axisPointer: {
          type: 'cross',
          label: {
            backgroundColor: '#6a7985'
          }
        }
      }
      const toolbox = {
        feature: {
          saveAsImage: {}
        }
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
      const legend = {
        data: ['出校', '进校'],
        textStyle: {
          fontSize: 14,
          color: "white",
        },
        top: 30,
      }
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
        xAxis,
        yAxis,
        title,
        legend,
        toolbox,
        series: [
          {
            areaStyle: {
              normal: {
                //前四个参数代表位置 左下右上，暗青色到亮青色，
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: "rgba(12,180,250, 1)" }, //从上往下的渐变
                  { offset: 1, color: "rgba(63, 208, 249, 0)" },
                ]),
              },
            },
            name: '出校',
            type: 'line',
            emphasis: {
              focus: 'series'
            },
            data: [43, 320, 234, 465, 564, 325, 325, 412]
          },
          {
            areaStyle: {
              normal: {
                //前四个参数代表位置 左下右上，暗青色到亮青色，
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: "rgba(12,180,250, 1)" }, //从上往下的渐变
                  { offset: 1, color: "rgba(63, 208, 249, 0)" },
                ]),
              },
            },
            name: '进校',
            type: 'line',
            emphasis: {
              focus: 'series'
            },
            data: [43, 320, 544, 365, 464, 325, 425, 322]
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