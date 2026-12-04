<template>
  <div class="title">进校人员</div>
  <div class="box1">
    <el-table
      :data="tableData"
      style="width: 100%"
      height="100%"
      :header-cell-style="{
                color: '#fff',
                background: '#0a3370',
                fontWeight: '600',
                fontSize: '1.6vh'
            }"
      :cell-style="cellStyle"
    >
      <el-table-column prop="time" label="日期" width="150" />
      <el-table-column prop="date" label="时间" width="150" />
      <el-table-column prop="name" label="姓名" width="150" />
      <el-table-column prop="state" label="学号" width="150" />
      <el-table-column prop="address" label="所属" width="150" />
      <el-table-column prop="photo" label="头像" width="150">
        <template #default="scope">
          <el-image
            style="width: 60px; height: 70px"
            :src="scope.row.photo"
            alt=""
            :fit="fill"
          ></el-image>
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
    date: "8:34",
    name: "张家舍",
    state: "2021212213",
    address: "食品安全",
    photo: require("../img/人员1.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "9:12",
    name: "王武",
    state: "20222207",
    address: "物联网",
    photo: require("../img/人员2.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "9:23",
    name: "赵六",
    state: "2022220032",
    address: "生物制药",
    photo: require("../img/人员3.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "9:26",
    name: "李静",
    state: "2020200034",
    address: "地理科学",
    photo: require("../img/人员4.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "9:43",
    name: "谢军",
    state: "2021210076",
    address: "地理信息科学",
    photo: require("../img/人员5.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "10:02",
    name: "袁柳",
    state: "2021210343",
    address: "金融管理",
    photo: require("../img/人员6.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "10:12",
    name: "朱茂哥",
    state: "2019192023",
    address: "旅游管理",
    photo: require("../img/人员7.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "10:19",
    name: "张玖",
    state: "2021210037",
    address: "土木工程",
    photo: require("../img/人员8.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "10:54",
    name: "徐进",
    state: "20212110100",
    address: "计算机科学",
    photo: require("../img/人员9.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "11:01",
    name: "周虎",
    state: "2022220021",
    address: "地理科学",
    photo: require("../img/人员10.jpg"),
  },
  {
    time: "2023年4月27日",
    date: "11:19",
    name: "郭静",
    state: "2020200034",
    address: "土木工程",
    photo: require("../img/人员11.jpg"),
  },
];
const tableHeaderStyle = {
  background: "sky blue",
  "background-color": "transparent",
  color: "white",
};

const cellStyle = ({ row, columnIndex }) => {
  if (row.name != null && columnIndex === 0) {
    return { color: "white" };
  } else if (row.name != null && columnIndex === 1) {
    return { color: "white" };
  } else if (row.state != null && columnIndex === 2) {
    return { color: "white" };
  } else if (row.address != null && columnIndex === 3) {
    return { color: "white" };
  } else if (row.photo != null && columnIndex === 4) {
    return { color: "white" };
  }
};
</script>
  <style scoped lang="less">

.title{position: absolute;
color: aliceblue;
font-size: 2vh;
left: 2vw;
top: 0.5vh;}

.box1 {
  position: absolute;
  width: 48.5vw;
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