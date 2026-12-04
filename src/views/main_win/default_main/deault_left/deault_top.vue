<template>
    <div id="top">
        <div class="title">人员考勤</div>

        <div class="box">
            <div class="top-1">
                <count-to :startVal="0" :endVal="11506" :decimals="0" :duration="4000"></count-to>人
                <p>在校学生人数</p>
            </div>
            <div class="top-2">
                <count-to :startVal="0" :endVal="569" :decimals="0" :duration="4000"></count-to>人
                <p>离校学生人数</p>
            </div>
            <div class="top-3">
                <count-to :startVal="0" :endVal="23" :decimals="0" :duration="4000"></count-to>人
                <p>学生在校异常</p>
            </div>
            <div class="bottom-1">
                <count-to :startVal="0" :endVal="1513" :decimals="0" :duration="4000"></count-to>人
                <p>在校职工人数</p>
            </div>
            <div class="bottom-2">
                <count-to :startVal="0" :endVal="132" :decimals="0" :duration="4000"></count-to>人
                <p>离校职工人数</p>
            </div>
            <div class="bottom-3">
                <count-to :startVal="0" :endVal="3" :decimals="0" :duration="4000"></count-to>人
                <p>职工在校异常</p>
            </div>
        </div>

    </div>
</template>

<script setup>

import { CountTo } from 'vue3-count-to';

</script>



<style scoped lang="less">
#top {
    position: absolute;
    left: 1vw;
    height: 29vh;
    width: 24vw;
    background-image: url(../img/pleftbox2mid.png);
    background-size: 24vw 29vh;
}

.title {
    position: absolute;
    left: 9vw;
    width: 24vw;
    width: 24vw;
    height: 3vh;
    font-size: 2vh;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 3.5vh;
    color: rgb(255, 255, 255);
    margin-left: 1vw;
}

.box {
    position: absolute;
    top: 3vh;
    width: 24vw;
    height: 85%;
    margin-left: 0.3vw;
    margin-top: 0.3vh;
    text-align: center;
}

.top-2,
.top-3,
.top-1,
.bottom-1,
.bottom-2,
.bottom-3 {

    color: #ffffff;
    width: 7.7vw;
    height: 50%;
    float: left;
    font-size: 200%;
    line-height: 250%;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    font-weight: bold;
    background-image: url(../img/border_bg01.png);


}

p {
    font-size: 50%;
    line-height: 50%;
}
</style>







<!-- <template>
    <div id="top">
        <div class="title">日期时间和天气</div>
        <div class="weather">
            <div class="box"></div>
            <div class="times">{{ time }}</div>
            <div class="img"></div>
            <div class="text1">天气晴 5°-13°</div>
            <div class="text2">安徽省滁州市南谯区强体路</div>
        </div>
        <div class="warning">
            <div class="head">气象预警</div>
            <div class="content">
                <div class="text3">预计明天将有大暴雨</div>
                <div class="text4">预计后天将有大雾</div>
                <div class="text5">预计大后天气温将骤降</div>

            </div>
        </div>


    </div>
</template>
<script>

export default {
    data() {
        return {
            time: "2023年01月31日12:00",
            timer: null
        };
    },
    mounted() {
        this.currentTime();
    },
    beforeUnmount() {
        clearInterval(this.timer);
    },
    methods: {
        //   时间
        currentTime() {
            this.getTime();
            this.timer = setInterval(this.getTime, 1000);
        },
        getTime() {
            let yy = new Date().getFullYear();
            let mm = new Date().getMonth() + 1;
            let dd = new Date().getDate();
            let hh = new Date().getHours();
            let mf =
                new Date().getMinutes() < 10
                    ? "0" + new Date().getMinutes()
                    : new Date().getMinutes();
            let ss =
                new Date().getSeconds() < 10
                    ? "0" + new Date().getSeconds()
                    : new Date().getSeconds();
            this.time =
                yy + "年 " + mm + "月" + dd + "日 " + hh + ":" + mf + ":" + ss;
        }
    }
};

</script>
<style scoped lang="less">
#top {
    margin-top: 0.5vh;
    position: absolute;
    left: 1vw;
    height: 29vh;
    width: 24vw;
    background-color: rgb(255, 255, 255);
    background: rgba(0, 0, 0, 0);
    background-image: url(../img/pleftbox2mid.png);
    background-size: 24vw 29vh;

}

.title {
    width: 29vw;
    height: 4vh;
    font-size: 2vh;
    line-height: 210%;
    color: rgb(255, 255, 255);
    margin-left: 8%;
}

.weather {
    position: absolute;
    color: #fff;
    position: absolute;
    width: 13vw;
    height: 25vh;
   
}
.box{ width: 13vw;
    height: 21vh;
position: absolute;
bottom: 0vh;
right: 0.1vw;
border-right: 0.3vh dotted rgb(51, 136, 139);
}
.times {
    position: absolute;
    width: 24vw;
    height: 4vh;
    left: 5vw;
    font-size: 1.5em;
    color: rgb(255, 255, 255);
}

.img {
    position: absolute;
    top: 5vh;
    left: 4vw;
    width: 6vw;
    height: 10vh;
    background-image: url(../img/太阳.png);
    background-size: 4vw 7vh;
    background-repeat: no-repeat;


}

.text1 {
    position: absolute;
    top: 14vh;
    left: 3vw;
    font-size: 2vh;
}

.text2 {
    position: absolute;
    top: 19vh;
    left: 0.5vw;
    font-size: 2vh;
}

.warning {
    position: absolute;
    left: 13vw;
    height: 25vh;
    width: 11vw;
    color: #fff;
}

.head {
    position: absolute;
    width: 11vw;
    left: 1vw;
    top: 5vh;
    height: 4vh;
    font-size: 2vh;

}

.content {
    position: absolute;
    top: 9vh;
    left: 1vw;
    width: 11vw;
    height: 21vh;
    font-size: 1.2vw;
}

.text3,
.text4,
.text5 {
    position: absolute;
    font-size: 0.9vw;
    left: -0.5vw;
    font-family: KaTi;
    font-style: italic;
}

.text4 {
    top: 6vh;
}

.text5 {
    top: 12vh;
}</style> -->
