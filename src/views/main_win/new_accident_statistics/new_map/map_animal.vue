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

const animal_2018 = require("@/assets/geojson/analysis/野生动物椭圆14-18.json");
const animal_2019 = require("@/assets/geojson/analysis/野生动物椭圆19-23.json");

function animal_panel_emit(type) {
  add_2018();

  add_2019();
}

var is_show_window = ref(false);
function add_animal_Source() {
  map.on("load", () => {
    map.addSource("animal_2018_source", {
      type: "geojson",
      data: animal_2018,
    });

    map.addSource(`animal_2019_source`, {
      type: "geojson",
      data: animal_2019,
    });
  });
}

function add_2018() {
  is_show_window.value = true;
  const layer_2018 = map.getLayer("layer_2018");
  if (typeof layer_2018 != "undefined") {
    map.removeLayer("layer_2018");
    return;
  }
  map.addLayer({
    id: "layer_2018",
    type: "line",
    source: "animal_2018_source",
    layout: {},
    paint: {
      "line-color": "#61C2A2",
      "line-width": 3,
    },
  });
}

function add_2019() {
  const layer_2019 = map.getLayer("layer_2019");
  if (typeof layer_2019 != "undefined") {
    map.removeLayer("layer_2019");
    return;
  }
  map.addLayer({
    id: "layer_2019",
    type: "line",
    source: "animal_2019_source",
    layout: {},
    paint: {
      "line-color": "#32CD32",
      "line-width": 3,
    },
  });
}

defineExpose({ animal_panel_emit });
onMounted(() => {
  init_map(basicMapbox.value);
  add_chzu();
  add_animal_Source();
});

onBeforeUnmount(() => {
  destroy_map();
});
</script>


<template>
  <div>
    <div ref="basicMapbox" class="map"></div>
    <div class="box" v-if="is_show_window">
      <div class="title">图例 标准差椭圆</div>
      <div style="position: absolute; left: 0.5vw; top: 1vh">
        <div class="group_one">
          <span class="card"></span>
          <span class="card_text">野生动物侵入 14-18 年</span>
        </div>
        <div class="group_two">
          <span class="card"></span>
          <span class="card_text">野生动物侵入 19-23 年</span>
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
  height: 20vh;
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
      top: 0.8vh;
      width: 1.5vw;
      height: 1.5vh;
      border: 3px solid rgb(62, 195, 204);
      border-radius: 100px;
    }
    .card_text {
      position: absolute;
      left: 2vw;
      width: 10vw;
      font-family: "ziku";
      font-size: 0.9em;
      color: white;
      letter-spacing: 1px;
      text-align: center;
      line-height: 4vh;
    }
  }
  .group_two {
    position: absolute;
    top: 7vh;
    width: 0vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);
    .card {
      position: absolute;
      left: 0vw;
      top: 0.8vh;
      width: 1.5vw;
      height: 1.5vh;
      border: 3px solid rgb(94, 172, 42);
      border-radius: 100px;
    }
    .card_text {
      position: absolute;
      left: 2vw;
      width: 10vw;
      font-family: "ziku";
      font-size: 0.9em;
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