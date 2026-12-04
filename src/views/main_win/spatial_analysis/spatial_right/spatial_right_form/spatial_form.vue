<template >
  <div class="table" @mouseenter="cellMouseEnter" @mouseleave="cellMouseLeave">
    <el-table ref="table" :data="displayData" height="45vh" :header-cell-style='tableHeaderStyle' :cell-style="cellStyle"
      style="width: 100%">
      <el-table-column prop="date" label="日期" width="100"/>
      <el-table-column prop="name" label="位置" width="90" />
      <el-table-column prop="pop" label="人流量" width="0" />
      <el-table-column prop="top" label="阈值" width="90" />
      <el-table-column label="视频">
        <template v-slot="scope">
          <button class="button" color="#3d62db" @click="video(scope.row.name)">
            <div class="video_icon">
              <VideoPlay />
            </div>视频
          </button>
        </template>
      </el-table-column>
      <template v-slot:empty>
        <loading></loading>
      </template>
    </el-table>
    <div id="video">

      <component :is="components[VIDEO.type]">
        <video class="video" id="v1" controls muted preload="none" width="425"
          style="background-color: rgba(118, 149, 153, 0.712) ;position: relative;top: 3.7vh;left: 0.4vw;">
          <source src="./img/test.mp4" type="video/mp4" />
          <!--
            <source :src="url" type="video/mp4" />
          -->
        </video>
      </component>
      <div class="name_v">{{ name_v }}</div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, onUnmounted } from 'vue'
import blank from '../spatial_right_form/blank.vue';
import form_video from './form_video';
import { useStore } from 'vuex'
import loading from '@/components/loading.vue'
const store = useStore()

var components = { 0: blank, 1: form_video }
const VIDEO = reactive({ type: 1 })
var url_head = store.state.host + "/video/"
var url = store.state.host + "/video/4号宿舍.mp4"
var name_v = ref("4号宿舍")

defineExpose({ monitor_info })
function monitor_info(site) {
  video(site)
  console.log(url);
}

function video(name) {

  name_v.value = name

  url = url_head + name + ".mp4"
  VIDEO.type = 1 - VIDEO.type

  if (VIDEO.type == 0) {
    name_v.value = null
  }
}

const tableHeaderStyle = {
  'background': 'sky blue',
  'background-color': 'transparent'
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
const cellStyle = ({ row, columnIndex }) => {
  if (row.name != null && columnIndex === 0) {
    return { color: "white" };
  } else if (row.date != null && columnIndex === 1) {
    return { color: "white" };
  } else if (row.pop != null && columnIndex === 2) {
    return { color: "white" };
  } else if (row.top != null && columnIndex === 3) {
    return { color: "white" };
  }
}
const tableData = [
  {
    date: "2023-05-03",
    name: '前门',
    pop: 20,
    top: 40
  },
  {
    date: "2023-05-02",
    name: '后门',
    pop: 10,
    top: 40
  },
  {
    date: "2023-05-04",
    name: '山下食堂',
    pop: 40,
    top: 60
  },
  {
    date: "2023-05-01",
    name: '逸夫楼',
    pop: 60,
    top: 100
  },
  {
    date: "2023-05-08",
    name: '4号宿舍',
    pop: 2,
    top: 20
  },
  {
    date: "2023-05-06",
    name: '体育馆',
    pop: 15,
    top: 30
  },
  {
    date: "2023-05-07",
    name: '会峰湖',
    pop: 20,
    top: 15
  },
];

var displayData = ref(tableData.concat(tableData))
</script>

<style scoped lang="less">
#video {
  position: absolute;
  right: 0.5vw;
  bottom: 31vh;
  height: 28.5vh;
  width: 23vw;
  background-image: url(./img/边框.png);
  background-repeat: no-repeat;
  background-size: 23vw 28.5vh;
}

.name_v {
  color: rgb(255, 255, 255);
  font-size: 1.5em;
  top: -26vh;
  position: relative;
  width: auto;
  display: flex;
  justify-content: center;
  background-color: rgba(4, 113, 255, 0.158);
}

.table {
  position: relative;
  float: left;
  width: 24vw;
  height: 20vh;
  color: #fff;
}

.button {
  position: relative;
  width: 3.2vw;
  height: 3.2vh;
  color: #fff;
  background-color: #234acc;
  text-align: right;
  border-radius: 10%;
}

.video_icon {
  position: absolute;
  width: 1vw;
  height: 1vw;
}

.button:hover {
  background-color: #002499;
  cursor: pointer;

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
  --el-table-row-hover-bg-color: rgba(119, 114, 114, 0.582);
}
</style>