<template>
    <div id="spatial_analysis">

        <div id="mid">
            <spatial_2D_map @monitor_info="monitor_info"></spatial_2D_map>
        </div>
        <div id="person_left" v-show="show" ref="left">
            <transition>
                <spatial_left></spatial_left>
            </transition>
        </div>
        <div id="spatial_right">
            <spatial_right ref="right"></spatial_right>
        </div>
    </div>
</template>

<script setup>
import spatial_left from './spatial_left.vue';
import spatial_right from './spatial_right.vue';
import spatial_2D_map from './spatial_mid/spatial_2D_map.vue'
import new_accident_handling from './new_accident_handling/new_accident_handling'
import new_accident_simulation from './new_accident_simulation/new_accident_simulation.vue'
import { ref } from 'vue'
const right = ref(null)
var show = ref(true)
var left = ref(null)
function monitor_info(site) {
    right.value.monitor_info(site)
}


</script>

<style scoped lang="less">
.v-enter,
.v-leave-to {
    transform: translateX(100%);
}

#spatial_analysis {
    position: relative;
    width: 100vw;
    height: 90vh;
}

#person_left {
    position: absolute;
    top: 0;
    left: 0;
    width: 25vw;
    height: 90vh;
    // background-image: url(./img/bg.png);
    background-size: 25vw 30vh;
}

#mid {
    position: absolute;
    top: 0;
    left: 0vw;
    width: 100vw;
    height: 90vh;
}

#spatial_right {
    position: absolute;
    top: 0;
    right: 0;
    width: 25vw;
    height: 90vh;
    // background-image: url(./img/bg.png);
    background-size: 25vw 90vh;
}
</style>