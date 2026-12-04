<template>
    <div class="box_position">
        <div class="bar_box"><img src="./img/列表.png"></div>
        <div class="body_box" :class="{ actived: is_open }">
            <div class="top_box">
                <img src="./img/设备_标题分割线.png">
                <span class="title">校园案件占比</span>
                <!-- 时间尺度 -->
                <div class="second_box_select_data_time">
                    <span class="select_Traffic_datas_time_text">选择数据</span>
                    <div class="select_Traffic_datas_time">
                        <el-date-picker v-model="date_value" type="monthrange" unlink-panels range-separator="至"
                            :start-placeholder="start_time" :end-placeholder="timeDefaultShow" :shortcuts="shortcuts" />
                    </div>
                    <circle_echarts></circle_echarts>
                </div>
            </div>
        </div>
        <div class="bottom_box" :class="{ actived: is_open }">
            <div class="box">
                <img src="./img/设备_标题分割线.png">
                <span class="title">校园案件统计</span>
                <!-- 时间尺度 -->
                <div class="second_box_select_data_time">
                    <span class="select_Traffic_datas_time_text">选择数据</span>
                    <div class="select_Traffic_datas_time">
                        <el-date-picker v-model="date_value" type="monthrange" unlink-panels range-separator="至"
                            :start-placeholder="start_time" :end-placeholder="timeDefaultShow" :shortcuts="shortcuts" />
                    </div>
                    <line_echarts></line_echarts>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import circle_echarts from './circle_echarts.vue'
import line_echarts from './line_echarts.vue'
const date_value = ref('')
const shortcuts = [
    {
        text: '近十年',
        value: () => {
            const end = new Date()
            const start = new Date(new Date().getFullYear() - 10, 0)
            return [start, end]
        },
    },
    {
        text: '近五年',
        value: () => {
            const end = new Date()
            const start = new Date(new Date().getFullYear() - 5, 0)
            return [start, end]
        },
    },
    {
        text: '近三年',
        value: () => {
            const end = new Date()
            const start = new Date(new Date().getFullYear() - 3, 0)
            return [start, end]
        },
    },
]

var timeDefaultShow = new Date();
const year = timeDefaultShow.getFullYear();
const month = (timeDefaultShow.getMonth() + 1).toString().padStart(2, '0');
const day = timeDefaultShow.getDate().toString().padStart(2, '0');
timeDefaultShow = `${year}-${month}-${day}`;
var start_time = `${year-2}-${month}-${day}`

//box展开
var is_open = ref(true)

function open_event() {
    is_open.value = true
}
defineExpose({ open_event })

//定时器
const timer_container = ref(null)
onMounted(() => {
    // timer_container.value = setTimeout(() => {
    //     is_open.value = true
    // }, 600);
})
onBeforeUnmount(() => {
    // if (timer_box.value) {
    //     clearTimeout(timer_box.value);
    // }
});

</script>

<style scoped lang="less">
.box_position {
    position: absolute;
    top: 8vh;
    right: 0.5vw;
    animation: Fade_in_out 1s forwards;

    .bar_box {
        width: 22vw;
        height: 3vh;
        background: rgb(15, 37, 66);
        border-bottom: 2px solid rgba(255, 255, 255, 0.76);

        img {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            top: 0.6vh;
            width: 25px;
            height: 15px;
        }


    }

    .body_box {
        position: relative;
        width: 22vw;
        height: 0vh;
        background: rgba(15, 37, 66, 0.5);
        overflow: hidden;

        &.actived {
            animation: decline 0.5s forwards;
        }
    }

}

.top_box {
    position: absolute;

    img {
        position: absolute;
        top: 1vh;
        left: 0.4vw;
        width: 21vw;
        height: auto;
    }

    .title {
        position: absolute;
        left: 2.5vw;
        top: 1.6vh;
        width: 10vw;
        font-family: 'ziku';
        font-size: 1.1em;
        color: rgb(255, 255, 255);
        letter-spacing: 1px;
    }

    .second_box_select_data_time {
        position: relative;
        top: 7vh;

        .select_Traffic_datas_time_text {
            position: absolute;
            left: 1vw;
            top: 0.8vh;
            width: 10vw;
            font-family: 'albb';
            font-size: 1em;
            color: rgb(255, 255, 255);
            font-weight: 600;
            letter-spacing: 1.5px;
        }

        .select_Traffic_datas_time {
            position: absolute;
            left: 6vw;

            :deep(.el-input__wrapper ){
                background-color: rgba(255, 255, 255, 0);
                border: 2px solid rgba(43, 135, 158, 0.7);
                height: 3vh;
                width: 13.8vw;
            }

            :deep(.el-date-editor.el-input__wrapper ){
                box-shadow: 0px 0px 0px 0px
            }
        }
    }
}

.bottom_box {
    position: relative;
    width: 22vw;
    height: 0vh;
    background: rgba(15, 37, 66, 0.5);
    overflow: hidden;

    &.actived {
        animation: decline 2s forwards;
    }

    .box {
        position: absolute;

        img {
            position: absolute;
            top: 0vh;
            left: 0.4vw;
            width: 21vw;
            height: auto;
        }

        .title {
            position: absolute;
            left: 2.5vw;
            top: 0.6vh;
            width: 10vw;
            font-family: 'ziku';
            font-size: 1.1em;
            color: rgb(255, 255, 255);
            letter-spacing: 1px;
        }

        .second_box_select_data_time {
            position: relative;
            top: 6vh;

            .select_Traffic_datas_time_text {
                position: absolute;
                left: 1vw;
                top: 0.8vh;
                width: 10vw;
                font-family: 'albb';
                font-size: 1em;
                color: rgb(255, 255, 255);
                font-weight: 600;
                letter-spacing: 1.5px;
            }

            .select_Traffic_datas_time {
                position: absolute;
                left: 6vw;

                :deep(.el-input__wrapper ){
                    background-color: rgba(255, 255, 255, 0);
                    border: 2px solid rgba(43, 135, 158, 0.7);
                    height: 3vh;
                    width: 13.8vw;
                }

                :deep(.el-date-editor.el-input__wrapper ){
                    box-shadow: 0px 0px 0px 0px
                }
            }
        }
    }
}

@keyframes Fade_in_out {
    from {
        top: 6vh;
        opacity: 0.3;
    }

    to {
        top: 8vh;
        opacity: 1;
    }
}

@keyframes decline {
    from {
        height: 0vh
    }

    to {
        height: 37vh
    }
}
</style>