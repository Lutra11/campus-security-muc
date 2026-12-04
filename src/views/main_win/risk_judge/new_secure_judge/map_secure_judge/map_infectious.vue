<template>
  <div>
    <div ref="basicMapbox" class="map"></div>
    <div class="box">
      <div class="title">图例<br>上报传染病人数</div>
      <div style="position: absolute; left: 1.5vw;top: 2.5vh;">
        <div class="group_one">
          <span class="card"></span>
          <span class="card_text">0-1</span>
        </div>
        <div class="group_two">
          <span class="card"></span>
          <span class="card_text">1-3</span>
        </div>
        <div class="group_three">
          <span class="card"></span>
          <span class="card_text">3-10</span>
        </div>
        <div class="group_four">
          <span class="card"></span>
          <span class="card_text">>10</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { onMounted, onBeforeUnmount, ref } from "vue";
import {
  add_chzu,
  init_map,
  map,
  mapboxgl,
  destroy_map,
} from "@/utils/add_capmus_feature";

const basicMapbox = ref(null); //地图容器

//添加事故发生点
async function add_feature() {
  map.on("load", () => {
    map.removeLayer("chzu_all_lay");

    //添加校园建筑的传染病人数
    map.addLayer({
      id: "chzu_all_lay",
      type: "fill",
      source: "chzu_all",
      layout: {},
      paint: {
        "fill-color": [
          "step",
          ["get", "infectious"],
          "#fcfeff",
          1,
          "#F6C324",
          3,
          "#F28500",
          10,
          "#DC143C",
        ],
        "fill-opacity": [
          "case",
          ["boolean", ["feature-state", "hover"], false],
          1,
          0.8,
        ],
      },
    });

    //添加鼠标悬浮面高亮
    let hoveredPolygonId = null;
    map.on("mousemove", "chzu_all_lay", function (e) {
      if (e.features.length > 0) {
        if (hoveredPolygonId !== null) {
          map.setFeatureState(
            { source: "chzu_all", id: hoveredPolygonId },
            { hover: false }
          );
        }
        hoveredPolygonId = e.features[0].id;
        map.setFeatureState(
          { source: "chzu_all", id: hoveredPolygonId },
          { hover: true }
        );
      }
    });

    map.on("mouseleave", "chzu_all_lay", function (e) {
      if (hoveredPolygonId !== null) {
        map.setFeatureState(
          { source: "chzu_all", id: hoveredPolygonId },
          { hover: false }
        );
      }
      hoveredPolygonId = null;
    });

    //添加面标注
    map.addLayer({
      id: "chzu_all_lay_text",
      type: "symbol",
      source: "chzu_all",
      layout: {
        "text-field": ["get", "infectious"], // 使用 'name' 属性作为标注文本
        "text-size": ["interpolate", ["linear"], ["zoom"], 15, 7, 18, 30],
        "text-keep-upright": false,
        "text-rotation-alignment": "map",
      },
      paint: {
        "text-color": "black", // 标注文本颜色
      },
    });

    //添加校医院和隔离点
    map.addSource("hospital_source", {
      type: "geojson",
      data: require("@/assets/geojson/campus/hospital.json"),
    });

    map.addLayer({
      id: "hospital",
      type: "fill",
      source: "hospital_source",
      layout: {},
      paint: {
        "fill-color": [
          "case",
          ["==", ["get", "name"], "校医院"],
          "#7DF9FF",
          ["==", ["get", "name"], "隔离楼"],
          "#50C878",
          "#32CD32",
        ],
        "fill-opacity": 1,
      },
    });

    //添加面标注
    map.addLayer({
      id: "hospital_text",
      type: "symbol",
      source: "hospital_source",
      layout: {
        "text-field": ["get", "name"], // 使用 'name' 属性作为标注文本
        "text-size": ["interpolate", ["linear"], ["zoom"], 15, 7, 18, 20],
        "text-keep-upright": false,
      },
      paint: {
        "text-color": "black", // 标注文本颜色
      },
    });
  });
  return;
}

onMounted(() => {
  init_map(basicMapbox.value);
  add_chzu();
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

.box {
  position: fixed;
  bottom: 1vh;
  right: 0.5vw;
  width: 10vw;
  height: 23vh;
  background: rgba(9, 28, 63, 0.616);
  animation: animateName 2s forwards;
  .title {
    position: absolute;
    top: 0.5vh;
    width: 10vw;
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
      left: 0.5vw;
      top: 1vh;
      width: 2vw;
      height: 2vh;
      background: #fcfeff;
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
      left: 0.5vw;
      top: 1vh;
      width: 2vw;
      height: 2vh;
      background: #F6C324;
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
      left: 0.5vw;
      top: 1vh;
      width: 2vw;
      height: 2vh;
      background: #F28500;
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
  .group_four {
    position: absolute;
    top: 15.5vh;
    width: 12vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);
    .card {
      position: absolute;
      left: 0.5vw;
      top: 1vh;
      width: 2vw;
      height: 2vh;
      background: #DC143C;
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