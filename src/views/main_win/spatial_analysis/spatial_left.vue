<template>
    <div class="spatial_left">
        <!-- <div class="left_top">
            <spatial_top></spatial_top>
        </div> -->
        <Transition name="letf_bottom_trans">
            <div class="left_bottom" v-show="ishow">
                <spatial_bottom></spatial_bottom>
            </div>
        </Transition>

    </div>
</template>

<script setup>
import spatial_bottom from './spatial_left/spatial_bottom.vue'

import { ref, onActivated, onDeactivated } from 'vue'
var ishow = ref(false)


onActivated(() => {
    ishow.value = true
})

onDeactivated(() => {
    ishow.value = false
})
</script>

<style scoped lang="less">
.spatial_left {
    position: relative;
}

.left_bottom {
    position: absolute;
    width: 20vw;
    height: 60vh;
    left: 0.5vw;
    top: 1vh;
    background: rgba(0, 0, 0, 0);
    background-image: url(./img/边框.png);
    background-size: 20vw 60vh;
}

.letf_bottom_trans {
    &-enter-active {
        transition: all 0.5s;
        transform: translateX(-100%);
        opacity: 0.5;
    }

    &-enter-to {
        transform: translateX(0%);
        opacity: 1;
    }

    &-leave-active {
        transition: all 0.5s;
    }

    &-leave-to {
        transform: translateX(-100%);
        opacity: 0.5;
    }
}
</style>