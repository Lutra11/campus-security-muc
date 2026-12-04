<template>
    <div class="top_box">
        <div>
            <img src="./img/人数_标题分割线.png"
                style="position: absolute;left: 0.4vw;top: 2.2vh;z-index: 15;width: 19vw;height: auto;">
            <img src="./img/人数_卡片.png" style="position: absolute;left: 0.4vw;top: 7vh;z-index:15;width: 19vw;height: auto;">

            <span class="title_style">人员考勤</span>
        </div>

        <div class="box"
            style="position: absolute;z-index: 20;font-size: 1.3vw;color: rgb(255, 255, 255);font-family: 'shuzi';text-shadow: 0 0 5px white,0 0 50px white;">
            <div class="top_1" style="position: absolute;top: 7.8vh;left: 2.8vw;">
                <count-to :startVal="0" :endVal="student_school" :decimals="0" :duration="4000"></count-to>
            </div>
            <div class="top_2" style="position: absolute;top: 7.8vh;left: 9.2vw;">
                <count-to :startVal="0" :endVal="student_outingSchool" :decimals="0" :duration="4000"></count-to>
            </div>
            <div class="top_3" style="position: absolute;top: 7.8vh;left: 15.6vw;">
                <count-to :startVal="0" :endVal="23" :decimals="0" :duration="4000"></count-to>
            </div>
            <div class="bottom_4" style="position: absolute;top: 15.6vh;left: 2.8vw;">
                <count-to :startVal="0" :endVal="teacher_school" :decimals="0" :duration="4000"></count-to>
            </div>
            <div class="bottom_5" style="position: absolute;top: 15.6vh;left: 9.2vw;">
                <count-to :startVal="0" :endVal="teacher_outingSchool" :decimals="0" :duration="4000"></count-to>
            </div>
            <div class="bottom_6" style="position: absolute;top: 15.6vh;left: 15.6vw;">
                <count-to :startVal="0" :endVal="3" :decimals="0" :duration="4000"></count-to>
            </div>
        </div>

    </div>
</template>

<script setup>
import { CountTo } from 'vue3-count-to';
import { ref, onMounted, onUnmounted } from 'vue'

var student_school = ref(11506)
var student_outingSchool = ref(569)


var teacher_school = ref(1513)
var teacher_outingSchool = ref(132)
var interval
onMounted(() => {
    interval = setInterval(() => {
        let rand = Math.floor(Math.random() * 5) - 10
        if (student_outingSchool.value < 100 || teacher_outingSchool.value > 50) {
            student_outingSchool.value = 150
            teacher_outingSchool.value = 100
        }
        student_school.value += rand
        student_outingSchool.value -= rand
        teacher_school.value += rand
        teacher_outingSchool.value -= rand
    }, 15000);
})


onUnmounted(() => {
    clearInterval(interval)
})
</script>

<style scoped lang="less">
.top_box {
    position: absolute;
    width: 20vw;
    height: 29vh;
    background-color: rgba(18, 0, 107, 0);
}

.title_style {
    position: absolute;
    left: 2vw;
    top: 2.65vh;
    z-index: 16;
    font-family: 'albb';
    font-size: 1vw;
    color: white;
    font-weight: 600;
    letter-spacing: 1px;
    //text-shadow: 0 0 5px white,0 0 50px white;
}
</style>