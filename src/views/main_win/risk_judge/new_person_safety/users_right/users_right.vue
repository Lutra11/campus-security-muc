<template>
  <div class="right_box">
    <!-- <button class="but1" @click="switch_component(0)">在校学生</button> -->
    <!-- <button class="but2" @click="switch_component(1)">离校学生</button>
    <button class="but3" @click="switch_component(2)">教职工</button>
    <button class="but4" @click="switch_component(3)">工勤人员</button> -->
    <component :is="tabs[index]"></component>
  </div>
</template>
<script setup>
import { ref } from 'vue'
// import student_outing from './student_outing.vue';
// import student_school from './student_school.vue';
// import teaching_admin from './teaching_admin.vue';
// import Work_man from './work_man.vue';

import new_student_outing from './new_student_outing.vue'


const tabs = [
  new_student_outing,
  // student_school,
  // student_outing,
  // teaching_admin,
  // Work_man
]

var index = ref(0)
function switch_component(click_index) {
  index.value = click_index
}
</script>


<style scoped lang="less">
.right_box {
  position: absolute;
}
</style>