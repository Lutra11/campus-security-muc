<template>
  <div id="spatial_bottom">
    <div class="human">
      <div class="callChartAaea">
        <div id="callOutChart" v-show="showChart == 1" :style="{
          height: '58vh',
          width: '19vw',
        }"></div>
        <div id="callInChart" v-show="showChart == 2" :style="{
          height: '58vh',
          width: '19vw',
        }"></div>
      </div>
    </div>
    <div class="callBtn">
      <el-row>
        <el-button class="region_east" color="#3d62db" @click="changeOutColor(1)">东 区</el-button>
        <el-button class="region_west" color="#3d62db" @click="changeInColor(2)">西 区</el-button>
      </el-row>
    </div>
  </div>
</template>
  
<script>
import * as echarts from "echarts";
import { reduce } from "lodash";
export default {
  mounted() {
    this.drawLine();
  },
  data() {
    return {
      outColor: "danger",
      inColor: "",
      showChart: 1,
    };
  },
  methods: {
    drawLine() {
      // 基于准备好的dom，初始化echarts实例

      let callOutChart = echarts.init(document.getElementById("callOutChart"));
      let callInChart = echarts.init(document.getElementById("callInChart"));
      // 绘制图表
      callOutChart.setOption({
        //标题
        //背景色
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "shadow",
          },
        },
        title: {
          text: "东区监控显示人数",
          left: "center",
          textStyle: {
            color: "white"
          }
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          containLabel: true,
        },
        xAxis: {
          type: "value",
          boundaryGap: [0, 0.01],
        },
        yAxis: {
          type: "category",
          data: [
            "山下食堂",
            "校门口",
            "文学楼",
            "操场",
            "无人超市",
            "2#4#宿舍",
            "1#3#宿舍",
            "2A宿舍",
            "电气楼",
            "篮球场",
            "体育馆",
            "5#7#宿舍",
          ],
          axisLabel: {
            textStyle: {
              color: "white"
            }
          }

        },
        series: [
          {
            itemStyle: {
              normal: {
                shadowColor: "#5cfbff",
                shadowOffsetX: 0,
                shadowOffsetY: 0,
                shadowBlur: 8,
                barBorderRadius: [0, 10, 10, 0],
                //这里是重点
                color: new echarts.graphic.LinearGradient(
                  1, 0, 0, 0, [{//只要修改前四个参数就ok
                    offset: 0,
                    color: '#AED6F1 '
                  }, //柱图渐变色
                  {
                    offset: 1,
                    color: '#3498DB'
                  }
                ]
                ),
              },
            },
            label: {
              show: true, //开启显示
              position: "right", //在上方显示
              textStyle: {
                //数值样式
                color: "white", //字体颜色
                fontSize: 10, //字体大小
              },
            },
            type: "bar",
            data: [41, 45, 25, 13, 36, 31, 24, 54, 45, 39, 11, 55],
          },
        ],
      });

      callInChart.setOption({
        //标题
        //背景色
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "shadow",
          },
        },
        title: {
          text: "西区监控显示人数",
          left: "center",
          textStyle: {
            color: "white"
          }
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          containLabel: true,
        },
        xAxis: {
          type: "value",
          boundaryGap: [0, 0.01],
        },
        yAxis: {
          type: "category",
          data: [
            "逸夫楼",
            "会峰湖",
            "山上食堂",
            "知行桥",
            "地信楼",
            "山上宿舍",
            "数学楼",
            "化工楼",
            "9#10#宿舍",
            "行政楼",
            "后门",
            "山上操场"
          ],
          axisLabel: {
            textStyle: {
              color: "white"
            }
          }
        },
        series: [
          {
            itemStyle: {
              normal: {
                shadowColor: "#5cfbff",
                shadowOffsetX: 0,
                shadowOffsetY: 0,
                shadowBlur: 8,
                barBorderRadius: [0, 10, 10, 0],
                color: new echarts.graphic.LinearGradient(
                  1, 0, 0, 0, [{//只要修改前四个参数就ok
                    offset: 0,
                    color: '#AED6F1 '
                  }, //柱图渐变色
                  {
                    offset: 1,
                    color: '#3498DB'
                  }
                ]
                ),
              },
            },
            label: {
              show: true, //开启显示
              position: "right", //在上方显示
              textStyle: {
                //数值样式
                color: "white", //字体颜色
                fontSize: 10, //字体大小
              },
            },
            color: reduce,
            type: "bar",
            data: [31, 16, 45, 24, 45, 26, 24, 12, 29, 24, 31, 45],
          },
        ],
      });
    },

    changeOutColor(val) {
      this.showChart = val;
      if (this.outColor == "") {
        this.outColor = "danger";
        this.inColor = "";
      }
    },
    changeInColor(val) {
      this.showChart = val;
      if (this.inColor == "") {
        this.inColor = "danger";
        this.outColor = "";
      }
    },
  },
};
</script>
  
<style lang="less" scoped>
#spatial_bottom {
  position: relative;
}

.callBtn {
  position: absolute;
  top: 1vh;
  right: 0.5vw;
}
.region_west{
  position: absolute;
  height: 2.5vh;
  width: 3vw;
  right: 1vw;
  top: 4vh;
  font-size: 1.5vh;
  color: #ffffff;
  background-color: rgba(58, 78, 252, 0.986);
}
.region_east{
  position: absolute;
  height: 2.5vh;
  width: 3vw;
  right: 1vw;
  top: 0.5vh;
  font-size: 1.5vh;
  color: #ffffff;
  background-color: rgba(58, 78, 252, 0.986);
}

.human {
  position: absolute;
  left: 0.5vw;
  top: 3vh;
  background: rgba(162, 0, 0, 0);
}
</style>