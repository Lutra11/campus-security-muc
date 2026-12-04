<template>
  <div class="text">未知人员截图</div>
  <div class="box3">
    <el-table :data="tableData" style="width: 100%" height="100%" :header-cell-style="{
      color: '#fff',
      background: '#0a3370',
      fontWeight: '700',
      fontSize: '2vh'
    }" :row-class-name="tableRowClassName">
      <el-table-column prop="data" label="日期" width="130" />
      <el-table-column prop="time" label="时间" width="100" />
      <el-table-column prop="address" label="地点" width="100" />
      <el-table-column prop="photo" label="截图" width="110">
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
    data: "2023年4月27日",
    time: "8:20",
    address: "前门",
    photo: require('../img/进校人员1.jpg'),
  },
  {
    data: "2023年4月27日",
    time: "8:34",
    address: "前门",
    photo: require('../img/进校人员2.jpg'),
  },
  {
    data: "2023年4月27日",
    time: "8:54",
    address: "后门",
    photo: require('../img/进校人员3.jpg'),
  },
  {
    data: "2023年4月27日",
    time: "9:01",
    address: "前门",
    photo: require('../img/进校人员4.jpg'),
  },
  {
    data: "2023年4月27日",
    time: "10:21",
    address: "后门",
    photo: require('../img/进校人员5.jpg'),
  },
  {
    data: "2023年4月27日",
    time: "10:45",
    address: "后门",
    photo: require('../img/进校人员6.jpg'),
  },
  {
    data: "2023年4月27日",
    time: "10:55",
    address: "后门",
    photo: require('../img/进校人员7.jpg'),
  },
  {
    data: "2023年4月27日",
    time: "11:34",
    address: "前门",
    photo: require('../img/进校人员3.jpg'),
  },
  {
    data: "2023年4月27日",
    time: "12:54",
    address: "后门",
    photo: require('../img/进校人员6.jpg'),
  },
];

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

}

.box3 {
  position: absolute;
  width: 24vw;
  height: 51vh;
  left: 1vw;
  top: 3vh;
  background-repeat: no-repeat;
}

/*最外层透明*/
:deep(.el-table),
:deep(.el-table__expanded-cell) {
  background-color: transparent;
}

:deep(.el-table th),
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
  --el-table-row-hover-bg-color: rgba(161, 153, 153, 0.219);
}

:deep(.el-table__inner-wrapper::before) {
  left: 0;
  bottom: 0;
  width: 100%;
  height: 0;
  z-index: 3;
}
</style>