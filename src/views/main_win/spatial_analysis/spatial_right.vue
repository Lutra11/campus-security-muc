<template>
    <div class="spatial_right">
        <Transition name="bottom_trans">
            <div class="bottom" v-show="ishow">
                <form1 ref="form"></form1>
            </div>
        </Transition>
    </div>
</template>
<script setup>
import form1 from './spatial_right/spatial_right_form/spatial_form.vue'
import { ref, onActivated, onDeactivated } from 'vue'
const form = ref(null)

var ishow = ref(false)


onActivated(() => {
    ishow.value = true
})

onDeactivated(() => {
    ishow.value = false
})
defineExpose({ monitor_info })

function monitor_info(site) {
    form.value.monitor_info(site)

}
</script>

<style scoped lang="less">
.spatial_right {
    position: relative;
}

.top,
.bottom {
    position: fixed;
    width: 24vw;
    height: 44vh;
}

.top {
    right: 0.5vw;
    background-image: url(./img/bg_box1.png);
    background-size: 24vw 45vh;
}

.bottom {
    right: 0.5vw;
    top: 55vh;
    background-image: url(./img/bg_box1.png);
    background-size: 24vw 45vh;
}

.top_trans,
.bottom_trans {
    &-enter-active {
        transition: all 0.5s ease-in-out;
        transform: translateX(100%);
        opacity: 0.5;
    }

    &-enter-to {
        transform: translateX(0%);
        opacity: 1;
    }

    &-leave-active {
        transition: all 0.5s ease-in-out;
    }

    &-leave-to {
        transform: translateX(100%);
        opacity: 0.5;
    }
}
</style>