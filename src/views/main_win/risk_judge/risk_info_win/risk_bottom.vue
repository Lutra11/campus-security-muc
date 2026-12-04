<script setup>
import { useRoute, useRouter } from "vue-router"
import { ref, onMounted, onUnmounted } from 'vue';
import loading from '@/components/loading.vue'
const router = useRouter()
var img = [
  "http://127.0.0.1:8101/risk_pic/huo.jpg",
  "http://127.0.0.1:8101/risk_pic/huo.jpg",
  "http://127.0.0.1:8101/risk_pic/tiedao.jpg",
  "http://127.0.0.1:8101/risk_pic/dajia.jpg",
  "http://127.0.0.1:8101/risk_pic/shuibian.jpg",
  "http://127.0.0.1:8101/risk_pic/yanwu.jpg",
  "http://127.0.0.1:8101/risk_pic/louding.jpg",
  "http://127.0.0.1:8101/risk_pic/xiaofangshuan.jpg",
  "http://127.0.0.1:8101/risk_pic/miehuoqi.jpg",
  "http://127.0.0.1:8101/risk_pic/fanyue.jpg",
  "http://127.0.0.1:8101/risk_pic/jiansudai.jpg",
  "http://127.0.0.1:8101/risk_pic/xiangzhuang.jpg",
]

const tableData = [
  {
    date: "1",
    name: "财产危险",
    state: "明火",
    time: "2023.3.23",
    address: "东区",
    zip1: "文学楼",
    zip2: "61%",
    do: "未处理",
    dates: "22:54:25"
  },
  {
    date: "2",
    name: "人员危险",
    state: "跌倒",
    time: "2023.3.23",
    address: "东区",
    zip1: "4栋宿舍楼",
    zip2: "59%",
    do: "未处理",
    dates: "22:01:11"
  },
  {
    date: "3",
    name: "人员危险",
    state: "打架斗殴",
    time: "2023.3.23",
    address: "西区",
    zip1: "知行桥",
    zip2: "67%",
    do: "忽略",
    dates: "21:14:45"
  },
  {
    date: "4",
    name: "人员危险",
    state: "湖边停留",
    time: "2023.3.23",
    address: "西区",
    zip1: "会峰湖",
    zip2: "88%",
    do: "忽略",
    dates: "17:45:45"
  },
  {
    date: "5",
    name: "资产危险",
    state: "烟雾",
    time: "2023.3.23",
    address: "东区",
    zip1: "电气楼",
    zip2: "45%",
    do: "正在处理",
    dates: "14:25:01"
  },
  {
    date: "6",
    name: "人员危险",
    state: "楼顶徘徊",
    time: "2023.3.23",
    address: "西区",
    zip1: "逸夫楼",
    zip2: "66%",
    do: "正在处理",
    dates: "11:45:32"
  },
  {
    date: "7",
    name: "资产危险",
    state: "消防栓故障",
    time: "2023.3.23",
    address: "东区",
    zip1: "操场旁边",
    zip2: "89%",
    do: "已处理",
    dates: "10:59:11"
  },
  {
    date: "8",
    name: "资产危险",
    state: "灭火器故障",
    time: "2023.3.23",
    address: "西区",
    zip1: "地信楼",
    zip2: "95%",
    do: "已处理",
    dates: "10:11:35"
  },
  {
    date: "9",
    name: "人员危险",
    state: "翻越栏杆",
    time: "2023.3.23",
    address: "西区",
    zip1: "逸夫楼旁",
    zip2: "75%",
    do: "已处理",
    dates: "9:17:28"
  },
  {
    date: "10",
    name: "资产危险",
    state: "减速带损坏",
    time: "2023.3.23",
    address: "西区",
    zip1: "知行桥",
    zip2: "65%",
    do: "已经处理",
    dates: "8:39:18"
  },
  {
    date: "11",
    name: "人员危险",
    state: "电瓶车相撞",
    time: "2023.3.23",
    address: "西区",
    zip1: "知行桥",
    zip2: "85%",
    do: "已处理",
    dates: "7:05:11"
  },
];

var displayData = ref(tableData.concat(tableData))

function dispose(row) {
  router.push({
    path: '/home/personnel',
    query: {
      id: row
    }
  })
}

function ignore(row) {
  displayData.value = displayData.value.filter(item => item.date !== row);
}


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
    scrollTop.value = scrollTop.value + 0.19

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
  color: 'white',
}

const cellStyle = ({ row, columnIndex }) => {
  if (row.name != null && columnIndex === 0) {
    return { color: "white" };
  }
  else if (row.name != null && columnIndex === 1) {
    return { color: "white" };
  } else if (row.state != null && columnIndex === 2) {
    return { color: "white" };
  } else if (row.time != null && columnIndex === 3) {
    return { color: "white" };
  } else if (row.address != null && columnIndex === 4) {
    return { color: "white" };
  } else if (row.zip1 != null && columnIndex === 5) {
    return { color: "white" };
  } else if (row.zip2 != null && columnIndex === 6) {
    return { color: "white" };
  } else if (row.zip2 != null && columnIndex === 7) {
    return { color: "white" };
  } else if (row.zip2 != null && columnIndex === 8) {
    return { color: "white" };
  }

}
</script>

<template>
  <div class="box" @mouseenter="cellMouseEnter" @mouseleave="cellMouseLeave">
    <el-table ref="table" :data="displayData" style="width: 100%" height="100%" :header-cell-style='tableHeaderStyle'
      :cell-style="cellStyle">
      <el-table-column prop="date" label="ID" width="50" />
      <el-table-column prop="name" label="大类" width="90" />
      <el-table-column prop="state" label="细分" width="100" />
      <el-table-column prop="time" label="日期" width="100" />
      <el-table-column prop="dates" label="时间" width="100" />
      <el-table-column prop="address" label="区域" width="70" />
      <el-table-column prop="zip1" label="地点" width="100" />
      <el-table-column prop="zip2" label="预测置信度" width="100" />
      <el-table-column prop="do" label="状态" width="90" />
      <el-table-column label="操作">
        <template v-slot="scope">
          <div style="overflow: hidden; display: inline;">
            <el-popover placement="top" :width="325">
              <img :src="img[scope.row.date]" width="300">
              <template #reference>
                <button class="button1" @click="apponit">图片</button>
              </template>
            </el-popover>
          </div>
          <button class="button2" color="#3d62db" @click="dispose(scope.row.date)">处理</button>
          <button class="button3" color="#45b3db" @click="ignore(scope.row.date)">忽略</button>
        </template>
      </el-table-column>
      <template v-slot:empty>
        <loading></loading>
      </template>
    </el-table>
  </div>
</template>

<style scoped lang="less">
.box {
  position: absolute;
  width: 55vw;
  height: 30vh;
  background-image: url(../img/bg_box5.png);
  background-size: 55vw 29vh;
  background-repeat: no-repeat;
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

button {
  width: 3.5vw;
  height: 2.8vh;
  margin-left: 0.5vw;
  // border-radius: 10%;
  cursor: pointer;
  font-size: 1.5vh;
}

.button1 {
  background-color: #fac858;
  box-shadow: 0 0 10px #fff3d860 inset, 0 0 30px rgb(0, 153, 184);
}

.button2 {
  background-color: #91cc75;
  // box-shadow: 10px 10px 99px 6px rgba(185, 231, 105, 1);
}

.button3 {
  background-color: #5470c6;
}

.button1:hover {
  background-color: #c48600;
}

.button2:hover {
  background-color: #35a700;
}

.button3:hover {
  background-color: #1641c2;
}

:deep(.el-table__inner-wrapper::before) {
  left: 0;
  bottom: 0;
  width: 100%;
  height: 0;
}
</style>