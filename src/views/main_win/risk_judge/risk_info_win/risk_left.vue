<template>
    <div class="risk_left">
        <div class="cam-container">
            <div class="charts" ref="chart"></div>
            <div class="charts2" ref="chart2"></div>
        </div>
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
            // 右侧饼状图
            // 初始化echarts

            this.chart = echarts.init(this.$refs.chart);

            const title = {
                text: "待处理事件分级",
                left: "center",
                textStyle: {
                    color: 'white',
                },
            };
            const legend = {
                //data，就是取得每个series里面的name属性。
                icon: "circle", //图例形状
                padding: 30,
                bottom: "center",
                top: 5,
                width: 1000,

                textStyle: {
                    fontSize: 14,
                    color: "white",
                },
            };
            const tooltip = {
                trigger: "item",
            };
            const color = ["#73c0de", "#ee6666", "#91cc75"];//饼状图颜色

            this.chart.setOption({
                color,
                tooltip,
                legend,
                title,

                series: [
                    {
                        itemStyle: {
                            normal: {
                                shadowColor: "#0D98BA",
                                shadowOffsetX: 0,
                                shadowOffsetY: 0,
                                shadowBlur: 10,
                            },
                            borderRadius: 5,
                            borderColor: "#fff",
                            borderWidth: 1,
                        },
                        name: "未处理分类",
                        type: "pie",
                        radius: ["40%", "70%"],
                        avoidLabelOverlap: false,
                        label: {
                            show: true,
                            position: "inner",
                            formatter: "{c}",
                        },
                        emphasis: {
                            label: {
                                show: true,
                                fontSize: 40,
                                fontWeight: "bold",
                            },
                        },
                        labelLine: {
                            show: false,
                        },
                        data: [
                            { value: 123, name: "中等" },
                            { value: 324, name: "紧急" },
                            { value: 288, name: "不紧急" },
                        ],
                    },
                ],
            });
        },
        initChart2() {
            // 左侧饼状图

            // 初始化echarts

            this.chart = echarts.init(this.$refs.chart2);
            const title = {
                text: "事件统计",
                left: "center",
                textStyle: {
                    color: 'white',
                },
            };
            const legend = {
                //data，就是取得每个series里面的name属性。
                icon: "circle", //图例形状
                padding: 25,
                bottom: "center",
                top: 5,
                width: 1000,
                borderWidth: 0,
                textStyle: {
                    fontSize: 12,
                    color: "white",
                },
            };
            const tooltip = {
                trigger: "item",
            };
            const color = ["#3fb1e3", "#fac858", "#6be6c1"];

            this.chart.setOption({
                color,
                tooltip,
                legend,
                title,
                series: [
                    {
                        name: "事件处理",
                        type: "pie",
                        radius: ["40%", "70%"],
                        avoidLabelOverlap: false,
                        itemStyle: {
                            normal: {
                                shadowColor: "#0D98BA",
                                shadowOffsetX: 0,
                                shadowOffsetY: 0,
                                shadowBlur: 10,
                            },
                            borderRadius: 5,
                            borderColor: "#fff",
                            borderWidth: 1,
                        },
                        label: {
                            show: true,
                            position: "inner",
                            formatter: "{c}",
                        },
                        emphasis: {
                            label: {
                                show: true,
                                fontSize: 40,
                                fontWeight: "bold",
                            },
                        },
                        labelLine: {
                            show: false,
                        },
                        data: [
                            { value: 1048, name: "在解决" },
                            { value: 735, name: "未处理" },
                            { value: 580, name: "已处理" },
                        ],
                    },
                ],
            });
        },
    },
    mounted() {
        this.$nextTick(() => {
            this.initChart();
        });
        this.$nextTick(() => {
            this.initChart2();
        });
    },
};
</script>

<style scoped lang="less">
.risk_left {
    position: absolute;
    width: 27vw;
    height: 30vh;
    left: 0.5vw;
    background-image: url(../img/bg_report.png);
    background-size: 27vw 30vh;
    background-repeat: no-rep eat;
    // top: 3vh;
}

.cam-container {
    position: absolute;
    left: 1vw;
    top: 4vh;
    height: 29vh;
    width: 24vw;
    background-color: rgb(255, 214, 160);
    background: rgba(0, 0, 0, 0);
    background-size: 24vw 29vh;
    position: relative;
}

.charts {
    height: 29vh;
    width: 12vw;
    background-color: rgb(100, 166, 241);
    background: rgba(0, 0, 0, 0);
    position: absolute;
    left: 50%;
    top: 1vh;
}

.charts2 {
    height: 29vh;
    width: 12vw;
    background-color: rgb(215, 214, 160);
    background: rgba(0, 0, 0, 0);
    top: 1vh;
}
</style>