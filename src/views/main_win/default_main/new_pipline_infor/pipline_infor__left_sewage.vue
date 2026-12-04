<template>
    <div class="top_box">
        <div>
            <img src="./img/设备_标题分割线.png"
                style="position: absolute;left: 0.4vw;top: 2vh;z-index: 15;width: 19vw;height: auto;">
            <span class="title_style">排水管道</span>
            <div class="highlight_event_btn" @click="highlight_event">{{ highlight_event_btn_text }}</div>
        </div>

        <div class="box">
            <div class="top_img">
                <span class="stress">0.3</span>
                <span class="han">兆帕</span>
                <span class="status">正常</span>
            </div>
            <div class="bottom_img">
                <span class="time">2023.9.25</span>
                <span class="history">96</span>
            </div>
        </div>

    </div>
</template>

<script setup>
import { ref } from 'vue'
import { CountTo } from 'vue3-count-to';
var highlight_event_btn_text = ref("高亮模型")

const emit = defineEmits(["highlight_sewage"])
function highlight_event() {
    if (highlight_event_btn_text.value == '高亮模型') {
        highlight_event_btn_text.value = '取消高亮'
        emit("highlight_sewage", true)
    } else {
        highlight_event_btn_text.value = '高亮模型'
        emit("highlight_sewage", false)
    }
}



</script>

<style scoped lang="less">
.top_box {
    position: absolute;
    width: 20vw;
    height: 18vh;
    top: 39vh;
}

.title_style {
    position: absolute;
    left: 2vw;
    top: 2.45vh;
    z-index: 16;
    font-family: 'albb';
    font-size: 1vw;
    color: white;
    font-weight: 600;
    letter-spacing: 1px;
    //text-shadow: 0 0 5px white,0 0 50px white;
}

.highlight_event_btn {
    position: absolute;
    right: 0.8vw;
    top: 2.3vh;
    width: 4.2vw;
    height: 2.5vh;
    background: rgba(23, 119, 197, 0.6);
    border-radius: 3px;
    cursor: pointer;
    z-index: 20;

    color: white;
    font-family: 'ziku';
    font-size: 0.9em;
    letter-spacing: 1px;
    line-height: 2.5vh;
    text-align: center;

    &:hover {
        background: rgba(23, 119, 197, 0.8);
    }
}

span {
    position: absolute;
    color: aliceblue;
    font-size: 1.3vw;
    font-family: 'shuzi';

}

.top_img {
    position: absolute;
    top: 6.5vh;
    left: 0.5vw;
    width: 19vw;
    height: 29vh;
    background-image: url(./img/卡片_给水管.png);
    background-size: 19vw auto;
    background-repeat: no-repeat;
    z-index: 15;

    .stress {
        left: 3vw;
        top: 3vh;
    }

    .han {
        left: 4.9vw;
        top: 3.7vh;
        font-size: 0.6vw;
    }

    .status {
        left: 12.5vw;
        top: 3vh;
        font-size: 1vw;
    }
}

.bottom_img {
    position: absolute;
    top: 13vh;
    left: 0.5vw;
    width: 19vw;
    height: 29vh;
    background-image: url(./img/卡片_时间_次数.png);
    background-size: 19vw auto;
    background-repeat: no-repeat;
    z-index: 15;

    .time {
        left: 3vw;
        top: 3vh;
    }

    .history {
        left: 12.5vw;
        top: 3vh;
    }
}</style>