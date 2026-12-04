<template>
    <div style="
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
        ">
        <span class="custom_box_one" @click="click_custom_box_one" :class="{ selected: is_custom_box_one }">校园概况</span>
        <span class="custom_box_two" @click="click_custom_box_two" :class="{ selected: is_custom_box_two }">管线信息</span>
        <span class="custom_box_three" @click="click_custom_box_three" :class="{ selected: is_custom_box_three }">安全设备</span>
    </div>
</template>

<script setup>
import { ref, } from 'vue'

// 引入defineEmits
import { reactive } from 'vue';
// 调用defineEmits并定义要给父组件的方法，数组内可定义多个方法，此处不做演示，使用同理
const emits=defineEmits(['give_box_value'])

const data = reactive({
    text_one: '校园概况',
    text_two: '管线信息',
    text_three: '资产安全',
})

var is_custom_box_one = ref(true)
var is_custom_box_two = ref(false)
var is_custom_box_three = ref(false)

function click_custom_box_one() {
    is_custom_box_one.value = true;
    is_custom_box_two.value = false;
    is_custom_box_three.value = false

    emits('give_box_value', data.text_one)
}

function click_custom_box_two() {
    is_custom_box_two.value = true;
    is_custom_box_one.value = false;
    is_custom_box_three.value = false

    emits('give_box_value', data.text_two)
}

function click_custom_box_three() {
    is_custom_box_three.value = true
    is_custom_box_two.value = false;
    is_custom_box_one.value = false;

    emits('give_box_value', data.text_three)
}


</script>

<style scoped lang="less">
.custom_box_one {
    display: inline-block;
    height: 3.5vh;
    width: 9vw;
    background-color: rgba(39, 69, 129, 0.8);
    border-top-left-radius: 5px;
    border-bottom-left-radius: 5px;
    border-right: 2px solid white;
    transition: all 0.3s;
    cursor: pointer;

    &:hover {
        background-color: rgba(39, 69, 129, 1);
        border-top-left-radius: 20px;
        border-bottom-left-radius: 20px;
        scale: 1.02;
    }

    &.selected {
        background-color: rgba(39, 69, 129, 1);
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
    background-color: rgba(39, 69, 129, 0.8);
    transition: all 0.3s;
    cursor: pointer;

    &:hover {
        background-color: rgba(39, 69, 129, 1);
        scale: 1.02;
    }

    &.selected {
        background-color: rgba(39, 69, 129, 1);
        color: rgb(225, 228, 112);
        scale: 1.02;
    }
}

.custom_box_three {
    display: inline-block;
    height: 3.5vh;
    width: 9vw;
    background-color: rgba(39, 69, 129, 0.8);
    border-top-right-radius: 5px;
    border-bottom-right-radius: 5px;
    border-left: 2px solid white;
    transition: all 0.3s;
    cursor: pointer;

    &:hover {
        background-color: rgba(39, 69, 129, 1);
        border-top-right-radius: 20px;
        border-bottom-right-radius: 20px;
        scale: 1.02;
    }

    &.selected {
        background-color: rgba(39, 69, 129, 1);
        color: rgb(225, 228, 112);
        border-top-right-radius: 20px;
        border-bottom-right-radius: 20px;
        scale: 1.02;
    }
}</style>