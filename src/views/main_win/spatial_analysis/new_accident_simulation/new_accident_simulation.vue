<script setup>
import map_accident_simulation from './map_accident_simulation/map_accident_simulation.vue'
import { ref } from 'vue'

var map = ref(null)
function map_fuc(params) {
    switch (params) {
        case '淹没分析': flood(); break;
        case '剖面分析': viewshed(); break;
        case '雨天': rain(); break;
        case '开挖分析': snow(); break;
    }
}

function flood() {
    map.value.flood()
}

function viewshed() {
    map.value.viewshed()
}

function rain() {
    map.value.rain()
}

function snow() {
    map.value.snow()
}
</script>

<template>
    <map_accident_simulation ref="map"></map_accident_simulation>
    <div class="buttons">
        <button @click="map_fuc('淹没分析')">淹没分析</button>
        <button @click="map_fuc('剖面分析')">剖面分析</button>
        <button @click="map_fuc('雨天')">雨天</button>
        <!-- <button @click="map_fuc('开挖分析')">开挖分析</button> -->
    </div>
</template>

<style scoped lang="less">
.buttons {
    display: flex;
    flex-direction: column;
    position: absolute;
    left: 2vw;
    top: 40vh;
}
</style>