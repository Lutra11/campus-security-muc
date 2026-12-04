<script setup>
import { onMounted, onBeforeUnmount, ref } from "vue";
import {
  add_chzu,
  init_map,
  map,
  mapboxgl,
  destroy_map,
} from "@/utils/add_capmus_feature";

const basicMapbox = ref(null);

function add_violence_Source() {
  map.on("load", () => {
    map.addSource("violence_source", {
      type: "geojson",
      data: violence_source,
    });
  });
}
const violence_source = require("@/assets/geojson/analysis/校园分区.json");
var is_show_window = ref(false);
function violence_panel_emit() {
  is_show_window.value = true;
  const violence_layer = map.getLayer("violence_layer");
  if (typeof violence_layer != "undefined") {
    map.removeLayer("violence_line_layer");
    map.removeLayer("violence_layer");
    return;
  }

  map.addLayer({
    id: "violence_layer",
    type: "fill",
    source: "violence_source",
    layout: {},
    paint: {
      "fill-color": [
        "match",
        ["get", "name"],
        "2A宿舍楼",
        "#d62f27",
        "2、4号宿舍楼",
        "#d62f27",
        "1、3号宿舍楼",
        "#d62f27",
        "5、7号宿舍楼",
        "#d62f27",
        "6、8号宿舍楼",
        "#fab884",
        "山下篮球场",
        "#ed7552",
        "17、18号宿舍",
        "#ed7552",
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
    id: "violence_line_layer",
    type: "line",
    source: "violence_source",
    layout: {},
    paint: {
      "line-color": "#A0AFB7",
      "line-width": 2,
    },
  });

  //添加鼠标悬浮面高亮
  let hoveredPolygonId = null;
  map.on("mousemove", "violence_layer", function (e) {
    if (e.features.length > 0) {
      if (hoveredPolygonId !== null) {
        map.setFeatureState(
          { source: "violence_source", id: hoveredPolygonId },
          { hover: false }
        );
      }
      hoveredPolygonId = e.features[0].id;
      map.setFeatureState(
        { source: "violence_source", id: hoveredPolygonId },
        { hover: true }
      );
    }
  });

  map.on("mouseleave", "violence_layer", function (e) {
    if (hoveredPolygonId !== null) {
      map.setFeatureState(
        { source: "violence_source", id: hoveredPolygonId },
        { hover: false }
      );
    }
    hoveredPolygonId = null;
  });
}

defineExpose({ violence_panel_emit });

onMounted(() => {
  init_map(basicMapbox.value);
  add_chzu();
  add_violence_Source();
});

onBeforeUnmount(() => {
  destroy_map();
});
</script>


<template >
  <div>
    <div ref="basicMapbox" class="map"></div>
    <div class="box" v-if="is_show_window">
      <div class="title">图例 热点分析</div>
      <div style="position: absolute; left: 0.5vw">
        <div class="group_one">
          <span class="card"></span>
          <span class="card_text">Cold Spot - 99% Confidence</span>
        </div>
        <div class="group_two">
          <span class="card"></span>
          <span class="card_text">Cold Spot - 95% Confidence</span>
        </div>
        <div class="group_three">
          <span class="card"></span>
          <span class="card_text">Cold Spot - 90% Confidence</span>
        </div>
        <div class="group_four">
          <span class="card"></span>
          <span class="card_text">Not Significant</span>
        </div>
        <div class="group_five">
          <span class="card"></span>
          <span class="card_text">Hot Spot - 90% Confidence</span>
        </div>
        <div class="group_six">
          <span class="card"></span>
          <span class="card_text">Hot Spot - 95% Confidence</span>
        </div>
        <div class="group_seven">
          <span class="card"></span>
          <span class="card_text">Hot Spot - 99% Confidence</span>
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped lang="scss">
.box {
  position: absolute;
  bottom: 1vh;
  left: 0.5vw;
  width: 13vw;
  height: 25vh;
  background: rgba(9, 28, 63, 0.616);
  animation: animateName 2s forwards;
  .title {
    position: absolute;
    top: 0.5vh;
    width: 13vw;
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
      background: rgb(69, 117, 187);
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
      text-align: center;
      line-height: 4vh;
    }
  }
  .group_two {
    position: absolute;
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
      background: rgb(132, 158, 136);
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
      text-align: center;
      line-height: 4vh;
    }
  }
  .group_three {
    position: absolute;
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
      background: rgb(192, 204, 190);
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
      text-align: center;
      line-height: 4vh;
    }
  }
  .group_four {
    position: absolute;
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
      //   text-align: center;
      line-height: 4vh;
    }
  }
  .group_five {
    position: absolute;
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
      background: rgb(250, 185, 132);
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
      text-align: center;
      line-height: 4vh;
    }
  }
  .group_six {
    position: absolute;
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
      background: rgb(237, 117, 81);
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
      text-align: center;
      line-height: 4vh;
    }
  }
  .group_seven {
    position: absolute;
    top: 21vh;
    width: 0vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);
    .card {
      position: absolute;
      left: 0vw;
      top: 1vh;
      width: 1.5vw;
      height: 1.5vh;
      background: rgb(214, 47, 39);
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