<script setup>
// import map_monitor_blind_area from "./map_monitor_blind_area/map_monitor_blind_area.vue";
import map_monitor_distribution from "./map_monitor_distribution/map_monitor_distribution.vue";
//监控弹窗
import new_monitor from './monitor_screen/monitor_0925/new_monitor.vue'
//右侧危险识别轮播
import Monitor_alert_display from './new_right/Monitor_alert_display.vue'
//左上 监控信息
import facility_infor_left_monitor from './new_left/facility_infor_left_monitor.vue'
//监控设备维修滚动
import Rotation_table_datav from './new_left/Rotation_table_datav.vue'
//左中监控定位
import Monitor_map_position from './new_left/Monitor_map_position.vue'
// 地图空间
import Monitor_Map_control from './new_left/Monitor_Map_control.vue'

import { ref, onMounted } from 'vue'

var is_left_box_open = ref(false)
var is_right_box_open = ref(false)

//获得地图的dom元素
var map_monitor = ref(null)
var monitor_sreen = ref(null)
function map_control_panel(type) {
    if (type == '监控大屏') {
        monitor_sreen.value.close_window_event()
        return
    }
    map_monitor.value.map_monitor(type)
}

onMounted(() => {
    is_left_box_open.value = true
    is_right_box_open.value = true
})

</script>

<template>
    <div>
        <!-- 左box -->
        <Transition name="left_infor">
            <div v-show="is_left_box_open" class="left_box">
                <img src="./img/左侧.png" style="position: absolute;top:0.8vh;left:0;width: 20vw;height: 90.5vh;z-index: 11;">
                <facility_infor_left_monitor></facility_infor_left_monitor>
                <Rotation_table_datav></Rotation_table_datav>
                <Monitor_map_position></Monitor_map_position>
                <Monitor_Map_control @map_control_panel="map_control_panel"></Monitor_Map_control>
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
        <new_monitor ref="monitor_sreen"></new_monitor>
    </div>
</template>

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