<template>
    <div>
        <!-- 左box -->
        <Transition name="left_infor">
            <div v-show="is_left_box_open" class="left_box">
                <img src="./img/左侧.png" style="position: absolute;top:0.8vh;left:0;width: 20vw;height: 90.5vh;z-index: 11;">
                <facility_infor_left_monitor></facility_infor_left_monitor>
            </div>
        </Transition>

        <!-- 右box -->
        <Transition name="right_infor">
            <div v-show="is_right_box_open" class="right_box">
                <img src="./img/左侧.png" style="position: absolute;top:0.8vh;left:0;width: 20vw;height: 90.5vh;z-index: 11;">
                <Monitor_alert_display></Monitor_alert_display>
            </div>
        </Transition>
        <map_monitor_distribution ref="map_monitor" />

        <!-- 最新监控大屏，弹窗 -->
        <new_monitor></new_monitor>

        <!-- <div class="function_buttons">
            <button @click="switch_function('监控大屏')">监控大屏</button>
            <button @click="switch_function('异常监控')">异常监控</button>
            <button @click="switch_function('监控盲区')">监控盲区</button>
        </div> -->
        <!-- <div class="monitor_screen" :class="{ screen_active: screen_active }">
            <monitor_screen />
        </div> -->
    </div>
</template>

<script setup>
// import map_monitor_blind_area from "./map_monitor_blind_area/map_monitor_blind_area.vue";
import map_monitor_distribution from "./map_monitor_distribution/map_monitor_distribution.vue";
import monitor_screen from "./monitor_screen/monitor_screen.vue";
import risk_event_alert from "./risk_event_alert/risk_event_alert.vue";

//监控弹窗
import new_monitor from './monitor_screen/monitor_0925/new_monitor.vue'
//右侧危险识别轮播
import Monitor_alert_display from './new_right/Monitor_alert_display.vue'
//左上 监控信息
import facility_infor_left_monitor from './new_left/facility_infor_left_monitor.vue'

import { ref, onMounted } from 'vue'

var is_left_box_open = ref(false)
var is_right_box_open = ref(false)

//获得地图的dom元素
var map_monitor = ref(null)

onMounted(() => {
    is_left_box_open.value = true
    is_right_box_open.value = true
})

//检测
// var screen_active = ref(false)
// function switch_function(mode) {
//     if (mode == '监控大屏') {
//         screen_active.value = !screen_active.value

//     } else if (mode == '异常监控') {

//     } else if (mode == '监控盲区') {
//         map_monitor.value.monitor_blind()
//     }
// }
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

.function_buttons {
    position: absolute;
    top: 30vh;
    display: flex;
    flex-direction: column;

}

.monitor_screen {
    position: fixed;
    right: -20vw;
    top: 13.5vh;
    width: 40vw;
    height: 80vh;
}

.screen_active {
    transition: all 1s ease-out;
    transform: translateX(-150%);
}
</style>