<script setup>
import { ref } from 'vue'
import east_room from './east_room.vue';
import east_outside from './east_outside.vue';
import west_room from './west_room.vue';
import west_outside from './west_outside.vue';
const tabs = [east_room, east_outside, west_room, west_outside]
var index = ref(0)
function switch_component(click_index) {
    index.value = click_index
}

var fold = ref(true)
var show_bottom = ref(true)
function fold_click() {
    if (fold.value == true) { fold.value = false }
    else if (fold.value == false) { fold.value = true }
    show_bottom = !show_bottom.value
}
defineExpose({ fold_click })
</script>

<template>
    <div v-if="!fold" class="box">
        <div class="button">
            <button class="east-room1" @click="switch_component(0)">东区室内</button>
            <button class="east-outside" @click="switch_component(1)">东区室外</button>
            <button class="west-room" @click="switch_component(2)">西区室内</button>
            <button class="west-outside" @click="switch_component(3)">西区室外</button>
            <component :is="tabs[index]"></component>
        </div>
    </div>
</template>

<style scoped lang="less">
.box {
    position: absolute;
    left: 6vw;
    width: 70vw;
    height: 35vw;
}

.button {
    position: absolute;
    top: 3vh;
    width: 70vw;
    height: 2vw;
}

button {
    position: absolute;
    top: 0.3vw;
    width: 5vw;
    height: 1.7vw;
    color: aliceblue;
    font-size: 1em;
    background-image: url(../img/按钮边框.png);
    background-size: 5vw 1.7vw;
    background-color: #0000;
}

button:focus {
    background-image: url(../img/选中按钮.png);
    background-size: 5vw 1.7vw;

}

.east-room1 {
    left: 2vw;

}

.east-outside {
    left: 9vw;
}

.west-room {
    left: 16vw;
}

.west-outside {
    left: 23vw;
}</style>

