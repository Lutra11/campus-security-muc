<template>
    <div style="position: relative;">
        <div class="top_box">
            <span class="title_style">热度跟踪</span>
            <img src="./img/事件跟踪_标题分割线.png" style="position: absolute;left: 0;top: 1vh;width: 19vw;height: auto; ">
            <div class="bar_box">
                <div class="column one" @click="click_selected('新浪微博')" :class="{ selected: is_selecteds[0].value }">
                    新浪微博
                </div>
                <div class="column two" @click="click_selected('短视频')" :class="{ selected: is_selecteds[1].value }">
                    短视频
                </div>
                <div class="column three" @click="click_selected('bilibili')" :class="{ selected: is_selecteds[2].value }">
                    bilibili
                </div>
                <div class="column four" @click="click_selected('百度贴吧')" :class="{ selected: is_selecteds[3].value }">
                    百度贴吧
                </div>
                <div class="column five" @click="click_selected('今日校园')" :class="{ selected: is_selecteds[4].value }">
                    今日校园
                </div>
                <span class="car_top"></span>
            </div>
            <div class="care_box_bar"></div>

            <div class="care_box">
                <div v-for="(item, index) in datas.list" :key="index">
                    <span class="care">
                        <div class="care_column">{{ item.name }}</div>
                        <div class="care_column">{{ item.comments }}</div>
                        <div class="care_column">{{ item.hot }}</div>
                        <div class="care_column">{{ item.note }}</div>
                    </span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref, computed, reactive } from 'vue'


var shuzu = ['新浪微博', '短视频', 'bilibili', '百度贴吧', '今日校园']
var is_selecteds = []

const datas = reactive({

    list: [
        {
            name: "不爱上早八",
            comments: "他用实际行动诠释了“教书育人”的深刻内涵。他就是数学与金融学院的教师黄述亮",
            hot: '8230',
            note: '推文',
        },
        {
            name: "timi",
            comments: "滁州市政府承办的第九届中国农民歌会在滁州市奥体中心唱响",
            hot: '7722',
            note: '推文',
        },
        {
            name: "每日更新",
            comments: "1931年9月18日，九一八事变爆发。92年后的今天，警钟依然长鸣。今天发条微博，",
            hot: '6622',
            note: '推文',
        },
        {
            name: "爱心社",
            comments: "主题是“网络安全为人民，网络安全靠人民” 快来和小然一起学习网络安全知识吧",
            hot: '5622',
            note: '推文',
        },
    ]
})

for (let i = 0; i < shuzu.length; i++) {
    is_selecteds.push(ref(false))
}
is_selecteds[0].value = true

function click_selected(e) {
    for (let i = 0; i < shuzu.length; i++) {
        if (shuzu[i] == e) {
            is_selecteds[i].value = true
        } else {
            is_selecteds[i].value = false
        }
    }
}

</script>

<style scoped lang="less">
.top_box {
    position: absolute;
    top: 28vh;
    left: 0.5vw;
    width: 19vw;
    height: 32vh;
    background: rgba(255, 255, 255, 0);
    z-index: 16;
}

.title_style {
    position: absolute;
    left: 1.8vw;
    top: 1.4vh;
    z-index: 18;
    font-family: 'albb';
    font-size: 1.1em;
    color: rgb(255, 255, 255);
    font-weight: 600;
    letter-spacing: 1px;
}

.bar_box {
    position: absolute;
    left: 0;
    top: 5.5vh;
    width: 19vw;
    height: 4vh;
    background: rgba(255, 192, 203, 0);
    display: flex;
    line-height: 4vh;
    text-align: center;
    color: white;
    font-size: 0.9em;
    font-weight: 500;
    font-family: 'ziku';
    letter-spacing: 0.8px;
    cursor: pointer;

    .column {
        flex: 5;
        transition: 0.3s;

        &:hover {
            color: rgb(65, 233, 255);
            scale: 1.05;
        }

        &.selected {
            color: rgb(65, 233, 255);
            scale: 1.05;
        }
    }

}

.car_top {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 19vw;
    height: 0.3vh;
    background-color: rgb(17, 197, 243);
}

.care_top {
    position: absolute;
    top: 0;
    left: 0;
    width: 19vw;
    height: 5vh;
    background: pink;
}

.care_box_bar {
    position: absolute;
    top: 9.6vh;
    left: 0;
    width: 19vw;
    height: 3vh;
    background: rgb(255, 255, 255);
    z-index: 20;
}

.care_box {
    position: absolute;
    top: 12.5vh;
    left: 0;
    width: 19vw;
    height: 20vh;
    background: rgba(255, 255, 255, 0);
    overflow: auto;
    overflow-x: scroll;
    overflow-y: scroll;
}

.seamless_warp {
    width: 19vw;
    height: 20vh;
    overflow: hidden;
}

.care {
    // position: absolute;
    width: 19vw;
    height: auto;
    background: rgba(245, 222, 179, 0);
    display: flex;
    color: white;
    font-size: 0.9em;
    font-family: 'ziku';
    margin-bottom: 5px;

    .care_column {
        flex: 4;

        &:nth-child(1) {
            flex: 2;
        }

        &:nth-child(2) {
            flex: 8;
            margin: 0 3px 0 3px;
        }

        &:nth-child(3) {
            flex: 2;
            text-align: center;
            color: red;
        }

        &:nth-child(4) {
            flex: 2;
            text-align: center;
        }
    }
}

/*定义滚动条的高宽*/
::-webkit-scrollbar {
    width: 6px;
    height: 1px;
}

/*CSS的坐标系，左上角为(0,0),往右往下为增加，往上往左为减少*/
/*显示滚动条上方的渐增按钮*/
::-webkit-scrollbar-button:start:decrement,
/*显示滚动条上方的渐减按钮*/
::-webkit-scrollbar-button:end:increment {
    display: none;
}

/*隐藏滚动条上方的渐增按钮*/
::-webkit-scrollbar-button:vertical:start:increment,
::-webkit-scrollbar-button:vertical:end:decrement {
    display: none;
}

/* 垂直滚动条的第三层轨道的上段 */
::-webkit-scrollbar-track-piece:vertical:start {
    background: rgba(145, 145, 145, 0.555);
    background-repeat: no-repeat, repeat-y;
}

/* 垂直滚动条的第三层轨道的下段 */
::-webkit-scrollbar-track-piece:vertical:end {
    background: rgba(145, 145, 145, 0.555);
    background-repeat: no-repeat, repeat-y;
    background-position: bottom left, 0 0;
}

/* 垂直滚动条的滑动块 */
::-webkit-scrollbar-thumb:vertical {
    min-height: 40px;
    height: auto;
    max-height: 60px;
    overflow: hidden;
    border-radius: 3px;
    background-size: top 100%;
    background-color: rgba(240, 248, 255, 0.76);
}
</style>