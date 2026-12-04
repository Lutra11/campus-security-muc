<template>
  <div class="title">宿舍晚打卡人员统计表</div>

  <el-select v-model="college" filterable placeholder="院系" style="width: 170px;" :popper-append-to-body="false"
    @change="Change()">
    <el-option v-for="item in colleges" :key="item" :label="item" :value="item" />
  </el-select>
  <el-select v-model="_class" filterable placeholder="班级" style="width: 100px;" @change="Change()">
    <el-option v-for="item in classes" :key="item" :label="item" :value="item" />
  </el-select>
  <div class="data">
    <el-date-picker popper-class="elDatePicker" v-model="selectedDate" type="date" placeholder="选择日期" @change="Change()"
      style="width: 170px;"></el-date-picker>'
  </div>

  <div class="table">
    <el-table :data="tableData" style="width: 100%" height="750" :header-cell-style='tableHeaderStyle'
      :row-style="{ height: '6vh' }" :cell-style="cellStyle" :row-class-name="tableRowClassName">
      <el-table-column label="学号" prop="date" width="110" align="center" />
      <el-table-column label="姓名" prop="name" width="70" align="center" />
      <el-table-column label="宿舍" prop="dormitory" width="70" align="center" />
      <el-table-column label="电话" prop="state" width="120" align="center" />
      <el-table-column label="是否请假" prop="vacation" width="70" align="center" />
      <el-table-column label="图片">
        <template #default="scope">
          <el-image style="width: 50px; height: 62px" :src="scope.row.photo" alt="" :fit="fill"></el-image>
        </template>
      </el-table-column>
      <template v-slot:empty>
        <p style="font-size: 1.2em;color:aliceblue;">请选择班级和时间</p>
      </template>
    </el-table>
  </div>
</template>
<script setup>
import { ref } from 'vue'
//选择的学院
const college = ref('')
//选择班级
const _class = ref('')
//选择的日期
const selectedDate = ref(null);

function Change() {
  if (college.value != '' && _class.value != '' && selectedDate.value != null) {
    tableData.value = [
      {
        date: '2021210783',
        name: "李国",
        dormitory: '4#',
        state: '15678734932',
        vacation: '未请假',
        photo: require('@/assets/pic/student/OIP-C (18).jpg'),
      },
      {
        date: '2020203212',
        name: "张伟",
        dormitory: '2#',
        state: '15678989324',
        vacation: '请假',
        photo: require('@/assets/pic/student/人员1.jpg'),
      },
      {
        date: '2023230076',
        name: "李国涛",
        dormitory: '6#',
        state: '15613734932',
        vacation: '未请假',
        photo: require('@/assets/pic/student/人员3.jpg'),
      },
      {
        date: '2019190076',
        name: "李青",
        dormitory: '4#',
        state: '14678434693',
        vacation: '未请假',
        photo: require('@/assets/pic/student/人员5.jpg'),
      },
      {
        date: '2021215436',
        name: "张国泰",
        dormitory: '4#',
        state: '15628733942',
        vacation: '请假',
        photo: require('@/assets/pic/student/OIP-C (2).jpg'),
      },
      {
        date: '2023230098',
        name: "郑海",
        dormitory: '8#',
        state: '15648434942',
        vacation: '未请假',
        photo: require('@/assets/pic/student/人员10.jpg'),
      },

    ]
  }
}

const colleges = [
  '地理信息与旅游学院',
  '计算机与信息工程学院',
  '机械与电气工程学院',
  '材料与化学工程学院',
  '生物与食品工程学院',
  "土木与建筑工程学院",
  "数学与金融学院",
  "经济与管理学院",
  "文学与传媒学院",
  "外国语学院",
  "体育学院"
]

const classes = ['201', '202', '203', '211', '212', '213',
  '221', '222', '223', '231', '232', '233']

const tableData = ref(null)


const tableHeaderStyle = {
  'background': 'sky blue',
  'background-color': '#00000000',
  color: 'white',
  fontSize: '1.6vh',
  fontWeight: '600',
}

const tableRowClassName = ({ row, rowIndex }) => {
  if (rowIndex % 2 == 0) {
    return "warn-row";
  } else {
    return "warning-row";
  }
}
</script>

<style scoped lang="less">
.data {
  display: inline-block;

  :deep(.el-input__inner ){
    color: rgb(255, 255, 255);
    background-color: transparent !important;
  }

  :deep(.el-input__icon ){
    color: aliceblue;
    line-height: 30px;
  }

}

// 修改下拉菜单背景颜色
.bottom {
  position: absolute;
  width: 27vw;
  height: 5vh;
  top: 84vh;
}

.button {
  position: absolute;
  top: 1.5vh;
  right: 1vw;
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

.delete {
  position: absolute;
  top: 0.5vh;
  width: 1.2vw;
  height: 1.2vw;
  //   background-color: #005d9f;
}

:deep(.el-input__wrapper) {
  background-color: rgba(52, 52, 209, 0.178);
}

button {
  background-color: #0583b44e;
  color: #ffffff;
  font-size: 1.5vh;
  cursor: pointer;
  border-radius: 3px;
  transition: all 0.3s;
}

.title {
  width: 26.6vw;
  height: 4.6vh;
  margin-left: 0.2vw;
  margin-top: 0.4vh;
  font-size: 2.3vh;
  text-align: center;
  color: aliceblue;
  line-height: 5vh;
  background-color: #102f68;
}

.table {
  width: 27vw;
  height: 82vh;
}

///修改初始状态
:deep(input::-webkit-input-placeholder) {
  color: rgb(255, 255, 255);
}

//修改选中状态
:deep(.el-select),
:deep(.el-input),
:deep(.el-input__inner) {
  background-color: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  text-align: left;
  border-radius: 4px;
}

//option选项 最外层
:deep(.el-select-dropdown ){
  border: none !important;
  background-color: rgba(0, 0, 0, 0) !important;
  z-index: 9999;
}

// option选项 文字样式
:deep(.el-select-dropdown__item ){
  color: rgb(0, 0, 0) !important;
  background-color: #00000000;
  z-index: 9999;
}

//选中之后文字样式
:deep(.el-select-dropdown__item.selected span ){
  color: rgba(255, 1, 1, 0.8) !important;
  z-index: 9999;
}

// 移入option选项 样式调整
:deep(.el-select-dropdown__item.hover ){
  background-color: rgba(0, 31, 133, 0.295);
  color: rgba(255, 255, 255, 0.8) !important;
  z-index: 9999;
}



:deep(.el-scrollbar__view),
:deep(.el-select-dropdown__list) {
  color: rgb(197, 11, 11);
}

/*最外层透明*/
:deep(.el-table),
:deep(.el-table__expanded-cell) {
  background-color: transparent;
}

/* 表格内背景颜色 */
:deep(.el-table th),
:deep(.el-table tr),
:deep(.el-table td ){
  background-color: transparent;
  border: none;
  height: 4vh;
  color: #ffffff;
  font-size: 1.5vh;
  font-weight: 800;
  font-family: Source Han Sans CN Normal, Source Han Sans CN Normal-Normal;
  font-weight: Normal;
}

//去除表格内的线
:deep(table th),
:deep(table td ){
  border-bottom: 0.1vh solid #ffffff !important;
}

.el-table {
  --el-table-row-hover-bg-color: rgb(87, 85, 85);
}

//修改表格头部高度
:deep(.el-table__header tr),
:deep(.el-table__header th) {
  padding: 0;
  height: 5vh;
  font-size: 2vh;
  background-color: #005d9f70;
}


// :deep(table th),
:deep(table td) {

  border-bottom: none !important;
}

:deep(.el-table .warning-row) {

  background-color: #8787991a;
}

// :deep(.el-table .warn-row) {
//   background-color: #356f999a;
// }

:deep(.el-table__inner-wrapper::before) {
  left: 0;
  bottom: 0;
  width: 100%;
  height: 0;
}

.el-table {
  --el-table-row-hover-bg-color: rgb(87, 85, 85);
}

//去除底部线
:deep(.el-table__inner-wrapper::before) {
  left: 0;
  bottom: 0;
  width: 100%;
  height: 0;
}

:deep(.el-input__wrapper) {
  background-color: #77616100;
}
</style>