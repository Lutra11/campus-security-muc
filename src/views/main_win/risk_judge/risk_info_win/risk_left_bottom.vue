<template>
  <div class="content" @mouseenter="cellMouseEnter" @mouseleave="cellMouseLeave">
    <p style="color:aliceblue; font-size: 24px;text-align: center;" >设备危险</p>
    <el-table ref="table" :data="displayData" style="width: 100%" height="93%" :header-cell-style='tableHeaderStyle'
      :cell-style="cellStyle" :row-style="{ height: '5vh' }">
      <el-table-column prop="data" label="ID" width="50" />
      <el-table-column prop="address" label="地点" width="120" />
      <el-table-column prop="question" label="问题" width="120" />
      <el-table-column label="处理">
        <template v-slot="scope">
          <button class="button" color="#626aef" @click="showPop(scope.row.data)">
            <div class="view">
              <View />
            </div>处理
          </button>
        </template>
      </el-table-column>
      <el-table-column label="查看">
        <template v-slot="scope">
          <button class="button" color="#626aef" @click="showPop(scope.row.data)">
            <div class="view">
              <View />
            </div>查看
          </button>
        </template>
      </el-table-column>
    </el-table>
  </div>
  <transition name="pop_trans">
    <pop v-if="isShow" @showPop="showPop" class="pop">
      <template v-slot:site>
        {{ pop_infor.site }}
      </template>
      <template v-slot:question>
        {{ pop_infor.question }}
      </template>
      <template v-slot:time>
        {{ pop_infor.time }}
      </template>
      <template v-slot:state>
        {{ pop_infor.state }}
      </template>
      <template v-slot:img>
        <img src='../img//kongtiao.jpg' style="width: 17.7vw;height:18vh;">
      </template>
    </pop>
  </transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted, reactive } from 'vue';
import pop from './pop.vue'
import { useStore } from 'vuex'
const store = useStore()

var isShow = ref(false)

function showPop(row) {
  isShow.value = !isShow.value
  if (row != null) {
    pop_infor.site = tableData[row - 1].address
    pop_infor.question = tableData[row - 1].question
    pop_infor.time = tableData[row - 1].time
    pop_infor.state = tableData[row - 1].state
    pop_infor.img = store.state.host + tableData[row - 1].img
  }

}

var pop_infor = reactive({
  site: null,
  question: null,
  time: null,
  state: null,
  img: null
})

const tableData = [
  {
    data: "1",
    address: "逸夫楼4204",
    question: "电路老化",
    time: "8月2日",
    state: "未处理",
    img: "/pic/kongtiao.jpg"
  },
  {
    data: "2",
    address: "地信楼411",
    question: "电梯损坏",
    time: "8月1日",
    state: "已解决",
    img: "/pic/dianti.jpg"
  },
  {
    data: "3",
    address: "逸夫楼3305",
    question: "屋檐瓷砖脱落",
    time: "8月1日",
    state: "已受理",
    img: "/pic/duomieti.jpg"
  },
  {
    data: "4",
    address: "文学楼2401",
    question: "墙体裂缝",
    time: "8月2日",
    state: "已经受理",
    img: "/pic/chuanzhen.jpg"
  }, {
    data: "5",
    address: "逸夫楼2201",
    question: "楼梯扶手损坏",
    time: "8月3日",
    state: "已受理",
    img: "/pic/yizi.png"
  },
]

var displayData = ref(tableData.concat(tableData))

const table = ref(null)
const { autoScroll, clearScroll, cellMouseEnter, cellMouseLeave } = useElTableScroll(table, true)

function useElTableScroll(dom, autoScrollFlag) {
  //当前滚动位置，顶部0
  const scrollTop = ref(0)

  //所有内容的总体高度
  const scrollHeight = ref(0)
  //可视部分滚动区域的高度
  const scrollConHeight = ref(0)
  //定时器
  const timer = ref(null)
  //调用 scrollStep 开始滚动，给页面时间来初始化
  const timerout = ref(null)
  //requestAnimationFrame 来实现动画
  //在浏览器的下一次重绘之前继续调用 scrollStep 函数
  var requestAnimationFrame = window.requestAnimationFrame || window.mozRequestAnimationFrame ||
    window.webkitRequestAnimationFrame || window.msRequestAnimationFrame;
  var cancelAnimationFrame = window.cancelAnimationFrame || window.mozCancelAnimationFrame;
  //是否自动滚动
  const autoScroll = () => {
    if (!autoScrollFlag) {
      return false
    }

    timerout.value = setTimeout(() => {
      scrollConHeight.value = dom.value.$refs.bodyWrapper.clientHeight
      scrollHeight.value = dom.value.$refs.tableBody.clientHeight
      scrollStep()
    }, 0)
  }
  //滚动添加
  function scrollStep() {
    scrollTop.value = scrollTop.value + 0.16

    if (
      scrollTop.value > scrollHeight.value / 2 &&
      scrollHeight.value > 0
    ) {
      //如果滚动到了底部清除 timerout，然后设置一个延迟，重置 scrollTop
      timerout.value && clearTimeout(timerout.value)
      setTimeout(() => {
        scrollTop.value = 0
        dom.value.setScrollTop(scrollTop.value)
        autoScroll()
      }, 0)
    } else {
      //没有到底部
      timer.value = requestAnimationFrame(scrollStep)
    }
    dom.value.setScrollTop(scrollTop.value)
  }
  //清除滚动
  function clearScroll() {
    timer.value && cancelAnimationFrame(timer.value)
    timerout.value && clearTimeout(timerout.value)
  }

  //鼠标进入
  function cellMouseEnter() {
    clearScroll()
  }

  //鼠标移出
  function cellMouseLeave() {
    scrollTop.value = dom.value.$el.querySelector(
      ".el-scrollbar__wrap"
    ).scrollTop
    autoScroll()
  }

  return {
    autoScroll,
    clearScroll,
    cellMouseEnter,
    cellMouseLeave
  }
}

onMounted(() => {
  autoScroll()
})

onUnmounted(() => {
  clearScroll()
})


const tableHeaderStyle = {
  'background': 'sky blue',
  'background-color': 'transparent',
  color: 'white'
}
const cellStyle = ({ row }) => {
  if (row != null) {
    return { color: "white" };
  }
}
</script>

<style scoped lang="less">
.content {
  position: absolute;
  background-image: url(../img/表格框.png);
  background-size:26vw 35vh ;
  width: 26vw;
  height: 35vh;
  left: 0vw;
  top: -72vh;
}

img {
  width: 10vw;
  height: auto;
}
.button {
  position: absolute;
  top: 1vh;
  right: 1.5vw;
  width: 3vw;
  height: 3vh;
  background-color: #7cebff;
  text-align: right;
  border-radius: 10%;
}

.button:hover {
  cursor: pointer;
  background-color: #00a3c0;
}

.view {
  position: absolute;
  width: 0.9vw;
  height: 0.9vw;
}

.pop_trans {
  &-enter-active {
    transition: all 0.5s ease-in-out;
    transform: translateY(-10%);
    opacity: 0.0;
  }

  &-enter-to {
    opacity: 1;
    transform: translateY(0%);
  }

  &-leave-active {
    transition: all 0.5s ease-in-out;
  }

  &-leave-to {
    opacity: 0.0;
    transform: translateY(10%);
  }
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