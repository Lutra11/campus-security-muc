<template>
    <div>
        <component :is="tabs[index]"></component>
        <component :is="bottom_tabs[bottom_index]"></component>
        <div class="top_table_box">
            <span class="first_btn" @click="change_component(0)" :class="{ selected: is_actived[0] }">在校学生</span>
            <span class="first_btn" @click="change_component(1)" :class="{ selected: is_actived[1] }">教职工</span>
            <span class="first_btn" @click="change_component(2)" :class="{ selected: is_actived[2] }">工勤人员</span>
        </div>
        <div class="bottom_table_box">
            <span class="first_btn" @click="bottom_change_component(0)" :class="{ selected: bottom_is_actived[0] }">进校人员</span>
            <span class="first_btn" @click="bottom_change_component(1)" :class="{ selected: bottom_is_actived[1] }">出校人员</span>
            <span class="first_btn" @click="bottom_change_component(2)" :class="{ selected: bottom_is_actived[2] }">临时人员</span>
        </div>

    </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue';
import On_School_students from './On_School_students.vue'
import new_teaching_admin from './new_teaching_admin.vue'
import new_work_man from './new_work_man.vue'

import new_Incoming_staff from './new_Incoming_staff.vue'
import new_Outgoing_staff from './new_Outgoing_staff.vue'
import new_Unknown_person from './new_Unknown_person.vue'

var index = ref(0)
var bottom_index =ref(0)
var is_actived = reactive([true, false, false])
var bottom_is_actived = reactive([true, false, false])

const tabs = [
    // 上 3个动态组件
    On_School_students,
    new_teaching_admin,
    new_work_man,

]
const bottom_tabs = [
    // 下 3个动态组件
    new_Incoming_staff,
    new_Outgoing_staff,
    new_Unknown_person
]

function change_component(e) {
    index.value = e
    if (e == 0) {
        is_actived[1] = false
        is_actived[0] = true
        is_actived[2] = false

    } else if (e == 1) {
        is_actived[0] = false
        is_actived[1] = true
        is_actived[2] = false
    } else if (e == 2) {
        is_actived[0] = false
        is_actived[2] = true
        is_actived[1] = false
    }
}


function bottom_change_component(e) {
    bottom_index.value = e
    if (e == 0) {
        bottom_is_actived[1] = false
        bottom_is_actived[0] = true
        bottom_is_actived[2] = false

    } else if (e == 1) {
        bottom_is_actived[0] = false
        bottom_is_actived[1] = true
        bottom_is_actived[2] = false
    } else if (e == 2) {
        bottom_is_actived[0] = false
        bottom_is_actived[2] = true
        bottom_is_actived[1] = false
    }
}

</script>

<style scoped lang="less">
.top_table_box {
    position: absolute;
    top: 2.3vh;
    left: 10vw;
    z-index: 20;

    .first_btn {
        display: inline-block;
        margin-left: 5px;
        width: 4.2vw;
        height: 2.5vh;
        background: rgba(23, 119, 197, 0.6);
        border-radius: 3px;
        cursor: pointer;

        color: rgba(255, 255, 255, 0.5);
        font-family: 'ziku';
        font-size: 0.9em;
        letter-spacing: 1px;
        line-height: 2.5vh;
        text-align: center;

        &:hover {
            background: rgba(23, 119, 197, 0.8);
        }

        &.selected {
            color: rgba(255, 255, 255, 1);
        }
    }
}

.bottom_table_box {
    position: absolute;
    top: 47.5vh;
    left: 10vw;
    z-index: 20;

    .first_btn {
        display: inline-block;
        margin-left: 5px;
        width: 4.2vw;
        height: 2.5vh;
        background: rgba(23, 119, 197, 0.6);
        border-radius: 3px;
        cursor: pointer;

        color: rgba(255, 255, 255, 0.5);
        font-family: 'ziku';
        font-size: 0.9em;
        letter-spacing: 1px;
        line-height: 2.5vh;
        text-align: center;

        &:hover {
            background: rgba(23, 119, 197, 0.8);
        }

        &.selected {
            color: rgba(255, 255, 255, 1);
        }
    }
}
</style>