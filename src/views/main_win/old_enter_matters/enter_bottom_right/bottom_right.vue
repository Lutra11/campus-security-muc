<template>
  <div class="text">出校人员</div>
  <div class="box2">
    <el-table :data="tableData" style="width: 100%" height="100%" :header-cell-style="{
                color: '#fff',
                background: '#0a3370',
                fontWeight: '600',
                fontSize: '1.6vh'
            }"
      :cell-style="cellStyle" :row-class-name="tableRowClassName">
      <el-table-column prop="time" label="日期" width="150" />
      <el-table-column prop="date" label="时间" width="150" />
      <el-table-column prop="name" label="姓名" width="150" />
      <el-table-column prop="state" label="学号" width="150" />
      <el-table-column prop="address" label="所属" width="150" />
      <el-table-column prop="photo" label="头像" width="150">
        <template #default="scope">
          <el-image style="width: 60px; height: 70px" :src="scope.row.photo" alt="" :fit="fill"></el-image>
        </template>
      </el-table-column>
      <template v-slot:empty>
                    <loading></loading>
                </template>
    </el-table>
  </div>
</template>
<script setup>
import loading from '@/components/loading.vue'
const tableData = [
  {
    time: "2023年4月27日",
    date: "7:34",
    name: "张立",
    state: "2021212265",
    address: "生物制药",
    photo: require("../img/人员3.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "8:12",
    name: "宋武",
    state: "20222223",
    address: "物联网",
    photo: require("../img/人员2.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "8:53",
    name: "赵刚",
    state: "2022220232",
    address: "食品安全",
    photo: require("../img/人员7.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "9:26",
    name: "吴静",
    state: "2020200234",
    address: "金融管理",
    photo: require("../img/人员9.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "9:43",
    name: "刘军",
    state: "2021210176",
    address: "地理信息科学",
    photo: require("../img/人员12.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "10:02",
    name: "柳取心",
    state: "2021211343",
    address: "地理科学",
    photo: require("../img/人员1.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "10:12",
    name: "朱茂德",
    state: "2019192123",
    address: "旅游管理",
    photo: require("../img/人员4.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "10:19",
    name: "张佳绩",
    state: "2021210137",
    address: "土木工程",
    photo: require("../img/人员11.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "10:54",
    name: "徐进",
    state: "2021211110",
    address: "计算机科学",
    photo: require("../img/人员10.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "11:01",
    name: "周龙虎",
    state: "2022220231",
    address: "土木工程",
    photo: require("../img/人员7.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "11:19",
    name: "郭熊",
    state: "2020200234",
    address: "地理科学",
    photo: require("../img/人员9.jpg"),
  },
];
// const tableHeaderStyle = {
//   background: "sky blue",
//   "background-color": "transparent",
//   color: "white"
// };

// const cellStyle = ({ row, columnIndex }) => {
//   if (row.name != null && columnIndex === 0) {
//     return { color: "white" };
//   } else if (row.name != null && columnIndex === 1) {
//     return { color: "white" };
//   } else if (row.state != null && columnIndex === 2) {
//     return { color: "white" };
//   } else if (row.address != null && columnIndex === 3) {
//     return { color: "white" };
//   } else if (row.photo != null && columnIndex === 4) {
//     return { color: "white" };
//   }
// };
const tableRowClassName = ({ row, rowIndex }) => {
    if (rowIndex % 2 == 0) {
        return "warn-row";
    } else {
        return "warning-row";
    }

};
</script>
<style scoped lang="less">
.text {
  position: absolute;
  color: aliceblue;
  font-size: 2vh;
  left: 2vw;
  top: 0.5vh;
}

.box2 {
  position: absolute;
  width: 46.5vw;
  height: 26vh;
  left: 1vw;
  top: 3.5vh;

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
:deep( .el-table th),
:deep(.el-table tr),
:deep(.el-table td) {
    background-color: transparent;
    border: none;
    height: 4vh;
    color: #ffffff;
    font-size: 1.6vh;
    font-family: Source Han Sans CN Normal, Source Han Sans CN Normal-Normal;
    font-weight: Normal;
}

.el-table {
  --el-table-row-hover-bg-color: rgb(87, 85, 85);
}

:deep(.el-table__inner-wrapper::before) {
  left: 0;
  bottom: 0;
  width: 100%;
  height: 0;
  z-index: 3;
}
</style>