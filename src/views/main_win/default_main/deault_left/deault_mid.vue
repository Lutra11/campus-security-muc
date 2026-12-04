<template>
  <div class="cam-container">
    <div class="header">维修统计</div>
    <div class="box">
      <el-table border :data="tableData" style="width: 95%" height="200" :header-cell-style='tableHeaderStyle'
        :cell-style="cellStyle">
        <el-table-column prop="date" label="日期" width="250" />
        <el-table-column prop="address" label="地址" />
      </el-table>
    </div>>
  </div>
</template>
<script  setup>

const tableHeaderStyle = {
  'background': 'sky blue',
  'background-color': 'transparent',
  color: 'white',
}
const cellStyle = ({ row, columnIndex }) => {
  return { color: "white", "font-size": "16px" };
}

const tableData = [
  {
    date: '2023年2月3日-2023年4月5日',
    address: '山上食堂东侧',
  },
  {
    date: '2023年3月3日-2023年4月8日',
    address: '会峰校区食堂翻新',
  },
  {
    date: "2023年9月3日-2024年6月1日",
    address: '逸夫楼南面空地',
  },
  {
    date: "2023年8月3日-2024年4月5日",
    address: '排球场南面空地',
  },
]
</script>

<style scoped lang="less">
.cam-container {
  position: absolute;
  left: 1vw;
  top: 30vh;
  height: 29vh;
  width: 24vw;
  background-color: rgb(255, 214, 160);
  background: rgba(0, 0, 0, 0);
  background-image: url(../img/pleftbox2mid.png);
  background-size: 24vw 29vh;
  position: relative;
}

.header {
  position: absolute;
  height: 4vh;
  color: aliceblue;
  left: 2vw;
  font-size: 2vh;
  line-height: 4vh;


}

.box {
  position: absolute;
  width: 24vw;
  height: 26vh;
  top: 4vh;
  left: 0.5vw;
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
</style>
