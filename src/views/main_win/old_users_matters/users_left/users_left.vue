<template>
    <div id="default_right">
        <button class="but1" @click="switch_component(0)">备案表</button>
        <button class="but2" @click="switch_component(1)">宿舍统计</button>
        <component :is="tabs[index]"></component>
    </div>
</template>

<script setup>
import filing_form from './filing_form.vue'
import dormitort from './dormitort.vue';
import { ref } from 'vue'
//
const tabs = [filing_form, dormitort]
var index = ref(0)
function switch_component(click_index) {
    index.value = click_index
}
</script>

<style scoped lang="less">
#default_right {
    background-image: url(../img/表格长矩形.png);
    background-size: 27vw 88vh;
    width: 27vw;
    height: 88vh;
    position: relative;
    top: 1vh;
    left: 0.5vw;
    overflow: hidden;
}

button {
    position: relative;
    top: 0.5vh;
    left: 0.5vw;
    width: 4vw;
    height: 3vh;
    background-image: url(../img/按钮边框.png);
    background-size: 4vw 3vh;
    color: aliceblue;
    background-color: #0000;
    cursor: pointer;
}


.but2 {
    left: 1vw;
}
</style>

