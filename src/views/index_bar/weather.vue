<template>
    <div style="position: relative;z-index: 30;top: 0vh;right: 0vw;width: 400px;height: 80px;background: rgba(255, 255, 255, 0);">
        <div class="weather_position">
            <div id="he-plugin-simple"></div>
        </div>
        <span class="weather_text">琅琊区</span>
    </div>
</template>

<script>
export default {
    name: "weather",
    data() {
        return {
            nowDate: null,
            // nowtimer: "",
        }
    },
    methods: {
        // gettime() {
        //     this.nowDate = new Date().toLocaleString();
        // },
    },
    created() {
        // this.nowtimer = setInterval(this.gettime, 1000);
        //和风天气插件调用
        (function (d) {
            var c = d.createElement('link')
            c.rel = 'stylesheet'
            c.href = 'https://widget.qweather.net/simple/static/css/he-simple.css?v=1.4.0'
            var s = d.createElement('script')
            s.src = 'https://widget.qweather.net/simple/static/js/he-simple.js?v=1.4.0'
            var sn = d.getElementsByTagName('script')[0]
            sn.parentNode.insertBefore(c, sn)
            sn.parentNode.insertBefore(s, sn)
        })(document)
        window.WIDGET = {
            "CONFIG": {
                "modules": "02",
                "background": "5",
                //字体颜色
                "tmpColor": "#FFFFFF",
                //字体大小
                "tmpSize": "22",
                "aqiColor": "#FFFFFF",
                "aqiSize": "30",
                //图像大小
                "weatherIconSize": "30",
                "alertIconSize": "18",
                "padding": "10px 10px 10px 10px",
                "shadow": "0",
                "language": "auto",
                "fixed": "true",
                "vertical": "center",
                "horizontal": "center",
                "key": "3dfd2e8c60224f61a4cc08683c4fbcc1",
                "city": "CN101221108"
            }
        };

    }
}

</script>

<style scoped>
.updatetime{
    position: absolute;
    right: 17px;
    font-weight: 200;
    font-size: 16px;
    color: white;
    font-family: 'albb',sans-serif;
}
.weather_position{
    position: absolute;
    right: 9.7vw;
    top: 0.5vh;
}
.weather_text{
    position: absolute;
    top: 2vh;
    right: 1vw;
    font-weight: 400;
    font-size: 15px;
    color: rgb(255, 255, 255);
    
}
</style>
