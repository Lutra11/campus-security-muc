<template>
  <div class="box-per">
    <div class="top-per"></div>
    <Transition name="mid_trans" v-show="ishow">
      <div class="mid-per">
        <mid_per @goToLocation_child="goToLocation_transfer" @toggleClickEvent_child="toggleClickEvent_transfer">
        </mid_per>
      </div>
    </Transition>
    <Transition name="bottom_trans">
      <div class="bottom-per" v-show="ishow">
        <!-- <bootom_per></bootom_per> -->
      </div>
    </Transition>
  </div>
</template>
<script setup>
import mid_per from "./personnel_left_up/personnel_left_mid.vue";
import bootom_per from "./personnel_left_up/personnel_left_bottom.vue";
import { ref, onActivated, onDeactivated } from 'vue'
var ishow = ref(false)


onActivated(() => {
  ishow.value = true
})

onDeactivated(() => {
  ishow.value = false
})
const emit = defineEmits(["left_goToLocation", "left_toggleClickEvent"]);
//接受子组件的函数传输到父组件
function goToLocation_transfer(lan_lat) {
  //传递leftMid_to_personnel属性调用父组件方法
  emit("left_goToLocation", lan_lat);
}

function toggleClickEvent_transfer() {
  emit("left_toggleClickEvent");
}
</script>

<style scoped lang="less">
.box-per {
  position: relative;
}


.mid-per {
  position: absolute;
  width: 24vw;
  height: 34vh;
  left: 0.5vw;
  top: 1vh;
  background: rgba(0, 0, 0, 0);
  background-image: url(./img/表格框.png);
  background-size: 24vw 34vh;
  background-repeat: no-repeat;
}


.bottom-per {
  position: absolute;
  top: 37vh;
  left: 0.5vw;
}

.bottom_trans,
.mid_trans {
    &-enter-active {
        transition: all 0.7s ease-in-out;
        transform: translateX(-100%);
        opacity: 0.5;
    }

    &-enter-to {
        transform: translateX(0%);
        opacity: 1;
    }

    &-leave-active {
        transition: all 0.7s ease-in-out;
    }

    &-leave-to {
        transform: translateX(-100%);
        opacity: 0.5;
    }
}
</style>