<template>
  <div id="personnel_left_mid">
    <span class="title">应急值班保安</span>
    <span class="data">
      <time_com></time_com>
    </span>
    <div class="box">
      <el-table :data="tableData" style="width: 100%" height="28vh" :header-cell-style="tableHeaderStyle"
        :cell-style="cellStyle">
        <el-table-column prop="name" label="姓名" width="90" />
        <el-table-column label="图片">
          <template #default="scope">
            <el-image style="width: 60px; height: 70px" :src="scope.row.photo" alt="" :fit="fill"></el-image>
          </template>
        </el-table-column>
        <el-table-column label="委派">
          <template v-slot="scope">
            <button class="button" @click="toggleClickEvent(scope.$index)">
              <div class="topright">
                <TopRight />
              </div>
              {{ clickEventEnabled[scope.$index] ? "结束" : "开始" }}
            </button>
          </template>
        </el-table-column>
        <el-table-column label="定位">
          <template v-slot="scope">
            <button class="button" color="#3d62db" @click="goToLocation(scope.row.lan_lat)">
              <div class="location">
                <Location />
              </div>
              定位
            </button>
          </template>
        </el-table-column>
        <template v-slot:empty>
                    <loading></loading>
                </template>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
const clickEventEnabled = ref([]);
import time_com from './time_data.vue'
import loading from '@/components/loading.vue'
//LeftMid_to_left为要提交给父组件的属性，会调用父组件中
//@LeftMid_to_left="left_transfer" left_transfer方法
const emit = defineEmits(["goToLocation_child", "toggleClickEvent_child"]);
const tableData = [
  {
    name: "张大伟",
    address: "../img/",
    photo: require("../img/人员5.jpg"),
    lan_lat: [118.3114436, 32.2786128],
  },
  {
    name: "李思年",
    address: "../img/",
    photo: require("../img/人员7.jpg"),
    lan_lat: [118.3075383, 32.2786816],
  },
  {
    name: "王建国",
    address: "../img/",
    photo: require("../img/人员8.jpg"),
    lan_lat: [118.3071293, 32.2776963],
  },
  {
    name: "赵强",
    address: "../img/",
    photo: require("../img/人员4.jpg"),
    lan_lat: [118.3114436, 32.2786128],
  },
];
clickEventEnabled.value = Array(tableData.length).fill(false);
function goToLocation(lan_lat) {
  emit("goToLocation_child", lan_lat);
}
function toggleClickEvent(index) {
  emit("toggleClickEvent_child");
  clickEventEnabled.value[index] = !clickEventEnabled.value[index];
}
const cellStyle = ({ row, columnIndex }) => {
  return { color: "white", "font-size": "16px" };
};
const tableHeaderStyle = {
  'background': 'sky blue',
  'background-color': 'transparent',
  color: 'white',
  fontSize: '1.8vh',
  fontweight: '800'
};

</script>

<style scoped lang="less">
.personnel_left_mid {
  position: relative;
  width: 24vw;
  height: 34vh;
}

.title {
  line-height: 250%;
  color: aliceblue;
  font-size: 1.3em;
  margin-left: 5%;
}

.data {
  margin-left: 25%;
}

.box {
  width: 24vw;
  height: 25vh;

}

.topright,
.location {
  position: absolute;
  width: 1vw;
  height: 1vw;
  left: 0.1vw;
}

.button {
  position: absolute;
  width: 3.2vw;
  height: 3.2vh;
  right: 2vw;
  top: 1.6vw;
  color: #fff;
  background-color: #194a8a;
  text-align: right;
  // font-size: 1em;
  border-radius: 10%;


}

.button:hover {
  cursor: pointer;
  background-color: #00306e;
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
}

//修改表格头部高度
:deep(.el-table__header tr),
:deep(.el-table__header th) {
  padding: 0;
  height: 5vh;
}


// :deep(table th),
:deep(table td) {

  border-bottom: none !important;
}

:deep(.el-table__inner-wrapper::before) {
  left: 0;
  bottom: 0;
  width: 100%;
  height: 0;
}

.el-table {
  --el-table-row-hover-bg-color: rgb(87, 85, 85);
}
</style>