<script setup>
import { ref, reactive } from 'vue'
import popeline from './pipeline/pipeline.vue'
import accident_handing from './accident_handling/accident_handling.vue'
import fire from './fire/fire.vue'
import weather from './weather/weather.vue'
import person_rescue from './person_rescue/person_rescue.vue'
import map_person_rescue from './person_rescue/map_person_rescue.vue'
import map_pipeline from './pipeline/map_pipeline.vue'
import map_fire from './fire/map_fire.vue'
import map_weather from './weather/map_weather.vue'


var component_arr = [popeline, fire, weather, person_rescue]
var map_arr = [map_pipeline, map_fire, map_weather, map_person_rescue]
var child_component = ref(person_rescue)
var child_map = ref(map_person_rescue)

var isactive_component = reactive([false, false, false, true])

function switch_component(index) {
    child_component.value = component_arr[index]
    child_map.value = map_arr[index]

    for (let i = 0; i < isactive_component.length; i++) {
        if (i == index) {
            isactive_component[i] = true
        } else if (i != index) {
            isactive_component[i] = false
        }
    }

}


var map = ref(null)

//人员救治
function clicked_person_rescue_panel(type) {
    map.value.match(type)
}

//管道处理
function click_pipeline_panel(type) {
    switch (type) {
        case '爆管点': map.value.add_simulated_tube_burst(); break;
        case '流向': map.value.query_tube_flow(); break;
        case '爆管分析': map.value.burst_analysis(); break;
        case '清除': map.value.clear(); break;
        case '给水管': map.value.switch_pipeline('给水管'); break;
        case '排水管': map.value.switch_pipeline('排水管'); break;
        case '电信管': map.value.switch_pipeline('电信管'); break;
        case '天然气管': map.value.switch_pipeline('天然气管'); break;
        default: break;
    }
}

//火灾处理
function click_fire_panel(type) {

    switch (type) {
        case '添加火灾点': map.value.add_fire_point(); break;
        case '最近路径': map.value.add_shortest_path(); break;
        case '清除': map.value.clear(); break;
        default: break;
    }
}

//极端天气处理
function click_weather_panel(type) {
    console.log(type);
    switch (type) {
        case "淹没分析": map.value.flood(); break;
        case "剖面分析": map.value.viewshed(); break;
        case "雨天": map.value.rain(); break;
        default: break;
    }
}
</script>


<template>
    <component :is="child_map" ref="map"></component>
    <div class="accident_handing_panel">
        <div class="buttons">
            <!-- <button @click="switch_component(0)">保安调度</button> -->
            <button @click="switch_component(3)" :class="{ active: isactive_component[3] }">人员救治</button>
            <button @click="switch_component(0)" :class="{ active: isactive_component[0] }">管线处理</button>
            <button @click="switch_component(1)" :class="{ active: isactive_component[1] }">火险处理</button>
            <button @click="switch_component(2)" :class="{ active: isactive_component[2] }">极端天气</button>
            <!-- <button @click="switch_component(5)">事件纠纷</button> -->
        </div>
        <component :is="child_component" @clicked_person_rescue_panel="clicked_person_rescue_panel"
            @click_pipeline_panel="click_pipeline_panel" @click_fire_panel=click_fire_panel
            @click_weather_panel="click_weather_panel"></component>
    </div>
</template>


<style scoped lang="less">
.accident_handing_panel {
    position: absolute;
    height: 32vh;
    width: 46vw;
    left: 27vw;
    bottom: 1vh;
    border-bottom-left-radius: 20px;
    border-bottom-right-radius: 20px;
    background-image: url(./img/下侧弹窗.png);
    background-size: 46vw 30vh;

    .buttons {
        display: flex;
        flex-direction: row;
        width: 46vw;
        height: 4vh;
        background: rgba(15, 37, 66, 0.8);
    }

    button {
        width: 11.5vw;
        height: 3vh;
        color: #b5b5b5a2;
        font-size: 1em;
        font-family: 'ziku';
        margin-top: 0.5vh;
        letter-spacing: 2px;
        background-color: rgb(0, 71, 106);
        cursor: pointer;
        transition: all 0.3s;

        &:hover {
            color: #ffffff;
            background-color: rgb(3, 129, 192);

        }

        &.active {
            color: #ffffff;
            background-color: rgb(3, 129, 192);

        }
    }

}
</style>