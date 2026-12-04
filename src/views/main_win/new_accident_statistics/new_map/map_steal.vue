<script setup>
import { onMounted, onBeforeUnmount, ref, reactive } from "vue";
import {
  add_chzu,
  init_map,
  map,
  mapboxgl,
  destroy_map,
} from "@/utils/add_capmus_feature";

const basicMapbox = ref(null);

onMounted(() => {
  init_map(basicMapbox.value);
  add_chzu();
  add_Source();
});

const layered_coloring = require("@/assets/geojson/analysis/偷窃分区统计.json");
const local_autocorrelation = require("@/assets/geojson/analysis/校园分区.json");

function add_Source() {
  map.on("load", () => {
    map.addSource("layered_coloring", {
      type: "geojson",
      data: layered_coloring,
    });

    map.addSource(`local_autocorrelation`, {
      type: "geojson",
      data: local_autocorrelation,
    });
  });

  //添加鼠标悬浮面高亮
  let hoveredPolygonId = null;
  map.on("mousemove", "layered_coloring", function (e) {
    if (e.features.length > 0) {
      if (hoveredPolygonId !== null) {
        map.setFeatureState(
          { source: "layered_coloring", id: hoveredPolygonId },
          { hover: false }
        );
      }
      hoveredPolygonId = e.features[0].id;
      map.setFeatureState(
        { source: "layered_coloring", id: hoveredPolygonId },
        { hover: true }
      );
    }
  });

  map.on("mouseleave", "layered_coloring", function (e) {
    if (hoveredPolygonId !== null) {
      map.setFeatureState(
        { source: "layered_coloring", id: hoveredPolygonId },
        { hover: false }
      );
    }
    hoveredPolygonId = null;
  });

  //添加鼠标悬浮面高亮
  let hoveredPolygonId_local = null;
  map.on("mousemove", "local_autocorrelation", function (e) {
    if (e.features.length > 0) {
      if (hoveredPolygonId_local !== null) {
        map.setFeatureState(
          { source: "local_autocorrelation", id: hoveredPolygonId_local },
          { hover: false }
        );
      }
      hoveredPolygonId_local = e.features[0].id;
      map.setFeatureState(
        { source: "local_autocorrelation", id: hoveredPolygonId_local },
        { hover: true }
      );
    }
  });

  map.on("mouseleave", "local_autocorrelation", function (e) {
    if (hoveredPolygonId_local !== null) {
      map.setFeatureState(
        { source: "local_autocorrelation", id: hoveredPolygonId_local },
        { hover: false }
      );
    }
    hoveredPolygonId_local = null;
  });
}

//分层设色
function add_layered_coloring() {
  const layered_coloring = map.getLayer("layered_coloring");

  map.removeLayer("layered_coloring");
  map.removeLayer("layered_coloring_line");


  // 学校面图层
  map.addLayer({
    id: "layered_coloring",
    type: "fill",
    source: "layered_coloring",
    layout: {},
    paint: {
      "fill-color": [
        "step",
        ["get", "事故"],
        "#ffff80",
        3,
        "#fcdd5d",
        5,
        "#f7ba3e",
        8,
        "#d68522",
        10,
        "#9e4410",
        12,
        "#6b0601",
      ],
      "fill-opacity": [
        "case",
        ["boolean", ["feature-state", "hover"], false],
        1,
        0.8,
      ],
    },
  });

  map.addLayer({
    id: "layered_coloring_line",
    type: "line",
    source: "layered_coloring",
    layout: {},
    paint: {
      "line-color": "#A0AFB7",
      "line-width": 2,
    },
  });
}

//局部自相关
function add_local_autocorrelation() {
  const local_autocorrelation = map.getLayer("local_autocorrelation");

  map.removeLayer("local_autocorrelation");
  map.removeLayer("layered_coloring_line");

  map.addLayer({
    id: "local_autocorrelation",
    type: "fill",
    source: "local_autocorrelation",
    layout: {},
    paint: {
      "fill-color": [
        "match",
        ["get", "name"],
        "蔚蓝湖",
        "#1b53e0",
        "2A宿舍楼",
        "#f0b8b1",
        "2、4号宿舍楼",
        "#f0b8b1",
        "3号停车场",
        "#f0b8b1",
        "9、10号宿舍",
        "#f0b8b1",
        "知行篮球场",
        "#e01b1b",
        "前操场",
        "#b7d9e8",
        "公园",
        "#b7d9e8",
        "#f7f7f2",
      ],
      "fill-opacity": [
        "case",
        ["boolean", ["feature-state", "hover"], false],
        1,
        0.9,
      ],
    },
  });

  map.addLayer({
    id: "layered_coloring_line",
    type: "line",
    source: "layered_coloring",
    layout: {},
    paint: {
      "line-color": "#A0AFB7",
      "line-width": 2,
    },
  });
}

var is_show_window = reactive([false, false]);

function steal_panel_emit(type) {
  if (type == "局部自相关") {
    add_local_autocorrelation();
    is_show_window[1] = true
    is_show_window[0] = false
  } else if (type == "分层设色") {
    is_show_window[0] = true
    is_show_window[1] = false
    add_layered_coloring();
  }

}

defineExpose({ steal_panel_emit });
onBeforeUnmount(() => {
  destroy_map();
});
</script>


<template>
  <div>
    <div ref="basicMapbox" class="map"></div>

    <div class="box_first" v-if="is_show_window[0]">
      <div class="title">图例 分层设色</div>
      <div style="position: absolute; left: 1vw;top:1vh">
        <div class="group_one">
          <span class="card"></span>
          <span class="card_text">0-2</span>
        </div>
        <div class="group_two">
          <span class="card"></span>
          <span class="card_text">3-4</span>
        </div>
        <div class="group_three">
          <span class="card"></span>
          <span class="card_text">5-7</span>
        </div>
        <div class="group_four">
          <span class="card"></span>
          <span class="card_text">8-9</span>
        </div>
        <div class="group_five">
          <span class="card"></span>
          <span class="card_text">9-11</span>
        </div>
        <div class="group_six">
          <span class="card"></span>
          <span class="card_text">11-13</span>
        </div>
      </div>
    </div>
    <div class="box_second" v-if="is_show_window[1]">
      <div class="title">图例 局部自相关</div>
      <div style="position: absolute; left: 1vw;top:1vh">
        <div class="group_one">
          <span class="card"></span>
          <span class="card_text">Not Significant</span>
        </div>
        <div class="group_two">
          <span class="card"></span>
          <span class="card_text">High-High Cluster</span>
        </div>
        <div class="group_three">
          <span class="card"></span>
          <span class="card_text">High-Low Outlier</span>
        </div>
        <div class="group_four">
          <span class="card"></span>
          <span class="card_text">Low-High Outlier</span>
        </div>
        <div class="group_five">
          <span class="card"></span>
          <span class="card_text">Low-Low Cluster</span>
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped lang="less">
.box_first {
  position: absolute;
  bottom: 1vh;
  left: 0.5vw;
  width: 8vw;
  height: 25vh;
  background: rgba(9, 28, 63, 0.616);
  animation: animateName 2s forwards;

  .title {
    position: absolute;
    top: 0.5vh;
    width: 8vw;
    height: 3vh;
    background: rgba(255, 255, 255, 0);

    font-family: "ziku";
    font-size: 1em;
    color: white;
    letter-spacing: 3px;
    text-align: center;
    line-height: 3vh;
  }

  .group_one {
    position: absolute;
    left: 1vw;
    top: 3vh;
    width: 0vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);

    .card {
      position: absolute;
      left: 0vw;
      top: 1vh;
      width: 1.5vw;
      height: 1.5vh;
      background: rgb(255, 255, 128);
      border-radius: 10px;
    }

    .card_text {
      position: absolute;
      left: 2vw;
      width: 10vw;
      font-family: "ziku";
      font-size: 0.8em;
      color: white;
      letter-spacing: 1px;
      line-height: 4vh;
    }
  }

  .group_two {
    position: absolute;
    left: 1vw;
    top: 6vh;
    width: 0vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);

    .card {
      position: absolute;
      left: 0vw;
      top: 1vh;
      width: 1.5vw;
      height: 1.5vh;
      background: rgb(252, 221, 93);
      border-radius: 10px;
    }

    .card_text {
      position: absolute;
      left: 2vw;
      width: 10vw;
      font-family: "ziku";
      font-size: 0.8em;
      color: white;
      letter-spacing: 1px;
      line-height: 4vh;
    }
  }

  .group_three {
    position: absolute;
    left: 1vw;
    top: 9vh;
    width: 0vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);

    .card {
      position: absolute;
      left: 0vw;
      top: 1vh;
      width: 1.5vw;
      height: 1.5vh;
      background: rgb(247, 186, 62);
      border-radius: 10px;
    }

    .card_text {
      position: absolute;
      left: 2vw;
      width: 10vw;
      font-family: "ziku";
      font-size: 0.8em;
      color: white;
      letter-spacing: 1px;
      line-height: 4vh;
    }
  }

  .group_four {
    position: absolute;
    left: 1vw;
    top: 12vh;
    width: 0vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);

    .card {
      position: absolute;
      left: 0vw;
      top: 1vh;
      width: 1.5vw;
      height: 1.5vh;
      background: rgb(214, 133, 34);
      border-radius: 10px;
    }

    .card_text {
      position: absolute;
      left: 2vw;
      width: 10vw;
      font-family: "ziku";
      font-size: 0.8em;
      color: white;
      letter-spacing: 1px;
      line-height: 4vh;
    }
  }

  .group_five {
    position: absolute;
    left: 1vw;
    top: 15vh;
    width: 0vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);

    .card {
      position: absolute;
      left: 0vw;
      top: 1vh;
      width: 1.5vw;
      height: 1.5vh;
      background: rgb(158, 28, 16);
      border-radius: 10px;
    }

    .card_text {
      position: absolute;
      left: 2vw;
      width: 10vw;
      font-family: "ziku";
      font-size: 0.8em;
      color: white;
      letter-spacing: 1px;
      line-height: 4vh;
    }
  }

  .group_six {
    position: absolute;
    left: 1vw;
    top: 18vh;
    width: 0vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);

    .card {
      position: absolute;
      left: 0vw;
      top: 1vh;
      width: 1.5vw;
      height: 1.5vh;
      background: rgb(107, 6, 1);
      border-radius: 10px;
    }

    .card_text {
      position: absolute;
      left: 2vw;
      width: 10vw;
      font-family: "ziku";
      font-size: 0.8em;
      color: white;
      letter-spacing: 1px;
      line-height: 4vh;
    }
  }
}

.box_second {
  position: absolute;
  bottom: 1vh;
  left: 0.5vw;
  width: 12.5vw;
  height: 20vh;
  background: rgba(9, 28, 63, 0.616);
  animation: animateName 2s forwards;

  .title {
    position: absolute;
    top: 0.5vh;
    width: 12.5vw;
    height: 3vh;
    background: rgba(255, 255, 255, 0);

    font-family: "ziku";
    font-size: 1.1em;
    color: white;
    letter-spacing: 3px;
    text-align: center;
    line-height: 3vh;
  }

  .group_one {
    position: absolute;
    left: 1vw;
    top: 3vh;
    width: 0vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);

    .card {
      position: absolute;
      left: 0vw;
      top: 1vh;
      width: 1.5vw;
      height: 1.5vh;
      background: rgb(247, 247, 242);
      border-radius: 10px;
    }

    .card_text {
      position: absolute;
      left: 2vw;
      width: 10vw;
      font-family: "ziku";
      font-size: 0.8em;
      color: white;
      letter-spacing: 1px;
      line-height: 4vh;
    }
  }

  .group_two {
    position: absolute;
    left: 1vw;
    top: 6vh;
    width: 0vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);

    .card {
      position: absolute;
      left: 0vw;
      top: 1vh;
      width: 1.5vw;
      height: 1.5vh;
      background: rgb(240, 184, 177);
      border-radius: 10px;
    }

    .card_text {
      position: absolute;
      left: 2vw;
      width: 10vw;
      font-family: "ziku";
      font-size: 0.8em;
      color: white;
      letter-spacing: 1px;
      line-height: 4vh;
    }
  }

  .group_three {
    position: absolute;
    left: 1vw;
    top: 9vh;
    width: 0vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);

    .card {
      position: absolute;
      left: 0vw;
      top: 1vh;
      width: 1.5vw;
      height: 1.5vh;
      background: rgb(224, 27, 27);
      border-radius: 10px;
    }

    .card_text {
      position: absolute;
      left: 2vw;
      width: 10vw;
      font-family: "ziku";
      font-size: 0.8em;
      color: white;
      letter-spacing: 1px;
      line-height: 4vh;
    }
  }

  .group_four {
    position: absolute;
    left: 1vw;
    top: 12vh;
    width: 0vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);

    .card {
      position: absolute;
      left: 0vw;
      top: 1vh;
      width: 1.5vw;
      height: 1.5vh;
      background: rgb(27, 83, 224);
      border-radius: 10px;
    }

    .card_text {
      position: absolute;
      left: 2vw;
      width: 10vw;
      font-family: "ziku";
      font-size: 0.8em;
      color: white;
      letter-spacing: 1px;
      line-height: 4vh;
    }
  }

  .group_five {
    position: absolute;
    left: 1vw;
    top: 15vh;
    width: 0vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);

    .card {
      position: absolute;
      left: 0vw;
      top: 1vh;
      width: 1.5vw;
      height: 1.5vh;
      background: rgb(183, 217, 232);
      border-radius: 10px;
    }

    .card_text {
      position: absolute;
      left: 2vw;
      width: 10vw;
      font-family: "ziku";
      font-size: 0.8em;
      color: white;
      letter-spacing: 1px;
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

.map {
  position: relative;
  width: 100vw;
  height: 93vh;
}

:deep(.mapboxgl-ctrl-attrib-inner),
:deep(.mapboxgl-ctrl-logo) {
  display: none;
}
</style>