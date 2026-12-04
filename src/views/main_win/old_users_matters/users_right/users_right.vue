<script setup>
import { ref } from 'vue'
import student_outing from './student_outing.vue';
import student_school from './student_school.vue';
import teaching_admin from './teaching_admin.vue';
import Work_man from './work_man.vue';


const tabs = [student_school, student_outing, teaching_admin, Work_man]

var index = ref(0)
function switch_component(click_index) {
  index.value = click_index
}
</script>


<template>
  <div class="right-box">
    <button class="but1" @click="switch_component(0)">在校学生</button>
    <button class="but2" @click="switch_component(1)">离校学生</button>
    <button class="but3" @click="switch_component(2)">教职工</button>
    <button class="but4" @click="switch_component(3)">工勤人员</button>
    <component :is="tabs[index]"></component>
  </div>
</template>


<style scoped lang="less">
.right-box {
  position: absolute;
  right: 0.5vw;
  top: 1vh;
  width: 35vw;
  height: 88vh;
  background-image: url(../img/表格长矩形.png);
  background-size: 35vw 88vh;

  .button {
    position: absolute;
    top: 2vh;
    right: 2vw;
    width: 3.5vw;
    height: 3.5vh;
    font-size: 1.1em;
    color: aliceblue;
    background-color: #005d9f;
    text-align: right;
    border-radius: 10%;
  }

  .button:hover {
    background-color: #64bfff;
  }

  .tickets {
    position: absolute;
    top: 0.5vh;
    width: 1.2vw;
    height: 1.2vw;
  }

  button {

    width: 4vw;
    height: 3.5vh;
    color: aliceblue;
    background-image: url(../img/按钮边框.png);
    background-size: 4vw 3vh;
    background-color: #00000000;
    background-repeat: no-repeat;
    cursor: pointer;
  }

  .but1 {
    position: relative;
    top: 0.5vh;
    left: 1vw;
  }

  .but2 {
    position: relative;
    top: 0.5vh;
    left: 2vw;
  }

  .but3 {
    position: relative;
    top: 0.5vh;
    left: 3vw;
  }

  .but4 {
    position: relative;
    top: 0.5vh;
    left: 4vw;
  }

  /*最外层透明*/
  :deep(.el-table),
  :deep(.el-table__expanded-cell) {
    background-color: transparent;
  }

  /* 表格内背景颜色 */
  :deep(.el-table th),
  :deep(.el-table tr),
  :deep(.el-table td) {
    background-color: transparent;
    border: none;
    color: #ffffff;
    font-size: 1.5vh;
    font-weight: 800;
    font-family: Source Han Sans CN Normal, Source Han Sans CN Normal-Normal;
    font-weight: Normal;
    background-color: #655e5e00;
  }

  :deep(.el-table__header tr),
  :deep(.el-table__header th) {
    padding: 0;
    height: 5vh;
    font-size: 2vh;
    background-color: #005d9f70;
  }

  :deep(.el-table .warning-row) {

    background-color: #87879900;
  }

  // :deep(.el-table .warn-row) {
  //   background-color: #356f999a;
  // }

  .el-table {
    --el-table-row-hover-bg-color: rgba(87, 85, 85, 0);
  }

  :deep(.el-input__wrapper) {
    background-color: rgba(52, 52, 209, 0);
  }
}
</style>