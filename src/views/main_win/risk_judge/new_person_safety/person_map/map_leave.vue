<template>
  <div>
    <div ref="basicMapbox" class="map"></div>
    <div class="check_date_box_position">
      <span class="begin_time" v-show="slider_show">
        <div class="select_week_title_text">
          选择教学周&emsp;&emsp;&emsp;选择星期
        </div>
        <select v-model="select_week_value" class="select_week_style">
          <option
            style="color: rgba(240, 248, 255, 0.822)"
            selected
            hidden
            disabled
            value=""
          >
            本周
          </option>
          <option
            v-for="item in select_week"
            :key="item"
            :label="item"
            :value="item"
          />
        </select>
      </span>
      <span class="slider-demo-block" v-show="slider_show">
        <el-slider
          v-model="slider_value"
          show-stops
          :marks="marks"
          :format-tooltip="timestepToolTip"
          :step="1"
          :max="7"
        />
      </span>
    </div>

    <div class="box">
      <div class="title">图例</div>
      <div style="position: absolute; left: 0vw">
        <div class="group_one">
          <span class="card"></span>
          <span class="card_text">实习离校</span>
        </div>
        <div class="group_two">
          <span class="card"></span>
          <span class="card_text">病假离校</span>
        </div>
        <div class="group_three">
          <span class="card"></span>
          <span class="card_text">事假离校</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from "vue";
import {
  add_chzu,
  init_map,
  map,
  mapboxgl,
  destroy_map,
} from "@/utils/add_capmus_feature";

const basicMapbox = ref(null); //地图容器

const select_week = [
  "第一周",
  "第二周",
  "第三周",
  "第四周",
  "第五周",
  "第六周",
  "本周",
];
var select_week_value = ref("");

// 滑块 tooltip 设置
const toolmsg = [
  "滑动",
  "星期一",
  "星期二",
  "星期三",
  "星期四",
  "星期五",
  "星期六",
  "星期日",
];
function timestepToolTip(index) {
  return toolmsg[index];
}

var slider_show = ref(true);
var slider_value = ref(1);
watch(
  () => slider_value.value,
  () => {
    updata_dorm(slider_value.value);
  }
);

var now_day = null; //记录现在的宿舍天数
function updata_dorm(index) {

}

async function add_feature() {
  //加载宿舍晚打卡数据
  map.on("load", () => {
    //实习离校
    map.addSource("practice_leave_source", {
      type: "geojson",
      data: require("@/assets/geojson/leaveSchool/实习离校.json"),
    });

    map.addLayer({
      id: "practice_leave",
      type: "circle",
      source: "practice_leave_source",
      paint: {
        "circle-radius": [
          "interpolate",
          ["linear"],
          ["zoom"],
          5,
          ["case", ["boolean", ["feature-state", "hover"], false], 6, 3],
          15,
          ["case", ["boolean", ["feature-state", "hover"], false], 16, 14],
        ],
        "circle-stroke-width": [
          "interpolate",
          ["linear"],
          ["zoom"],
          5,
          1,
          15,
          4,
        ],
        "circle-color": "#8CF2CD",
        "circle-stroke-color": "white",
      },
    });

    //病假离校
    map.addSource("sick_leave_source", {
      type: "geojson",
      data: require("@/assets/geojson/leaveSchool/病假离校.json"),
    });

    map.addLayer({
      id: "sick_leave",
      type: "circle",
      source: "sick_leave_source",
      paint: {
        "circle-radius": [
          "interpolate",
          ["linear"],
          ["zoom"],
          5,
          ["case", ["boolean", ["feature-state", "hover"], false], 6, 3],
          15,
          ["case", ["boolean", ["feature-state", "hover"], false], 16, 14],
        ],
        "circle-stroke-width": [
          "interpolate",
          ["linear"],
          ["zoom"],
          5,
          1,
          15,
          4,
        ],
        "circle-color": "#FF0000",
        "circle-stroke-color": "white",
      },
    });
    //事假离校
    map.addSource("leave_absence_source", {
      type: "geojson",
      data: require("@/assets/geojson/leaveSchool/事假离校.json"),
    });

    map.addLayer({
      id: "leave_absence",
      type: "circle",
      source: "leave_absence_source",
      paint: {
        "circle-radius": [
          "interpolate",
          ["linear"],
          ["zoom"],
          5,
          ["case", ["boolean", ["feature-state", "hover"], false], 6, 3],
          15,
          ["case", ["boolean", ["feature-state", "hover"], false], 16, 14],
        ],
        "circle-stroke-width": [
          "interpolate",
          ["linear"],
          ["zoom"],
          5,
          1,
          15,
          4,
        ],
        "circle-color": "#9A8CF2",
        "circle-stroke-color": "white",
      },
    });
    var hoveredPolygonId_sick = null;
    map.on("mousemove", "sick_leave", (e) => {
      if (e.features.length > 0) {
        if (hoveredPolygonId_sick !== null) {
          map.setFeatureState(
            { source: "sick_leave_source", id: hoveredPolygonId_sick },
            { hover: false }
          );
        }
        hoveredPolygonId_sick = e.features[0].id;
        map.setFeatureState(
          { source: "sick_leave_source", id: hoveredPolygonId_sick },
          { hover: true }
        );
      }
    });

    map.on("mouseleave", "sick_leave", () => {
      if (hoveredPolygonId_sick !== null) {
        map.setFeatureState(
          { source: "sick_leave_source", id: hoveredPolygonId_sick },
          { hover: false }
        );
      }
      hoveredPolygonId_sick = null;
    });

    var hoveredPolygonId_absence = null;
    map.on("mousemove", "leave_absence", (e) => {
      if (e.features.length > 0) {
        if (hoveredPolygonId_absence !== null) {
          map.setFeatureState(
            { source: "leave_absence_source", id: hoveredPolygonId_absence },
            { hover: false }
          );
        }
        hoveredPolygonId_absence = e.features[0].id;
        map.setFeatureState(
          { source: "leave_absence_source", id: hoveredPolygonId_absence },
          { hover: true }
        );
      }
    });

    map.on("mouseleave", "leave_absence", () => {
      if (hoveredPolygonId_absence !== null) {
        map.setFeatureState(
          { source: "leave_absence_source", id: hoveredPolygonId_absence },
          { hover: false }
        );
      }
      hoveredPolygonId_absence = null;
    });

    var hoveredPolygonId_practice_leave = null;
    map.on("mousemove", "practice_leave", (e) => {
      if (e.features.length > 0) {
        if (hoveredPolygonId_practice_leave !== null) {
          map.setFeatureState(
            {
              source: "practice_leave_source",
              id: hoveredPolygonId_practice_leave,
            },
            { hover: false }
          );
        }
        hoveredPolygonId_practice_leave = e.features[0].id;
        map.setFeatureState(
          {
            source: "practice_leave_source",
            id: hoveredPolygonId_practice_leave,
          },
          { hover: true }
        );
      }
    });

    map.on("mouseleave", "practice_leave", () => {
      if (hoveredPolygonId_practice_leave !== null) {
        map.setFeatureState(
          {
            source: "practice_leave_source",
            id: hoveredPolygonId_practice_leave,
          },
          { hover: false }
        );
      }
      hoveredPolygonId_practice_leave = null;
    });

    const popup = new mapboxgl.Popup({
      closeButton: false,
      closeOnClick: false,
    });

    //弹窗
    map.on(
      "mouseenter",
      ["practice_leave", "sick_leave", "leave_absence"],
      (e) => {
        map.getCanvas().style.cursor = "pointer";
        const coordinates = e.features[0].geometry.coordinates.slice();
        const description = `
                <div>姓名：${e.features[0].properties.name}</div>
                <div>学院：${e.features[0].properties.college}</div>
                <div>电话：${e.features[0].properties.phone}</div>
                <div>辅导员：${e.features[0].properties.teacher}</div>
            `;

        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
          coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
        }

        popup.setLngLat(coordinates).setHTML(description).addTo(map);
      }
    );

    map.on(
      "mouseleave",
      ["practice_leave", "sick_leave", "leave_absence"],
      () => {
        map.getCanvas().style.cursor = "";
        popup.remove();
      }
    );
  });
}

onMounted(() => {
  const map_configuration = {
    container: basicMapbox.value,
    style: "mapbox://styles/1820796799/clmk58ojl01si01qx2m585y2l",
    center: [116, 32],
    zoom: 6,
    bearing: 0, //目标方位角
    pitch: -90,
    projection: "globe", // 为 3D 地球
    antialias: false, //抗锯齿，通过false关闭提升性能
    boxZoom: true,
  };
  init_map(basicMapbox.value, map_configuration);
  add_feature();
});

onBeforeUnmount(() => {
  destroy_map();
});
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
      font-family: "albb";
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

      font-family: "ziku";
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
  :deep(
      .slider-demo-block .el-slider__runway,
      .slider-demo-block .el-slider__bar
    ) {
    background-color: #005bb1;
  }
}

.box {
  position: absolute;
  bottom: 1vh;
  right: 24.5vw;
  width: 9vw;
  height: 20vh;
  background: rgba(9, 28, 63, 0.616);
  animation: animateName 2s forwards;
  .title {
    position: absolute;
    top: 0.5vh;
    width: 9vw;
    height: 3vh;
    background: rgba(255, 255, 255, 0);

    font-family: "ziku";
    font-size: 1.2em;
    color: white;
    letter-spacing: 3px;
    text-align: center;
    line-height: 3vh;
  }
  .group_one {
    position: absolute;
    top: 5vh;
    width: 12vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);
    .card {
      position: absolute;
      left: 1.5vw;
      top: 1vh;
      width: 1vw;
      height: 2vh;
      background: #5be2db;
      border-radius: 10px;
    }
    .card_text {
      position: absolute;
      left: 3vw;
      width: 4vw;
      font-family: "ziku";
      font-size: 1em;
      color: white;
      letter-spacing: 1px;
      text-align: center;
      line-height: 4vh;
    }
  }
  .group_two {
    position: absolute;
    top: 8.5vh;
    width: 12vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);
    .card {
      position: absolute;
      left: 1.5vw;
      top: 1vh;
      width: 1vw;
      height: 2vh;
      background: #883330;
      border-radius: 10px;
    }
    .card_text {
      position: absolute;
      left: 3vw;
      width: 4vw;
      font-family: "ziku";
      font-size: 1em;
      color: white;
      letter-spacing: 1px;
      text-align: center;
      line-height: 4vh;
    }
  }
  .group_three {
    position: absolute;
    top: 12vh;
    width: 12vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);
    .card {
      position: absolute;
      left: 1.5vw;
      top: 1vh;
      width: 1vw;
      height: 2vh;
      background: #7388c5;
      border-radius: 10px;
    }
    .card_text {
      position: absolute;
      left: 3vw;
      width: 4vw;
      font-family: "ziku";
      font-size: 1em;
      color: white;
      letter-spacing: 1px;
      text-align: center;
      line-height: 4vh;
    }
  }
}
@keyframes animateName {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>