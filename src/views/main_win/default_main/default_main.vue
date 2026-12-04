<template>
  <div id="default_main">
    <!-- 子模块的小导航栏 -->
    <default_index @give_box_value="pop_which_display"></default_index>
    <!-- 三维底图 -->
    <div id="campus_3D">
      <campus_3D ref="map" @unActive="unActive"></campus_3D>
    </div>
    <!--校园概况左侧信息窗-->
    <Transition name="left_infor">
      <div v-if="isShow_overview" class="left_box">
        <top></top>
        <mid></mid>
        <bottom></bottom>
        <img src="./img/左侧.png" class="box_img" />
      </div>
    </Transition>
    <!--校园概况右侧信息窗-->
    <Transition name="right_infor">
      <div v-if="isShow_overview" class="right_box">
        <right_top></right_top>
        <right_mid></right_mid>
        <default_right_infor
          ref="infor"
          @fly_to="fly_to"
          @highting="highting"
          @hide_by_region="hide_by_region"
          @hide_by_click="hide_by_click"
          @de_hide="de_hide"
          @set_sun="set_sun"
          @set_time="set_time"
          @set_key="set_key"
          @set_label="set_label"
        ></default_right_infor>
        <img src="./img/左侧.png" class="box_img" />
      </div>
    </Transition>
    <!--管线左边信息窗-->
    <Transition name="left_infor_transparent">
      <div class="left_box" v-if="isShow_pipline">
        <pipline_infor_left_electirc
          @highlight_electricity="highlight_electricity"
        ></pipline_infor_left_electirc>
        <pipline_infor_left_water
          @highlight_water="highlight_water"
        ></pipline_infor_left_water>
        <pipline_infor_left_sewage
          @highlight_sewage="highlight_sewage"
        ></pipline_infor_left_sewage>
        <pipline_infor_left_bottom></pipline_infor_left_bottom>

        <legend_pipline></legend_pipline>
        <img src="./img/左侧.png" class="box_img" />
      </div>
    </Transition>

    <!--安全设备左边信息窗-->
    <Transition name="left_infor_leave_transparent">
      <div class="left_box" v-if="isShow_facility">
        <facility_infor_left_monitor></facility_infor_left_monitor>
        <facility_infor_left_fire></facility_infor_left_fire>
        <facility_infor_left_elevator></facility_infor_left_elevator>
        <facility_infor_left_bottom></facility_infor_left_bottom>

        <legend_faclity></legend_faclity>
        
        <img src="./img/左侧.png" class="box_img" />
      </div>
    </Transition>

    <Transition name="right_infor">
      <div class="right_box" v-if="isShow_facility">
        <facility_right_server></facility_right_server>
        <img src="./img/左侧.png" class="box_img" />
      </div>
    </Transition>
  </div>

</template>


<script setup>
import campus_3D from "./default_main/campus_3D.vue";
import default_index from "./default_index.vue";
import info_win from "./default_left.vue";
import right_infor from "./default_right/default_right_infor.vue";
import top from "./new_left/top.vue";
import mid from "./new_left/mid.vue";
import bottom from "./new_left/bottom.vue";
import right_top from "./new_right/right_top.vue";
import right_mid from "./new_right/right_mid.vue";
import default_right_infor from "./default_right/default_right_infor.vue";
import facility_infor_left_elevator from "./new_facility_infor/facility_infor_left_elevator.vue";
import facility_infor_left_fire from "./new_facility_infor/facility_infor_left_fire.vue";
import facility_infor_left_monitor from "./new_facility_infor/facility_infor_left_monitor.vue";
import facility_infor_left_bottom from "./new_facility_infor/facility_infor_left_bottom.vue";
import pipline_infor_left_electirc from "./new_pipline_infor/pipline_infor__left_electirc.vue";
import pipline_infor_left_sewage from "./new_pipline_infor/pipline_infor__left_sewage.vue";
import pipline_infor_left_water from "./new_pipline_infor/pipline_infor__left_water.vue";
import pipline_infor_left_bottom from "./new_pipline_infor/pipline_infor__left_bottom.vue";
import facility_right_server from "./new_facility_infor/facility_right_server/facility_right_server.vue";
import { ref, onActivated, onDeactivated, onMounted } from "vue";

import legend_pipline from "./legend_pipline.vue";
import legend_faclity from './legend_faclity.vue'


const map = ref(null);
const infor = ref(null);

var isShow_overview = ref(false); //安全概况信息窗
var isShow_pipline = ref(false); //管线信息信息窗
var isShow_facility = ref(false); //安全设备信息窗

//接受子模块导航的点击数据
function pop_which_display(e) {
  if (e == "校园概况") {
    // 校园概况弹窗设置
    isShow_overview.value = true;
    isShow_pipline.value = false;
    isShow_facility.value = false;
    map.value.load_facility_secure(false);
    map.value.load_piping(false);
  } else if (e == "管线信息") {
    // 校园概况弹窗设置
    isShow_overview.value = false;
    isShow_pipline.value = true;
    isShow_facility.value = false;
    map.value.load_facility_secure(false);
    map.value.load_piping(true);
  } else if (e == "资产安全") {
    // 校园概况弹窗设置
    isShow_overview.value = false;
    isShow_pipline.value = false;
    isShow_facility.value = true;
    //显示安全设备的entities
    map.value.load_facility_secure(true);
    map.value.load_piping(false);
  }
}

onMounted(() => {
  isShow_overview.value = true;
});

function highlight_electricity(state) {
  map.value.highlight_electricity(state);
}

function highlight_water(state) {
  map.value.highlight_water(state);
}

function highlight_sewage(state) {
  map.value.highlight_sewage(state);
}

function fly_to(selected) {
  map.value.fly_to(selected);
}

function highting() {
  map.value.highting();
}

function hide_by_region(region) {
  map.value.hide_by_region(region);
}

function hide_by_click() {
  map.value.hide_by_click();
}

function de_hide() {
  map.value.de_hide();
}

function set_sun() {
  map.value.set_sun();
}

function set_time(time) {
  map.value.set_time(time);
}

function unActive() {
  infor.value.unActive();
}

function set_key() {
  map.value.set_key();
}

function set_label() {
  map.value.add_entities_label();
}
</script>



<style scoped lang="less">
.left_box {
  position: fixed;
  width: 20vw;
  height: 92.5vh;
  left: 0.3vw;
  bottom: 0vh;
  background: rgba(96, 223, 96, 0);
  transition: all 0.5s ease-out;
  transform: translateX(0%);
  z-index: 10;
}

.right_box {
  position: fixed;
  width: 20vw;
  height: 92.5vh;
  right: 0.3vw;
  bottom: 0;
  background: rgba(96, 223, 96, 0);
  z-index: 10;
}

.box_img {
  position: absolute;
  top: 0.8vh;
  left: 0;
  width: 20vw;
  height: 90.25vh;
  z-index: 11;
}

.default_right {
  position: absolute;
  right: 0.5vw;
  top: 0;
}

#default_main {
  position: relative;
  background-color: #3d444f;

  #info_win {
    position: fixed;
    width: 28vw;
    height: 24vh;
  }

  #campus_3D {
    position: absolute;
    right: 0vh;
    top: 0vh;
    height: 93vh;
    width: 100vw;
  }

  .bidebar {
    position: absolute;
    right: 2vw;
    top: 50vh;
    margin-top: -12.5vh;
  }

  #title {
    position: absolute;
    top: 1vh;
    right: 40vw;
    margin-right: -4em;
    color: #6a68fd;
    font-size: 2em;
  }

  .right_infor {
    &-enter-active {
      transition: all 0.5s ease-out;
      transform: translateX(100%);
    }

    &-enter-to {
      transform: translateX(0%);
    }

    &-leave-active {
      transition: all 0.5s ease-out;
    }

    &-leave-to {
      transform: translateX(100%);
    }
  }

  .left_infor {
    &-enter-active {
      transition: all 0.5s ease-out;
      transform: translateX(-100%);
    }

    &-enter-to {
      transform: translateX(0%);
    }

    &-leave-active {
      transition: all 0.5s ease-out;
    }

    &-leave-to {
      transform: translateX(-100%);
    }
  }

  .left_infor_transparent {
    &-enter-active {
      transition: all 0.5s ease-out;
      opacity: 0;
    }

    &-enter-to {
      opacity: 1;
    }

    &-leave-active {
      transition: all 0.5s ease-out;
    }

    &-leave-to {
      opacity: 0;
    }
  }

  .left_infor_leave_transparent {
    &-enter-active {
      transition: all 0.5s ease-out;
      transform: translateX(-100%);
      opacity: 1;
    }

    &-enter-to {
      transform: translateX(0%);
    }

    &-leave-active {
      transition: all 0.5s ease-out;
    }

    &-leave-to {
      opacity: 0;
    }
  }
}

.infor_win_trans {
  &-enter-active {
    transition: all 0.5s;
    transform: translateX(-100%);
    opacity: 0.5;
  }

  &-enter-to {
    transform: translateX(0%);
    opacity: 1;
  }
}
</style>