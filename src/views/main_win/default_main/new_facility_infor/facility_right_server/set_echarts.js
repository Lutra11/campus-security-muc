import * as echarts from "echarts";

export function init_echarts(chart, usage) {
    let usage_value = usage
    let charts = null;
    const option = {
        tooltip: {
            trigger: 'item'
        },
        // legend: {
        //     top: '5%',
        //     left: 'center'
        // },
        grid: {
            bottom: '0%',
            containLabel: true,
        },
        series: [
            {
                type: 'pie',
                radius: ['70%', '55%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 10,
                    borderColor: '#fff',
                    borderWidth: 2
                },
                label: {
                    show: false,
                    position: 'center',

                    normal: {
                        show: true,
                        position: 'center',
                        formatter: function () {
                            return option.series[0].data[0].value + "%"
                        },
                        textStyle: {
                            fontSize: 20,
                            color: "#fff"
                        }
                    },
                },

                // emphasis: {
                //     label: {
                //         show: true,
                //         fontSize: 20,
                //         fontWeight: 'bold'
                //     }
                // },
                labelLine: {
                    show: false
                },
                data: [
                    { value: usage, name: '负载率', itemStyle: { color: "#007bff" } },
                    { value: 100 - usage, name: '未负载率', itemStyle: { color: " #00FBFF" } },
                ]
            }
        ]
    }

    charts = echarts.init(chart);
    charts.setOption(option);

    let interval
    interval = setInterval(() => {
        if (usage_value < 20 || usage_value > 90) {
            usage_value = 50
        }
        usage_value = usage_value + Math.floor(Math.random() * 3) - 6
        option.series[0].data[0].value = usage_value
        option.series[0].data[1].value = 100 - usage_value
        charts.setOption(option);

    }, 5000);




    return interval
}