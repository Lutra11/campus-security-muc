<script setup>
import { ref, reactive } from "vue";
//导入六个地图
import map_risk_points from "./new_map/map_hotmap.vue";
import map_animal from "./new_map/map_animal.vue";
import map_fall from "./new_map/map_fall.vue";
import map_steal from "./new_map/map_steal.vue";
import map_traffic from "./new_map/map_traffic.vue";
import map_violence from "./new_map/map_violence.vue";

const childs_map = [map_risk_points, map_traffic, map_fall, map_violence, map_steal, map_animal]

import map_risk_statistics_area from "./map_risk_statistics_area/map_risk_statistics_area.vue";
import map_risk_statistics_building from "./map_risk_statistics_building/map_risk_statistics_building.vue";

// 空间分析窗口动态组件
import traffic_analysis from './analysis_component/traffic_analysis.vue'
import Fall_injury_analysis from './analysis_component/Fall_injury_analysis.vue'
import violent_analysis from './analysis_component/violent_analysis.vue'
import steal_analysis from './analysis_component/steal_analysis.vue'
import Animal_infested_analysis from './analysis_component/Animal_infested_analysis.vue'
// 空间分析 描述 窗口动态组件
import traffic_analysis_description from './analysis_component_description/traffic_analysis_description.vue'

// 地图名
var child_map = ref(map_risk_points)
var child_analysis = ref()
var child_analysis_description = ref(traffic_analysis_description)

const child_analysis_datas = [traffic_analysis, Fall_injury_analysis, violent_analysis, steal_analysis, Animal_infested_analysis]
const child_analysis_description_datas = [traffic_analysis_description]

// 小bar变量
var is_actived = reactive([false, false, false, false, false])

function Case_analysis_fn(e) {
    child_analysis.value = child_analysis_datas[e]
    child_map.value = childs_map[e + 1]
    child_analysis_emit()
    //  高亮逻辑
    for (let i = 0; i < is_actived.length; i++) {
        if (e == i) {
            is_actived[e] = true
        } else {
            is_actived[i] = false
        }
    }
}
//父传子
var description_ref = ref(null)
function child_analysis_emit() {
    description_ref.value.open_event()
}

var child_map_ref = ref(null)
//左上分析框
var child_analysis_ref = ref(null)
//交通事故分析
function child_analysis_traffic_emit(type) {
    child_map_ref.value.child_analysis_traffic_emit(type)
}
function child_analysis_fall_emit(type) {
    child_map_ref.value.child_analysis_fall_emit(type)
}

//野生动物出没
function animal_panel_emit(type) {
    child_map_ref.value.animal_panel_emit(type)
}

//偷窃事件
function steal_panel_emit(type) {
    child_map_ref.value.steal_panel_emit(type)
}
//冲突事件
function violence_panel_emit(){
    child_map_ref.value.violence_panel_emit()
}
</script>

<template>
    <div>
        <component :is="child_map" ref="child_map_ref"></component>

        <component :is="child_analysis" ref="child_analysis_ref" @child_analysis_traffic_emit="child_analysis_traffic_emit"
            @child_analysis_fall_emit="child_analysis_fall_emit" @animal_panel_emit="animal_panel_emit"
            @steal_panel_emit="steal_panel_emit" @violence_panel_emit="violence_panel_emit">
        </component>

        <component :is="child_analysis_description" ref="description_ref">

            
        </component>
        <!-- 五个事件跳转按钮 -->
        <div class="Case_analysis_position">
            <div class="group">
                <span class="group_btn" @click="Case_analysis_fn(0)" :class="{ selected: is_actived[0] }">
                    <img src="./img/路障.png" class="icon_img">
                    &emsp;&ensp;交通事故分析
                </span>
            </div>
            <div class="group">
                <span class="group_btn" @click="Case_analysis_fn(1)" :class="{ selected: is_actived[1] }">
                    <img src="./img/摔伤.png" class="icon_img">
                    &emsp;&ensp;摔伤事故分析
                </span>
            </div>
            <div class="group">
                <span class="group_btn" @click="Case_analysis_fn(2)" :class="{ selected: is_actived[2] }">
                    <img src="./img/冲突分析.png" class="icon_img">
                    &emsp;&ensp;冲突事件分析
                </span>
            </div>
            <div class="group">
                <span class="group_btn" @click="Case_analysis_fn(3)" :class="{ selected: is_actived[3] }">
                    <img src="./img/盗窃.png" class="icon_img">
                    &emsp;&ensp;偷窃案件分析
                </span>
            </div>
            <div class="group">
                <span class="group_btn" @click="Case_analysis_fn(4)" :class="{ selected: is_actived[4] }">
                    <img src="./img/野猪.png" class="icon_img">
                    &emsp;&ensp;野生动物侵入
                </span>
            </div>
        </div>

    </div>
    <!-- <div class="map_buttons">
            <button @click="switch_map('事故点统计')">事故点统计</button>
            <button @click="switch_map('事故热力图')">事故热力图</button>
            <button @click="switch_map('分区事故统计')">分区事故统计</button>
            <button @click="switch_map('楼宇事故统计')">楼宇事故统计</button>
        </div> -->
</template>

<style scoped lang="less">
// .accident_statistics {
//     background-color: #3d444f;
// }

// .map_buttons {
//     position: absolute;
//     left: 50%;
//     top: 20vh;
//     display: flex;
//     flex-direction: column;
// }

.Case_analysis_position {
    position: absolute;
    top: 7.8vh;
    left: 50%;
    transform: translateX(-50%);
    width: 43vw;
    height: 4.5vh;
    background: rgba(15, 37, 66, 0.856);
    padding: 6px;
    display: flex;

    .group {
        position: relative;
        flex: 5;

        .group_btn {
            margin-left: 4px;
            margin-top: 3px;
            display: inline-block;
            width: 8vw;
            height: 3.5vh;
            background: rgba(19, 46, 87, 1);
            border-radius: 1px;
            border: 2px dashed rgba(255, 255, 255, 0.445);
            cursor: pointer;

            color: rgba(255, 255, 255, 0.76);
            font-family: 'ziku';
            font-size: 1em;
            letter-spacing: 1px;
            line-height: 3.6vh;
            text-align: center;

            transition: 0.3s;

            &:hover {
                color: rgb(225, 228, 112);
                font-size: 1.05em;

                .icon_img {
                    animation: rotate360 0.3s linear;

                }
            }

            &.selected {
                color: rgb(225, 228, 112);
                font-size: 1.05em;
            }

            .icon_img {
                position: absolute;
                left: 0.8vw;
                top: 1.2vh;
                width: 1.1vw;
                height: 1.1vw;
                opacity: 1;
            }
        }


    }
}

@keyframes rotate360 {
    from {
        transform: rotateY(0deg);
    }

    to {
        transform: rotateY(360deg);
    }
}
</style>