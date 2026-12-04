<template>
    <div id="box">
        <!--地图-->
        <div id="facility">
            <keep-alive>
                <component :is="child_map"></component>
            </keep-alive>
        </div>

        <Transition name="left_infor">
            <div v-show="is_left_box_open" class="left_box">
                <Security_list></Security_list>
                <Security_list_schedule></Security_list_schedule>
                <img src="./new_img/左侧.png"
                    style="position: absolute;top:0.8vh;left:0;width: 20vw;height: 90.5vh;z-index: 11;">
            </div>
        </Transition>

        <Transition name="right_infor">
            <div v-show="is_right_box_open" class="right_box">
                <img src="./new_img/左侧.png" style="position: absolute;top:0.8vh;left:0;width: 20vw;height: 90.5vh;">
                <patrol_planning ></patrol_planning>
                <patrol_analysis></patrol_analysis>
                <!-- <patrol_legend></patrol_legend> -->
            </div>
        </Transition>
    </div>
</template>

<script setup>
import duty_patrol from './personnel_mid/duty_patrol.vue';
import Security_list from './Left_box/Security_list.vue';
import Security_list_schedule from './Left_box/Security_list_schedule.vue';
import patrol_analysis from './Right_box/patrol_analysis.vue'
import patrol_legend from './Right_box/patrol_legend.vue'
import patrol_planning from './Right_box/patrol_planning.vue'
import { ref, onActivated, onMounted, onDeactivated } from 'vue'

//左右侧弹窗
var is_left_box_open = ref(false)
var is_right_box_open = ref(false)

//切换地图子模块
var child_map = ref(duty_patrol)




onMounted(() => {
    is_left_box_open.value = true
    is_right_box_open.value = true
})


</script>



<style scoped lang="less">
#box {
    height: 93vh;
    width: 100vw;
    bottom: 0;
    position: fixed;
    background-color: #3d444f;
}

.left_box {
    position: absolute;
    width: 20vw;
    height: 92.5vh;
    left: 0.3vw;
    bottom: 0vh;
    background: rgba(96, 223, 96, 0);
    z-index: 10;
}

.right_box {
    position: absolute;
    display: flex;
    flex-direction: column;
    width: 20vw;
    height: 92.5vh;
    right: 0.3vw;
    bottom: 0;
    background: rgba(96, 223, 96, 0);
    z-index: 10;
}

.bottom_infor_box {
    position: absolute;
    bottom: 0;
    left: 25%;
    width: 50vw;
    height: 25vh;
    background: rgba(245, 222, 179, 0);
    overflow: hidden;

    .bototm_infor_img {
        position: absolute;
        left: 0;
        bottom: 1vh;
        width: 50vw;
        height: 22vh;
    }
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

.bototm_infor {
    &-enter-active {
        transition: all 0.5s ease-out;
        transform: translateY(100%);
    }

    &-enter-to {
        transform: translateY(0%);
    }

    &-leave-active {
        transition: all 0.5s ease-out;
    }

    &-leave-to {
        transform: translateY(100%);
    }
}

// .buttons {
//     position: absolute;
//     top: 3vh;
//     left: 46vw;
// }

// .per_right_trans {
//     &-enter-active {
//         transition: all 0.7s ease-in-out;
//         transform: translate(100%);
//         opacity: 0.5;
//     }

//     &-enter-to {
//         transform: translateX(0%);
//         opacity: 1;
//     }

//     &-leave-active {
//         transition: all 0.7s ease-in-out;
//     }

//     &-leave-to {
//         transform: translateX(100%);
//         opacity: 0.5;
//     }
// }

// .per_bottom_trans {
//     &-enter-active {
//         transition: all 0.5s ease-in-out;
//         transform: translateY(100%);
//         opacity: 0.5;
//     }

//     &-enter-to {
//         transform: translateX(0%);
//         opacity: 1;
//     }

//     &-leave-active {
//         transition: all 0.5s ease-in-out;
//     }

//     &-leave-to {
//         transform: translateY(100%);
//         opacity: 0.5;
//     }
// }

// .emergency {
//     &-enter-active {
//         transition: all 0.7s ease-in-out;
//         transform: translate(-100%);
//         opacity: 0.5;
//     }

//     &-enter-to {
//         transform: translateX(0%);
//         opacity: 1;
//     }

//     &-leave-active {
//         transition: all 0.7s ease-in-out;
//     }

//     &-leave-to {
//         transform: translateX(-100%);
//         opacity: 0.5;
//     }
// }


// #left {
//     position: absolute;
//     left: 0;
//     top: 0;
//     width: 25%;
// }

// #facility {
//     position: absolute;
//     top: 0;
//     left: 0;
//     width: 100vw;
//     height: 90vh;
// }

// #right {
//     top: 0;
//     right: 0;
//     position: fixed;
//     width: 25%;

// }
</style>
