<script setup>
import { ref, reactive } from 'vue'
import pop from './pop/partol_planning_pop.vue'
import { getmap } from '@/utils/add_capmus_feature.js'
import { create_patrol_line, draw_patrol_line } from '../utils/duty_patrol.js'
const emit = defineEmits([])

var isShow_pop = ref(false)
//指定巡逻计划，显示弹窗
function show_patrol_panning_pop() {
    isShow_pop.value = !isShow_pop.value
}

//根据index显示巡逻路线
function show_patrol_line(index) {
    create_patrol_line(getmap(), index)
}

//绘制巡逻路线
var isShow_stopButton = ref(false)
function draw_patrol_line_fuc() {
    draw_patrol_line(getmap())
    isShow_stopButton.value = !isShow_stopButton.value
    isShow_pop.value = !isShow_pop.value
}

//停止绘制路线
function stop_darw() {
    draw_patrol_line(getmap())
    isShow_stopButton.value = !isShow_stopButton.value
    isShow_pop.value = !isShow_pop.value
}

//添加一条新数据 
function add_item(item) {
    partol_list.push(item)
    console.log();
}

//每行的点击按钮
function click_row(index) {
    show_patrol_line(index)
}

const partol_list = reactive(
    [
        {
            name: "西区教学楼",
            repeat: "是",
            cycle: "日",
            strength: "强",
            demand: "照片上传",
            details: "详情"
        },
        {
            name: "校园宿舍区",
            repeat: "是",
            cycle: "日",
            strength: "中",
            demand: "地点打卡",
            details: "详情"
        },
        {
            name: "东区校门口",
            repeat: "是",
            cycle: "日",
            strength: "弱",
            demand: "地点打卡",
            details: "详情"
        },
        {
            name: "东区边界",
            repeat: "是",
            cycle: "日",
            strength: "强",
            demand: "地点打卡",
            details: "详情"
        },
        {
            name: "西区边界",
            repeat: "是",
            cycle: "日",
            strength: "中",
            demand: "地点打卡",
            details: "详情"
        },
        {
            name: "会峰湖",
            repeat: "是",
            cycle: "日",
            strength: "弱",
            demand: "照片上传",
            details: "详情"
        }
    ]
)

</script>

<template>
    <div class="patrol_panning">
        <div class="patrol_panning_table">
            <img src="./img/安保_标题分割线.png" class="top_box_title_img">
            <span class="title_style">巡逻规划</span>
            <span @click="show_patrol_panning_pop" class="bar_box">制定巡逻计划</span>
            <div class="care_box_bar">
                <div class="care_box_bar_column">线路名</div>
                <div class="care_box_bar_column">周期</div>
                <div class="care_box_bar_column">强度</div>
                <div class="care_box_bar_column">显示</div>
                <div class="care_box_bar_column">状态</div>
                <div class="care_box_bar_column">详情</div>
            </div>

            <div class="care_box">
                <div class="v_for" v-for="(item, index) in partol_list" :key="index">
                    <span class="care">

                        <div class="care_column">
                            {{ item.name }}
                        </div>
                        <div class="care_column">
                            {{ item.cycle }}
                        </div>
                        <div class="care_column">
                            {{ item.strength }}
                        </div>
                        <div class="care_column" ref='is_state'>
                            {{ item.repeat }}
                        </div>
                        <div class="care_column" ref='is_state'>
                            {{ item.demand }}
                        </div>
                        <div class="care_column">
                            <div>
                                <span @click="click_row(index)" class="click_change" onselectstart="return false;">详情</span>
                            </div>

                        </div>
                    </span>
                </div>
            </div>
        </div>
    </div>
    <div class="pop_box">
        <pop v-show="isShow_pop" @hidden="show_patrol_panning_pop" @draw_guad_line="draw_patrol_line_fuc"
            @add_item="add_item"></pop>
    </div>
    <button v-show="isShow_stopButton" class="stop_button" @click="stop_darw">停止绘制</button>
</template>


<style scoped lang="less">
.stop_button {
    position: fixed;
    top: 9vh;
    right: 22vw;
    width: 6vw;
    height: 3vh;
    background: rgba(23, 119, 197, 0.6);
    border-radius: 3px;
    cursor: pointer;

    color: white;
    font-family: 'ziku';
    font-size: 0.9em;
    letter-spacing: 1px;
    line-height: 3vh;
    text-align: center;

    &:hover {
        background: rgba(23, 119, 197, 0.8);
    }
}

.pop_box {
    position: fixed;
    top: 50%;
    left: 50%;
}

.patrol_panning {
    position: relative;
    top: 2vh;
    left: 0.5vw;
    width: 19vw;
    height: 40vh;

    .top_box_title_img {
        position: absolute;
        top: 0.5vh;
        left: -0.2vw;
        width: 19.2vw;
        height: auto;
    }

    .title_style {
        position: absolute;
        left: 1.8vw;
        top: 1vh;
        z-index: 18;
        font-family: 'albb';
        font-size: 1.1em;
        color: rgb(255, 255, 255);
        font-weight: 600;
        letter-spacing: 1px;
    }


    .bar_box {
        position: absolute;
        right: 0vw;
        top: 0.4vh;
        width: 6vw;
        height: 3vh;
        background: rgba(23, 119, 197, 0.6);
        border-radius: 3px;
        cursor: pointer;

        color: white;
        font-family: 'ziku';
        font-size: 0.9em;
        letter-spacing: 1px;
        line-height: 3vh;
        text-align: center;

        &:hover {
            background: rgba(23, 119, 197, 0.8);
        }
    }

    .care_box_bar {
        position: absolute;
        top: 4.15vh;
        left: 0;
        width: 19vw;
        height: 4vh;
        background: rgba(9, 148, 228, 0.808);
        z-index: 20;
        display: flex;
        line-height: 4vh;
        text-align: center;
        font-size: 0.9em;
        font-family: 'ziku';
        color: white;

        .care_box_bar_column {
            flex: 6;

            &:nth-child(1) {
                flex: 5;
            }

            &:nth-child(2) {
                flex: 3;
            }

            &:nth-child(3) {
                flex: 3;
            }

            &:nth-child(4) {
                flex: 3;
            }

            &:nth-child(5) {
                flex: 4;
            }

            &:nth-child(6) {
                flex: 4;
            }
        }
    }

    .care_box {
        position: absolute;
        top: 8vh;
        left: 0;
        width: 19vw;
        height: 34vh;
        overflow: auto;
        overflow-x: scroll;
        overflow-y: scroll;

        .v_for {
            &:nth-child(2n) {
                background: rgba(15, 104, 156, 0.527);
                transition: 0.5s;

                &:hover {
                    background: rgba(15, 104, 156, 0.527);
                }
            }

            &:nth-child(2n-1) {
                background: rgba(15, 104, 156, 0.733);
                transition: 0.5s;

                &:hover {
                    background: rgba(15, 104, 156, 0.527);
                }
            }

            .care {
                width: 19vw;
                height: auto;
                background: rgba(245, 222, 179, 0);
                display: flex;
                color: rgb(255, 255, 255);
                font-size: 0.7em;
                font-family: 'albb';
                font-weight: 600;
                margin-bottom: 0px;

                .care_column {
                    flex: 6;
                    line-height: 6vh;
                    text-align: center;

                    .box_img {
                        position: absolute;
                    }

                    .img {
                        margin: 5px;
                        width: 2vw;
                        height: 5vh;
                    }

                    .click_change {
                        width: 3vw;
                        height: 2vh;
                        background: rgba(38, 125, 255, 0.74);
                        padding: 6px 12px;
                        cursor: pointer;
                        border-radius: 2px;

                        &:hover {
                            background: rgba(38, 125, 255, 0.514);
                        }
                    }

                    &:nth-child(1) {
                        flex: 5;

                    }

                    &:nth-child(2) {
                        flex: 3;

                    }

                    &:nth-child(3) {
                        flex: 3;

                    }

                    &:nth-child(4) {
                        flex: 3;

                    }

                    &:nth-child(5) {
                        flex: 4;

                    }

                    &:nth-child(6) {
                        flex: 4;

                    }
                }


            }
        }
    }
}

/*定义滚动条的高宽*/
::-webkit-scrollbar {
    width: 6px;
    height: 1px;
}

/*CSS的坐标系，左上角为(0,0),往右往下为增加，往上往左为减少*/
/*显示滚动条上方的渐增按钮*/
::-webkit-scrollbar-button:start:decrement,
/*显示滚动条上方的渐减按钮*/
::-webkit-scrollbar-button:end:increment {
    display: none;
}

/*隐藏滚动条上方的渐增按钮*/
::-webkit-scrollbar-button:vertical:start:increment,
::-webkit-scrollbar-button:vertical:end:decrement {
    display: none;
}

/* 垂直滚动条的第三层轨道的上段 */
::-webkit-scrollbar-track-piece:vertical:start {
    background: rgba(145, 145, 145, 0.555);
    background-repeat: no-repeat, repeat-y;
}

/* 垂直滚动条的第三层轨道的下段 */
::-webkit-scrollbar-track-piece:vertical:end {
    background: rgba(145, 145, 145, 0.555);
    background-repeat: no-repeat, repeat-y;
    background-position: bottom left, 0 0;
}

/* 垂直滚动条的滑动块 */
::-webkit-scrollbar-thumb:vertical {
    min-height: 40px;
    height: auto;
    max-height: 60px;
    overflow: hidden;
    border-radius: 3px;
    background-size: top 100%;
    background-color: rgba(240, 248, 255, 0.76);
}
</style>