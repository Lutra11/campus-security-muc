<template>
    <div class="pop" @click="showPop">
        <div class="modal-content" @click.stop>
            <div class="pop_infor">
                信息 {{ pop_infor.name }}
                {{ pop_infor.phone }}
                {{ pop_infor.Parent_phone }}
                {{ pop_infor.hometown }}
                {{ pop_infor.address }}
                {{ pop_infor.teacher }}
                {{ pop_infor.outing_time }}
                {{ pop_infor.back_time }}
                {{ pop_infor.reason }}
                {{ pop_infor.vehicle }}
                {{ pop_infor.destination }}
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
var pop_infor = ref({
    date: '2020203212',
    sex: '男',
    college: '地信学院',
    major: '地信',
    photo: require('@/assets/pic/student/2.jpg'),
    name: "李光伟",
    state: "离校",
    phone: "14523658595",
    Parent_phone: "14523658547",
    hometown: "安徽芜湖",
    address: "芜湖市镜湖区方村街道",
    teacher: "黄浅",
    outing_time: "6月13日",
    back_time: "6月15日",
    reason: "旅游",
    vehicle: "高铁",
    destination: "江苏省南京市"
})

function updata_pop(new_value) {
    console.log(new_value);
    pop_infor.value = new_value
}

defineExpose({ updata_pop })
</script>


<style scoped lang="less">
.pop {
    position: fixed;
    left: 40%;
    top: 40%;
    width: 20vw;
    height: 40vh;
    background-color: rgb(255, 145, 0);

    .modal-content {
        position: relative;
        width: 100%;
        height: 100%;
        font-size: 1.8vh;
        font-weight: 600;
        color: rgb(255, 255, 255);
    }

    .pop_infor {
        position: absolute;
        width: 20vw;
        height: 5vh;
        font-size: 2vh;
        top: 1vh;
        left: 2vw;
    }

}
</style>