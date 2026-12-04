<script setup>

import { ref } from 'vue'

const emit = defineEmits(["click_weather_panel"])
var map = ref(null)
var issuberge = ref(false)
var israiny = ref(false)
var isprofile = ref(false)
function map_fuc(type) {
    switch (type) {
        case '淹没分析': emit("click_weather_panel", '淹没分析'); issuberge.value = !issuberge.value; break;
        case '剖面分析': emit("click_weather_panel", '剖面分析'); isprofile.value = !isprofile.value; break;
        case '雨天': emit("click_weather_panel", '雨天'); israiny.value = !israiny.value; break;
    }
}

</script>

<template>
    <div class="weather_panel">
        <div class="buttons">
            <span class="suberge" @click="map_fuc('淹没分析')" :class="{ active: issuberge }">淹没分析</span>
            <span class="rainy" @click="map_fuc('雨天')" :class="{ active: israiny }">雨天</span>
            <span class="profile" @click="map_fuc('剖面分析')" :class="{ active: isprofile }">坡面分析</span>
        </div>
    </div>
</template>

<style scoped lang="less">
.weather_panel {
    .buttons {
        position: absolute;
        left: 0.5vw;
        width: 45vw;
        height: 5vh;
        border-bottom: 3px solid rgb(0, 116, 193);

        span {
            display: inline-block;
            position: absolute;
            top: 1vh;
            width: 5vw;
            height: 3vh;
            color: #fff;
            text-align: center;
            line-height: 3vh;
            font-family: 'ziku';
            border-radius: 1px;
            cursor: pointer;
            background-color: rgb(0, 116, 193);
            transition: all 0.3s;

            &.active {
                background-color: rgb(47, 172, 255);
            }

        }

        .suberge {
            left: 1vw;
        }

        .rainy {
            left: 7vw;
        }

        .profile {
            left: 24vw;
        }
    }
}
</style>