<template>
    <div class="box">
        <component :is="child_component"></component>
        <div class="buttons">
            <span class="custom_box_one" @click="switch_mode('安全预警')" :class="{ selected: is_custom_box_one }">安全预警</span>
            <span class="custom_box_two" @click="switch_mode('监控信息')" :class="{ selected: is_custom_box_two }">监控预警</span>
            <span class="custom_box_three" @click="switch_mode('出行安全')" :class="{ selected: is_custom_box_three }">出行安全</span>
        </div>
    </div>
</template>

<script setup>
import new_monitor_warning from "./new_monitor_warning/new_monitor_warning.vue";
import new_enter from "./new_enter/new_enter.vue"
import new_person_safety from "./new_person_safety/new_person_safety.vue"
import new_secure_judge from './new_secure_judge/new_secure_judge.vue'
import { ref } from 'vue'

var is_custom_box_one = ref(true)
var is_custom_box_two = ref(false)
var is_custom_box_three = ref(false)

var child_component = ref(new_secure_judge)

function switch_mode(mode) {
    if (mode == '监控信息') {
        is_custom_box_two.value = true
        is_custom_box_one.value = false
        is_custom_box_three.value = false

        child_component.value = new_monitor_warning
    } else if (mode == '出行安全') {
        is_custom_box_two.value = false
        is_custom_box_one.value = false
        is_custom_box_three.value = true

        child_component.value = new_person_safety

    } else if (mode == '安全预警') {
        is_custom_box_two.value = false
        is_custom_box_one.value = true
        is_custom_box_three.value = false

        child_component.value = new_secure_judge
    }
}

</script>



<style scoped lang="less">
.box {
    position: relative;
    width: 100vw;
    height: 93vh;
    background-color: #3d444f;
}

.buttons {
    position: absolute;
    color: white;
    z-index: 15;
    font-family: 'ziku';
    font-size: 0.9vw;
    letter-spacing: 1.5px;
    line-height: 3.5vh;
    text-align: center;
    left: 50%;
    transform: translateX(-50%);
    top: 1vh;

    .custom_box_one {
        display: inline-block;
        height: 3.5vh;
        width: 9vw;
        background-color: rgba(57, 90, 156,1);
        border-top-left-radius: 5px;
        border-bottom-left-radius: 5px;
        border-right: 2px solid white;
        transition: all 0.3s;
        cursor: pointer;

        &:hover {
            background-color: rgba(57, 90, 156,0.7);
            border-top-left-radius: 20px;
            border-bottom-left-radius: 20px;
            scale: 1.02;
        }

        &.selected {
            background-color: rgba(57, 90, 156,0.7);
            border-top-left-radius: 20px;
            border-bottom-left-radius: 20px;
            color: rgb(225, 228, 112);
            scale: 1.02;
        }
    }

    .custom_box_two {
        display: inline-block;
        height: 3.5vh;
        width: 9vw;
        background-color: rgba(57, 90, 156,1);
        transition: all 0.3s;
        cursor: pointer;

        &:hover {
            background-color: rgba(57, 90, 156,0.7);
            scale: 1.02;
        }

        &.selected {
            background-color: rgba(57, 90, 156,0.7);
            color: rgb(225, 228, 112);
            scale: 1.02;
        }
    }

    .custom_box_three {
        display: inline-block;
        height: 3.5vh;
        width: 9vw;
        background-color: rgba(57, 90, 156,1);
        border-top-right-radius: 5px;
        border-bottom-right-radius: 5px;
        border-left: 2px solid white;
        transition: all 0.3s;
        cursor: pointer;

        &:hover {
            background-color: rgba(57, 90, 156,0.7);
            border-top-right-radius: 20px;
            border-bottom-right-radius: 20px;
            scale: 1.02;
        }

        &.selected {
            background-color: rgba(57, 90, 156,0.7);
            color: rgb(225, 228, 112);
            border-top-right-radius: 20px;
            border-bottom-right-radius: 20px;
            scale: 1.02;
        }
    }
}
</style>