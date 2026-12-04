<script setup>
import { ref } from 'vue';

import map_dorm from './person_map/map_dorm.vue';
import map_leave from './person_map/map_leave.vue';
import map_person_enter from './person_map/map_person_enter.vue'

//import dormitort from './users_left/dormitort.vue'
import new_dormitort from './users_left/new_dormitort.vue'
import new_student_outing from './users_right/new_student_outing.vue'
import second_left_box from './second_left/second_left_box.vue'
import Incoming_school_vehicles from './second_right/Incoming_school_vehicles.vue'
import Unknown_vehicle from './second_right/Unknown_vehicle.vue'


var ishow = ref(true)
var second_ishow = ref(false)
var change_box_btn_text = ref('人员车辆出入')
var Map_name_display_box_text = ref('晚打卡聚合图')

var child_map = ref(map_dorm)

function switch_map(type) {
    if (type == "宿舍") {
        child_map.value = map_dorm
        Map_name_display_box_text.value = '晚打卡聚合图'
    } else if (type == "离校") {
        child_map.value = map_leave
        Map_name_display_box_text.value = '离校人员定位'
    }
    // else if (type == "人员出入") {
    //     child_map.value = map_person_enter
    // } else if (type == "车辆出入") {
    //     child_map.value = map_vehicle
    // }
}
function change_left_right_box() {
    ishow.value = !ishow.value
    second_ishow.value = !second_ishow.value
    if (second_ishow.value == true) {
        child_map.value = map_person_enter
        change_box_btn_text.value = '宿舍晚打卡'
        Map_name_display_box_text.value = '人员车辆出入'
    } else {
        child_map.value = map_dorm
        change_box_btn_text.value = '人员车辆出入'
        Map_name_display_box_text.value = '晚打卡聚合图'
    }


}

</script>

<template>
    <div class="box">
        <component :is="child_map"></component>
        <!-- 图名 -->
        <span class="Map_name_display_box">地图:&nbsp;{{ Map_name_display_box_text }}</span>

        <!-- 切换内容至人员车辆出入按钮 -->
        <span class="change_new_display_box" @click="change_left_right_box">点击切换至:&nbsp;{{ change_box_btn_text }}</span>

        <!-- 左 -->
        <Transition name="users_left_trans">
            <div v-if="ishow" class="users_left">
                <img src="./img/左侧.png" class="users_left_img">
                <!-- <dormitort></dormitort> -->
                <new_dormitort @highlight_event_dormitort="switch_map"></new_dormitort>
                <!-- <student_noOuting></student_noOuting> -->
                <!-- <button class="left_button" @click="click_left">
                    <DArrowRight class="icon" />收缩
                </button> -->
            </div>
        </Transition>

        <!-- 右 -->
        <Transition name="users_right_trans">
            <div v-if="ishow" class="users_right">
                <img src="./img/左侧.png" class="users_right_img">
                <!-- <users_right></users_right> -->
                <new_student_outing @student_outing_event="switch_map"></new_student_outing>
                <!-- <student_noBacking></student_noBacking> -->
                <!-- <button class="right_button" @click="click_right">
                    <DArrowLeft class="icon" />收缩
                </button> -->
            </div>
        </Transition>

        <!-- 第二个 左 -->
        <Transition name="second_users_left_trans">
            <div v-if="second_ishow" class="second_users_left">
                <img src="./img/左侧.png" class="second_users_left_img">
                <second_left_box></second_left_box>
            </div>
        </Transition>

        <!-- 第二个 右 -->
        <Transition name="second_users_right_trans">
            <div v-if="second_ishow" class="second_users_right">
                <img src="./img/左侧.png" class="second_users_right_img">
                <Incoming_school_vehicles></Incoming_school_vehicles>
                <Unknown_vehicle></Unknown_vehicle>
            </div>
        </Transition>

        <!-- <div class="buttons">
            <button @click="switch_map('宿舍')">宿舍打卡</button>
            <button @click="switch_map('离校')">离校人员</button>
            <button @click="switch_map('人员出入')">人员出入</button>
            <button @click="switch_map('车辆出入')">车辆出入</button>
        </div> -->
    </div>
</template>

<style scoped lang="less">
.box {
    position: relative;
    width: 100vw;
    height: 90vh;
    background-color: rgba(0, 255, 255, 0);
    overflow: hidden;

}

.change_new_display_box {
    position: absolute;
    left: 63.8vw;
    top: 1.3vh;
    text-align: center;
    width: 12vw;
    // height: 5vh;
    padding-top: 5px;
    cursor: pointer;
    border-radius: 2px;
    background-color: rgba(15, 38, 83, 0);

    font-family: 'ziku';
    font-size: 1em;
    color: rgb(255, 255, 255);
    //font-weight: 600;
    line-height: 1.3;
    letter-spacing: 1.5px;
    text-decoration: underline
}

.Map_name_display_box {
    position: absolute;
    left: 24vw;
    top: 1.3vh;
    text-align: center;
    width: 12vw;
    // height: 5vh;
    padding-top: 5px;
    cursor: pointer;
    border-radius: 2px;
    background-color: rgba(15, 38, 83, 0);

    font-family: 'albb';
    font-size: 1.2em;
    color: rgb(255, 255, 255);
    font-weight: 600;
    line-height: 1.3;
    letter-spacing: 1.5px;
}

//四个box
.users_left {
    position: absolute;
    top: 0;
    left: 0.2vw;
    transition: all 1s ease-in-out;
    width: 24vw;
    height: 92.5vh;
    background: rgba(255, 192, 203, 0);

    .users_left_img {
        position: absolute;
        left: 0vw;
        top: 1vh;
        width: 24vw;
        height: 91vh;
    }

    button {
        position: absolute;
        top: 5vh;
        left: 27.5vw;
        width: 1.5vw;
        height: 6vh;
        color: #fff;
        font-weight: 700;
        background-color: #0d5b6ecb;
        cursor: pointer;
    }
}

.users_right {
    position: absolute;
    top: 0vh;
    right: 0.2vw;
    width: 24vw;
    height: 92.5vh;
    background-color: rgba(255, 255, 255, 0);
    transition: all 1s ease-in-out;

    .users_right_img {
        position: absolute;
        left: 0vw;
        top: 1vh;
        width: 24vw;
        height: 91vh;
    }

    button {
        position: absolute;
        top: 5vh;
        right: 28.5vw;
        width: 1.5vw;
        height: 6vh;
        font-weight: 700;
        color: #fff;
        background-color: #0d5b6ecb;
        cursor: pointer;
    }
}

.second_users_left {
    position: absolute;
    top: 0;
    left: 0.2vw;
    transition: all 1s ease-in-out;
    width: 24vw;
    height: 92.5vh;
    background: rgba(255, 192, 203, 0);

    .second_users_left_img {
        position: absolute;
        left: 0vw;
        top: 1vh;
        width: 24vw;
        height: 91vh;
    }
}

.second_users_right {
    position: absolute;
    top: 0;
    right: 0.2vw;
    transition: all 1s ease-in-out;
    width: 24vw;
    height: 92.5vh;
    background: rgba(255, 192, 203, 0);

    .second_users_right_img {
        position: absolute;
        left: 0vw;
        top: 1vh;
        width: 24vw;
        height: 91vh;
    }
}

// 四个box划入划出动画
.users_right_trans {
    &-enter-active {
        transition: all 0.5s ease-out;
        transform: translateX(100%);
        opacity: 0.5;
    }

    &-enter-to {
        transform: translateX(0%);
        opacity: 1;
    }

    &-leave-active {
        transition: all 0.5s ease-out;
    }

    &-leave-to {
        // transform: translateX(100%);
        opacity: 0;
    }
}

.users_left_trans {
    &-enter-active {
        transition: all 0.5s ease-out;
        transform: translateX(-100%);
        opacity: 0.5;
    }

    &-enter-to {
        transform: translateX(0%);
        opacity: 1;
    }

    &-leave-active {
        transition: all 0.3s ease-out;
    }

    &-leave-to {
        //transform: translateX(-100%);
        opacity: 0;
    }
}

.second_users_right_trans {
    &-enter-active {
        transition: all 0.5s ease-out;
        transform: translateX(100%);
        opacity: 0.5;
    }

    &-enter-to {
        transform: translateX(0%);
        opacity: 1;
    }

    &-leave-active {
        transition: all 0.5s ease-out;
    }

    &-leave-to {
        // transform: translateX(100%);
        opacity: 0;
    }
}

.second_users_left_trans {
    &-enter-active {
        transition: all 0.5s ease-out;
        transform: translateX(-100%);
        opacity: 0.5;
    }

    &-enter-to {
        transform: translateX(0%);
        opacity: 1;
    }

    &-leave-active {
        transition: all 0.3s ease-out;
    }

    &-leave-to {
        //transform: translateX(-100%);
        opacity: 0;
    }
}


// .hidden_left {
//     transform: translateX(-100%);
//     opacity: 0.8;
// }

// .hidden_Right {
//     transform: translateX(100%);
//     opacity: 0.8;
// }
</style>
