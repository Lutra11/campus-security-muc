<template>
    <div class="title">
        <img src="./img/分割线_服务器安全.png"
            style="position: absolute;left: 0.4vw;top: 2.2vh;z-index: 15;width: 19vw;height: auto;">
        <span class="title_style">服务器安全</span>
    </div>
    <div class="button">
        <button class="but1" @click="switch_component(0)" :class="{ active: isActived_component[0] }">服务器 1</button>
        <button @click="switch_component(1)" :class="{ active: isActived_component[1] }">服务器 2</button>
        <button @click="switch_component(2)" :class="{ active: isActived_component[2] }">服务器 3</button>
    </div>
    <div class="echarts_circle">
        <load_echarts ref="load_echarts_ref"></load_echarts>
        <cpu_echarts ref="cpu_echarts_ref"></cpu_echarts>
        <memory_echarts ref="memory_echarts_ref"></memory_echarts>
        <stockpile_echarts ref="stockpile_echarts_ref"></stockpile_echarts>
    </div>
    <div class="card">
        <div class="top_img">
            <span class="data">2</span>
            <span class="safe">18</span>
        </div>
        <div class="bottom_img">
            <span class="time">2023.10.7</span>
            <span class="web">4</span>
        </div>
    </div>
    <div class="echarts_line">
        <img src="./img/分割线_服务器安全.png"
            style="position: absolute;left: 0.4vw;top:-6vh;z-index: 15;width: 19vw;height: auto;">
        <span class="title_style">负载详情</span>
        <echarts_line_load></echarts_line_load>
    </div>
</template>

<script setup>
import load_echarts from './load_echarts.vue'
import cpu_echarts from './cpu_echarts.vue'
import memory_echarts from './memory_echarts.vue'
import stockpile_echarts from './stockpile_echarts.vue'
import echarts_line_load from './echarts_line_load.vue'
import { reactive, ref } from 'vue'

var load_echarts_ref = ref(null)
var cpu_echarts_ref = ref(null)
var memory_echarts_ref = ref(null)
var stockpile_echarts_ref = ref(null)

const dom_arr = [load_echarts_ref, cpu_echarts_ref, memory_echarts_ref, stockpile_echarts_ref]

var isActived_component = reactive([true, false, false])
function switch_component(index) {
    //刷新子组件的值
    for (let i = 0; i < dom_arr.length; i++) {
        let temp_value = Math.floor(Math.random() * 50 + 10)
        dom_arr[i].value.click_switch_echarts(temp_value)
    }

    //高亮按钮
    for (let i = 0; i < isActived_component.length; i++) {
        if (i == index) {
            isActived_component[i] = true
        } else if (i != index) {
            isActived_component[i] = false
        }
    }
}

</script>

<style scoped lang="less">
.title {
    .title_style {
        position: absolute;
        left: 2.3vw;
        top: 2.65vh;
        z-index: 16;
        font-family: 'albb';
        font-size: 1vw;
        color: white;
        font-weight: 600;
        letter-spacing: 1px;
    }
}

.button {
    position: absolute;
    right: 0.2vw;
    top: 6.2vh;
    width: 19vw;
    height: 3.5vh;
    z-index: 16;
    .but1 {
        margin-left: 5.5vw;
    }

    button {
        width: 4.2vw;
        height: 2.5vh;
        background: rgba(23, 119, 197, 0.6);
        border-radius: 3px;
        cursor: pointer;
        color: rgba(255, 255, 255, 0.5);
        font-family: 'ziku';
        font-size: 0.9em;
        letter-spacing: 1px;
        line-height: 2.5vh;
        text-align: center;
        margin-left: 5px;

        &:hover {
            background: rgba(23, 119, 197, 0.8);
        }

        &.active {
            color: rgba(255, 255, 255, 1);
        }

    }



}

.echarts_circle {
    position: absolute;
    top: 10vh;
    width: 20vw;
    height: 38vh;
    z-index: 15;
}

.card {
    position: absolute;
    left: 0.5vw;
    bottom: 28.5vh;
    width: 19vw;
    height: 20vh;
    z-index: 15;

    span {
        position: absolute;
        font-size: 1.3vw;
        font-family: 'shuzi';
        color: #fff;
    }

    .top_img,
    .bottom_img {
        position: absolute;
        width: 19vw;
        height: 9vh;

    }

    .top_img {
        background-image: url(./img/卡片-数据库及安全风险.png);
        background-size: 19vw auto;
        background-repeat: no-repeat;

        .data {
            top: 3vh;
            left: 3vw;
        }

        .safe {
            top: 3vh;
            left: 12.5vw;
        }
    }

    .bottom_img {
        top: 7vh;
        background-image: url(./img/卡片-备份及网站.png);
        background-size: 19vw auto;
        background-repeat: no-repeat;

        .time {
            top: 3vh;
            left: 3vw;
        }

        .web {
            top: 3vh;
            left: 12.5vw;
        }
    }
}

.echarts_line {
    position: absolute;
    left: 0.5vw;
    bottom: 7vh;
    width: 19vw;
    height: 20vh;
    z-index: 15;

    .title_style {
        position: absolute;
        left: 2.3vw;
        top: -5.5vh;
        z-index: 16;
        font-family: 'albb';
        font-size: 1vw;
        color: white;
        font-weight: 600;
        letter-spacing: 1px;
    }
}
</style>