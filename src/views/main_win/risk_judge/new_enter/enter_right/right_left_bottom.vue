<template>
  <div class="text">长时间未出校人员</div>
  <div class="box2">
    <el-table :data="tableData" style="width: 100%" height="100%" :header-cell-style="tableHeaderStyle"
      :cell-style="cellStyle">
      <el-table-column prop="name" label="姓名" width="85" />
      <el-table-column prop="college" label="学院" width="100" />
      <el-table-column prop="teacher" label="辅导员" width="85" />
      <el-table-column prop="phone" label="电话" width="100" />
      <el-table-column prop="time" label="时长" width="85" />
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
    name: "王鑫",
    college: "食品学院",
    teacher: "徐冬冬",
    phone: "15789678567",
    time: "30天",
  },
  {
    name: "徐力",
    college: "土木学院",
    teacher: "孙立新",
    phone: "17976572976",
    time: "30天",
  },
  {
    name: "郑思思",
    college: "机电学院",
    teacher: "孙讯",
    phone: "13876785643",
    time: "40天",
  },
  {
    name: "朱德茂",
    college: "食品学院",
    teacher: "徐冬冬",
    phone: "15789678567",
    time: "50天",
  },
  {
    name: "王婧",
    college: "地信学院",
    teacher: "王伟",
    phone: "19856745345",
    time: "35天",
  },
  {
    name: "张立",
    college: "食品学院",
    teacher: "徐冬冬",
    phone: "15789678567",
    time: "40天",
  },
  {
    name: "周夏",
    college: "体育学院",
    teacher: "王虎",
    phone: "16576983487",
    time: "35天",
  },

];
const tableHeaderStyle = {
  background: "sky blue",
  "background-color": "transparent",
  color: "white"
};

const cellStyle = ({ row, columnIndex }) => {
  if (row.name != null && columnIndex === 0) {
    return { color: "white" };
  } else if (row.college != null && columnIndex === 1) {
    return { color: "white" };
  } else if (row.teacher != null && columnIndex === 2) {
    return { color: "white" };
  } else if (row.phone != null && columnIndex === 3) {
    return { color: "white" };
  } else if (row.time != null && columnIndex === 4) {
    return { color: "white" };
  }
};
</script>
<style scoped lang="less">
.text {
  position: absolute;
  color: rgb(0, 187, 255);
  font-size: 2vh;
  left: 2vw;
  top: 1vh;
}

.box2 {
  position: absolute;
  width: 23vw;
  height: 22vh;
  left: 0.5vw;
  top: 4vh;
  border-top: 1px solid white;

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