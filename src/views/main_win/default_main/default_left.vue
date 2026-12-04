<template>
    <div id="default_info_win" :class="{ open: isOpen }">
        <top class="module"></top>
        <!-- <mid class="module"></mid>
        <bottom class="module"></bottom>        -->
        <div class="mode">
            <button @click="toggleDrawer">
                <Tickets class="tickets" />人员考勤表
            </button>
        </div>

    </div>
</template>

<script setup>
import top from "./deault_left/deault_top.vue"
import mid from "./deault_left/deault_mid.vue"
import bottom from "./deault_left/deault_bottom.vue"
import { ref } from 'vue';
const isOpen = ref(false);

function toggleDrawer() {
    isOpen.value = !isOpen.value;
    console.log(isOpen.value);
}


</script>

<style scoped lang="less">
.module {
    margin-bottom: 1.3vh;
}

#default_info_win {
    position: relative;
    height: 100%;
    width: 100%;
    background: rgba(0, 0, 0, 0);
    transition: all 1s ease-in-out;

}

.mode {
    position: relative;
    width: 1.8vw;
    height: 2vw;
    left: 89%;
    top: 2vh;

    button {
        width: 1.8vw;
        height: 7vw;
        font-size: 0.9em;
        color: rgb(255, 255, 255);
        background-size: 2vw 2vw;
        background-color: #284268;

        .tickets {
            width: 1.2vw;
        }


    }
}

.open {
    transform: translateX(-90%);
    opacity: 0.8;
}</style>