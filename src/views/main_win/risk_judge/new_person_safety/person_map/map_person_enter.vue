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

//加载未知人员和车辆
const unkonwn_json = require("@/assets/geojson/event/unknown.json");
async function add_unkonwn() {
  map.on("load", () => {
    map.addSource("unkonwn_json", {
      type: "geojson",
      data: unkonwn_json,
    });

    map.loadImage(require("@/assets/icon/红车.webp"), (error, image) => {
      map.addImage("unknown_car", image);

      map.loadImage(require("@/assets/icon/未知人员.png"), (error, image) => {
        map.addImage("unknown_person", image);

        map.addLayer({
          id: "unkonwn",
          type: "symbol",
          source: "unkonwn_json",
          layout: {
            "icon-image": [
              "match",
              ["get", "type"],
              "未知人员",
              "unknown_person",
              "校外车辆",
              "unknown_car",
              "unknown_person",
            ],
            "icon-size": [
              "interpolate",
              ["linear"],
              ["zoom"],
              15,
              0.01,
              18,
              0.04,
            ],
          },
        });
      });
    });
  });

  const popup = new mapboxgl.Popup({
    closeButton: false,
    closeOnClick: false,
  });

  map.on("mouseenter", "unkonwn", (e) => {
    map.getCanvas().style.cursor = "pointer";

    const coordinates = e.features[0].geometry.coordinates.slice();
    const description = `
                <div>类别：${e.features[0].properties.type}</div>
                <div>时间：${e.features[0].properties.time}</div>
                <img class="pop_img" src=${e.features[0].properties.img} alt="图片描述">
            `;

    while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
      coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
    }

    popup.setLngLat(coordinates).setHTML(description).addTo(map);
  });

  map.on("mouseleave", "unkonwn", () => {
    map.getCanvas().style.cursor = "";
    popup.remove();
  });
}

const without__helmet = require("@/assets/geojson/event/without_helmet.json");
//添加汽车未穿戴头盔的人员
function add_without_helmet() {
  map.on("load", () => {
    map.addSource("without_helmet", {
      type: "geojson",
      data: without__helmet,
    });

    map.loadImage(require("@/assets/icon/头盔.png"), (error, image) => {
      map.addImage("without_helmet", image);
      map.addLayer({
        id: "without_helmet",
        type: "symbol",
        source: "without_helmet",
        layout: {
          "icon-image": "without_helmet",
          "icon-size": [
            "interpolate",
            ["linear"],
            ["zoom"],
            15,
            0.01,
            18,
            0.04,
          ],
        },
      });
    });
  });

  const popup = new mapboxgl.Popup({
    closeButton: false,
    closeOnClick: false,
  });

  map.on("mouseenter", "without_helmet", (e) => {
    map.getCanvas().style.cursor = "pointer";

    const coordinates = e.features[0].geometry.coordinates.slice();
    const description = `
                <div>类别：${e.features[0].properties.type}</div>
                <div>时间：${e.features[0].properties.time}</div>
                <img class="pop_img" src=${e.features[0].properties.img} alt="图片描述">
            `;

    while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
      coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
    }

    popup.setLngLat(coordinates).setHTML(description).addTo(map);
  });

  map.on("mouseleave", "without_helmet", () => {
    map.getCanvas().style.cursor = "";
    popup.remove();
  });
}
onMounted(() => {
  init_map(basicMapbox.value);
  add_chzu();
  add_unkonwn();
  add_without_helmet();
});

onBeforeUnmount(() => {
  destroy_map();
});
</script>


<template>
  <div>
    <div ref="basicMapbox" class="map"></div>
  </div>
  <div class="box">
    <div class="title">图例</div>
    <div style="position: absolute; left: 1.5vw">
      <div class="group_one">
        <img src="@/assets/icon/未知人员.png"  class="card">
        <span class="card_text">临时人员</span>
      </div>
      <div class="group_two">
        <img src="@/assets/icon/红车.webp" class="card" loading="lazy" decoding="async">
        <span class="card_text">校外车辆</span>
      </div>
      <div class="group_three">
        <img src="@/assets/icon/头盔.png"  class="card">
        <span class="card_text">未带头盔</span>
      </div>
    </div>
  </div>
</template>


<style scoped lang="scss">
.map {
  position: relative;
  width: 100vw;
  height: 93vh;
}

:deep(.pop_img) {
  width: 5vw;
  height: auto;
}

:deep(.mapboxgl-ctrl-attrib-inner),
:deep(.mapboxgl-ctrl-logo) {
  display: none;
}
.box {
  position: absolute;
  bottom: 1vh;
  right: 24.5vw;
  width: 10vw;
  height: 20vh;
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
      top: 0.6vh;
      width: 2vw;
      height: 2.5vh;
      background: #446add00;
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
      top: 0.2vh;
      width: 2vw;
      height: 3.5vh;
      background: #5773c700;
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
      height: 3vh;
      background: #7388c500;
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
      background: #c0c4ce;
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
