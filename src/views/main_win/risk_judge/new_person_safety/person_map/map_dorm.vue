<template>
  <div>
    <div ref="basicMapbox" class="map"></div>

    <div class="check_date_box_position">

      <span class="begin_time" v-show="slider_show">
        <div class="select_week_title_text">选择教学周&emsp;&emsp;&emsp;选择星期</div>
        <select v-model="select_week_value" class="select_week_style">
          <option style="color: rgba(240, 248, 255, 0.822);" selected hidden disabled value="">本周</option>
          <option v-for="item in select_week" :key="item" :label="item" :value="item" />
        </select>
      </span>
      <span class="slider-demo-block" v-show="slider_show">
        <el-slider v-model="slider_value" show-stops :marks="marks" :format-tooltip="timestepToolTip" :step="1"
          :max="7" />
      </span>
    </div>

  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { add_chzu, init_map, map, destroy_map } from '@/utils/add_capmus_feature'

const select_week = [
  '第一周',
  '第二周',
  '第三周',
  '第四周',
  '第五周',
  '第六周',
  '本周',
]
var select_week_value = ref('')

// 滑块 tooltip 设置
const toolmsg = ['滑动', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日']
function timestepToolTip(index) {
  return toolmsg[index]
}


const basicMapbox = ref(null) //地图容器
async function add_feature() {
  // 日期数据改为选择后再从 public 目录请求，避免进入页面就下载七天数据。
  return Promise.resolve()
}

function ensureDormSource(i) {
  const sourceId = `dorm_day${i}_source`
  if (!map.getSource(sourceId)) {
    map.addSource(sourceId, {
      type: 'geojson',
      data: `${process.env.BASE_URL}geojson/dorm/dorm_day${i}.json`,
      cluster: true,
      clusterMaxZoom: 18,
      clusterRadius: 35
    });
  }
}

function add_dorm(i) {
  ensureDormSource(i)
  //加载宿舍晚打卡图层
  map.addLayer({
    id: `dorm_day${i}`,
    type: 'circle',
    source: `dorm_day${i}_source`,
    // filter: ['has', 'point_count'],
    paint: {
      'circle-radius': [
        'interpolate',
        ['linear'],
        ['get', 'point_count'],
        50, 6,
        150, 15,
        1200, 35
      ],
      'circle-stroke-width': [
        'interpolate', ['linear'], ['zoom'],
        16, 4,
        18, 0
      ],
      'circle-color': [
        'step',
        ['get', 'point_count'],
        '#E4F28C',
        50, '#F28CB1',
        350, '#9A8CF2',
        1000, '#8CF2CD'
      ],
      'circle-stroke-color': 'white'
    }
  });

  //聚类图标签
  map.addLayer({
    id: `cluster-count${i}`,
    type: 'symbol',
    source: `dorm_day${i}_source`,
    filter: ['has', 'point_count'],
    layout: {
      'text-field': ['get', 'point_count_abbreviated'],
      'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Bold'],
      'text-size': 12
    }
  });
  // map.addLayer({
  //   'id': `dorm_day${i}`,
  //   'type': 'circle',
  //   'source': `dorm_day${i}_source`,
  //   'paint': {
  //     'circle-radius': [
  //       'interpolate', ['linear'], ['zoom'],
  //       15, 2,
  //       17, 4
  //     ],
  //     'circle-stroke-width': [
  //       'interpolate', ['linear'], ['zoom'],
  //       15, 0,
  //       17, 2
  //     ],
  //     'circle-color': [
  //       'interpolate', ['linear'], ['zoom'],
  //       14, ['to-color', "#E7D2CC"],
  //       16, ['to-color', "#ff0000"]
  //     ],
  //     'circle-stroke-color': 'white'
  //   }
  // });
}


function remove_dorm(i) {
  map.removeLayer(`dorm_day${i}`)
  map.removeLayer(`cluster-count${i}`)
}


var slider_show = ref(true)
var slider_value = ref(0)
watch(
  () => slider_value.value,
  () => {
    updata_dorm(slider_value.value);
  }
);

var now_day = null //记录现在的宿舍天数
function updata_dorm(index) {
  if (index != 0) {
    if (now_day != null) {
      remove_dorm(now_day)
    }
    now_day = index
    add_dorm(index)
  }
}

onMounted(() => {
  init_map(basicMapbox.value)
  add_chzu();
  add_feature();
});

onBeforeUnmount(() => { destroy_map() });
</script>


<style scoped lang="scss">
.map {
  position: relative;
  width: 100vw;
  height: 93vh;
}

:deep(.mapboxgl-ctrl-attrib-inner),
:deep(.mapboxgl-ctrl-logo) {
  display: none;
}

.check_date_box_position {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 0vh;
  width: 30vw;
  height: 10vh;
  background: rgba(255, 255, 255, 0);

  .begin_time {

    // position: absolute;
    // left: 30vw;
    // bottom: 22px;
    .select_week_title_text {
      position: absolute;
      left: 0.2vw;
      top: -3vh;
      width: 15vw;
      font-family: 'albb';
      font-size: 1em;
      color: rgb(255, 255, 255);
      font-weight: 600;
      letter-spacing: 1.5px;
    }

    .select_week_style {
      // position: absolute;
      // top: 0vh;
      // left: 0vw;
      margin-right: 10px;

      background-color: transparent;
      /* 设置背景为透明 */
      border: 2px solid rgba(43, 135, 158, 0.7);
      /* 设置黑色边框 */
      color: rgb(255, 255, 255);
      /* 设置字体颜色为白色 */
      padding: 2px 8px;
      /* 一些内边距以增加可读性和美观性 */
      font-size: 0.8em;
      /* 字体大小，可以根据需要调整 */
      cursor: pointer;
      /* 更改鼠标样式为手指，表明这是一个可点击的元素 */

      font-family: 'ziku';
      letter-spacing: 1px;

      border-radius: 5px;
      width: 5vw;
      height: 3vh;

      option {
        background-color: none;
        /* 设置背景色为黑色 */
        color: rgb(82, 82, 82);
        /* 设置文本颜色为白色 */
        // padding: 5px;
        /* 添加一些内边距 */
      }
    }

    .select_week_style:focus {
      outline: none;
      // 去掉点击的阴影
    }

  }


  .slider-demo-block {
    // position: absolute;
    width: 24vw;
    position: absolute;
    align-items: center;
    // left: 35vw;
    // bottom: 20px;
  }

  .slider-demo-block .el-slider {
    margin-top: 0;
    margin-left: 12px;
  }

  /** 修改滑块样式 **/
  :deep(.slider-demo-block .el-slider__button) {
    width: 20px;
    height: 20px;
    background-color: #599ff088;
    border-color: rgba(255, 240, 240, 0.25);
  }

  /** 修改滑动条部分样式 **/
  :deep(.slider-demo-block .el-slider__runway,
    .slider-demo-block .el-slider__bar) {
    background-color: #005bb1;
  }

}
</style>
