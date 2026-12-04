<template>
    <component ref="map_dom" :is="active_map"></component>
    <div class="risk_judge_panel">

        <div class="risk_judge_index">
            <span @click="switch_panel(0)" :class="{ active: isactive_panel[0] }">气象预警</span>
            <span @click="switch_panel(1)" :class="{ active: isactive_panel[1] }">火灾预警</span>
            <span @click="switch_panel(2)" :class="{ active: isactive_panel[2] }">人员聚集</span>
            <span @click="switch_panel(3)" :class="{ active: isactive_panel[3] }">消费预警</span>
            <span @click="switch_panel(4)" :class="{ active: isactive_panel[4] }">传染病预警</span>
            <!-- <span @click="switch_panel(4)">监控预警</span> -->
        </div>
        <component :is="active_panel" @fire_hydrant_transfer="fire_hydrant_transfer"
            @accumulation_transfer="accumulation_transfer" @click_consume_panel="click_consume_panel"></component>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import map_secure_judge from './map_secure_judge/map_secure_judge.vue'
import accumulation_panel from './secure_panel/accumulation_panel.vue'
import falling_water_panel from './secure_panel/falling_water.panel.vue'
import fire_panel from './secure_panel/fire_panel.vue'
import weather_panel from './secure_panel/weather_panel.vue'
import infectious from './secure_panel/infectious.vue'
import map_fire from './map_secure_judge/map_fire.vue'
import map_monitor from './map_secure_judge/map_monitor.vue'
import map_accumulation from './map_secure_judge/map_accumulation.vue'
import map_consumption from './map_secure_judge/map_consumption.vue'
import map_weather from './map_secure_judge/map_weather.vue'
import map_infectious from './map_secure_judge/map_infectious.vue'

var panels = [weather_panel, fire_panel, accumulation_panel, falling_water_panel, infectious]
var active_panel = ref(weather_panel)

var maps = [map_weather, map_fire, map_accumulation, map_consumption, map_infectious]
var active_map = ref(map_weather)

var map_dom = ref(null)
var isactive_panel = reactive([true, false, false, false, false])
function switch_panel(index) {
    active_panel.value = panels[index]
    active_map.value = maps[index]

    for (let i = 0; i < isactive_panel.length; i++) {
        if (i == index) {
            isactive_panel[i] = true
        } else if (i != index) {
            isactive_panel[i] = false
        }
    }
}

//火灾预警面板调用地图点击添加消防栓的函数
function fire_hydrant_transfer(event_type) {
    map_dom.value.fire_hydrant_transfer(event_type)
}


function accumulation_transfer(event_type) {
    map_dom.value.accumulation_transfer(event_type)
}
//消费异常传递
function click_consume_panel() {
    map_dom.value.click_consume_panel()
}
</script>

<style scoped lang="less">
.risk_judge_panel {
    position: absolute;
    height: 32vh;
    width: 46vw;
    left: 27vw;
    bottom: 1vh;
    background: rgba(15, 37, 66, 0.6);
    border-bottom-left-radius: 20px;
    border-bottom-right-radius: 20px;
    box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.5);

    .risk_judge_index {
        width: 46vw;
        height: 4vh;
        background: rgba(15, 37, 66, 0.8);

        // border-bottom:1px solid rgba(255,255,255,0.5);
        :first-child {
            margin-left: 0vw;
            border-left: none;
        }

        span {
            display: inline-block;
            width: 9.2vw;
            height: 3vh;
            margin-top: 0.5vh;
            text-align: center;
            line-height: 3vh;
            color: #b5b5b5a2;
            font-family: "ziku";
            letter-spacing: 2px;
            font-size: 1em;
            background-color: rgb(0, 71, 106);
            // border-left: 2px solid #e7e7e7;
            cursor: pointer;
            transition: all 0.3s;

            &:hover {
                color: #ffffff;
                background-color: rgb(3, 129, 192);
                // border-bottom: 3px solid rgba(255, 255, 255, 0.801);
                // box-sizing:border-box

            }

            &.active {
                color: #ffffff;
                background-color: rgb(3, 129, 192);
                // border-bottom: 3px solid rgba(255, 255, 255, 0.801);
                // box-sizing:border-box

            }
        }
    }
}
</style>