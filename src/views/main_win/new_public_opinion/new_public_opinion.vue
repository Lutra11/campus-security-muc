<template>
    <div style="position: relative;">
        <!--地图-->
        <map_opinion></map_opinion>
        <!-- 测试 -->
        <!-- <button style="position: absolute;left: 50%;top: 50vh;" @click="cehsi_window_open">测试</button> -->

        <!-- 左box -->
        <Transition name="left_infor">
            <div v-if="is_left_box_open" class="left_box">
                <Data_sources></Data_sources>
                <!-- <Event_tracing></Event_tracing> -->
                <Ce_Event_tracing></Ce_Event_tracing>
                <bad_cloud></bad_cloud>
                <img src="./img/左侧.png" style="position: absolute;top:0.8vh;left:0;width: 20vw;height: 90.5vh;z-index: 11;">
            </div>
        </Transition>

        <!-- 右box -->
        <Transition name="right_infor">
            <div v-if="is_right_box_open" class="right_box">
                <Data_trends></Data_trends>
                <Word_cloud ref="Word_cloud_dom"></Word_cloud>
                <Echarts_Hot_words @Echarts_hot_words_event="Echarts_hot_words_event"></Echarts_Hot_words>
                <img src="./img/左侧.png" style="position: absolute;top:0.8vh;left:0;width: 20vw;height: 90.5vh;z-index: 11;">
            </div>
        </Transition>

        <!-- 图例 -->
        <legend_public_opinion></legend_public_opinion>
    </div>
</template>

<script setup>
import { ref, onMounted,onActivated } from 'vue'

import map_opinion from "./map_opinion/map_opinion.vue"
import Data_sources from "./left_box/Data_sources.vue"
import Data_trends from './right_box/Data_trends.vue'
// import Event_tracing from './left_box/Event_tracing.vue'
import Ce_Event_tracing from './left_box/Ce_Event_tracing.vue'

import Word_cloud from './right_box/Word_cloud.vue'
import Echarts_Hot_words from './right_box/Echarts_Hot_words.vue'
import bad_cloud from './left_box/bad_cloud.vue'
import legend_public_opinion from './legend_public_opinion.vue'

var is_left_box_open = ref(false)
var is_right_box_open = ref(false)
var Word_cloud_dom = ref(null)

onMounted(() => {
    cehsi_window_open()
})

function cehsi_window_open() {
    is_left_box_open.value = !is_left_box_open.value
    is_right_box_open.value = !is_right_box_open.value
}

function Echarts_hot_words_event(Echarts_hot_words_index) {
    Word_cloud_dom.value.ceshi(Echarts_hot_words_index)
}
</script>

<style scoped lang="less">
.left_box {
    position: fixed;
    width: 20vw;
    height: 92.5vh;
    left: 0.3vw;
    bottom: 0vh;
    background: rgba(96, 223, 96, 0);
    z-index: 10;
}

.right_box {
    position: fixed;
    width: 20vw;
    height: 92.5vh;
    right: 0.3vw;
    bottom: 0;
    background: rgba(96, 223, 96, 0);
    z-index: 10;
}

.left_infor {
    &-enter-active {
        transition: all 0.5s ease-out;
        transform: translateX(-100%);
    }

    &-enter-to {
        transform: translateX(0%);
    }

    &-leave-active {
        transition: all 0.5s ease-out;
    }

    &-leave-to {
        transform: translateX(-100%);
    }
}

.right_infor {
    &-enter-active {
        transition: all 0.5s ease-out;
        transform: translateX(100%);
    }

    &-enter-to {
        transform: translateX(0%);
    }

    &-leave-active {
        transition: all 0.5s ease-out;
    }

    &-leave-to {
        transform: translateX(100%);
    }
}
</style>