<script setup>
import { onMounted, ref, reactive } from 'vue'
import { getmap } from '@/utils/add_capmus_feature.js'
import { flyToPoint_ByIndex } from '../utils/schedule.js'
const is_state = ref(null)

const xiaofangke = [{
    pic: require('@/assets/pic/guard/OIP-C (11).jpg'),
    name: "李明",
    post: "大队长",
    work: "统筹勤务",
    state: "值班",
    time: "7:00-21:00"
}]
const zongheke = [{
    pic: require('@/assets/pic/guard/OIP-C (20).jpg'),
    name: "张建华",
    post: "大队长",
    work: "统筹勤务",
    state: "值班",
    time: "7:00-21:00"
}]

const bangongshi = [{
    pic: require('@/assets/pic/guard/人员4.jpg'),
    name: "雷辰",
    post: "大队长",
    work: "统筹勤务",
    state: "值班",
    time: "7:00-21:00"
}]

const qinwu = [
    {
        pic: require('@/assets/pic/guard/人员12.jpg'),
        name: "张国强",
        post: "大队长",
        work: "统筹勤务",
        state: "值班",
        time: "7:00-21:00"
    },
    {
        pic: require('@/assets/pic/guard/OIP-C (21).jpg'),
        name: "王军",
        post: "普通职员",
        work: "日常巡逻",
        state: "值班",
        time: "7:00-21:00"
    },
    {
        pic: require('@/assets/pic/guard/OIP-C (14).jpg'),
        name: "李中冰",
        post: "普通职员",
        work: "日常巡逻",
        state: "值班",
        time: "7:00-21:00"
    },
    {
        pic: require('@/assets/pic/guard/人员2.jpg'),
        name: "朱小明",
        post: "副队长",
        work: "管理勤务",
        state: "休息",
        time: "7:00-21:00"
    },
    {
        pic: require('@/assets/pic/guard/人员8.jpg'),
        name: "郑东河",
        post: "普通职员",
        work: "东门门卫",
        state: "请假",
        time: "7:00-21:00"
    },
    {
        pic: require('@/assets/pic/guard/OIP-C (6).jpg'),
        name: "赵鑫",
        post: "普通职员",
        work: "南门门卫",
        state: "未知",
        time: "7:00-21:00"
    },
]

const list = ref(
    [
        {
            pic: require('@/assets/pic/guard/人员12.jpg'),
            name: "张国强",
            post: "大队长",
            work: "统筹勤务",
            state: "值班",
            time: "7:00-21:00"
        },
        {
            pic: require('@/assets/pic/guard/OIP-C (21).jpg'),
            name: "王军",
            post: "普通职员",
            work: "日常巡逻",
            state: "值班",
            time: "7:00-21:00"
        },
        {
            pic: require('@/assets/pic/guard/OIP-C (14).jpg'),
            name: "李中冰",
            post: "普通职员",
            work: "日常巡逻",
            state: "值班",
            time: "7:00-21:00"
        },
        {
            pic: require('@/assets/pic/guard/人员2.jpg'),
            name: "朱小明",
            post: "副队长",
            work: "管理勤务",
            state: "休息",
            time: "7:00-21:00"
        },
        {
            pic: require('@/assets/pic/guard/人员8.jpg'),
            name: "郑东河",
            post: "普通职员",
            work: "东门门卫",
            state: "请假",
            time: "7:00-21:00"
        },
        {
            pic: require('@/assets/pic/guard/OIP-C (6).jpg'),
            name: "赵鑫",
            post: "普通职员",
            work: "南门门卫",
            state: "未知",
            time: "7:00-21:00"
        },
    ],
)

const is_selecteds = reactive([])
const shuzu = reactive(['勤务队', '消防科', '综合科', '办公室'])

for (let i = 0; i < shuzu.length; i++) {
    is_selecteds.push(ref(false))
}

is_selecteds[0].value = true

function click_selected(e) {
    for (let i = 0; i < shuzu.length; i++) {
        if (shuzu[i] == e) {
            is_selecteds[i].value = true
        } else {
            is_selecteds[i].value = false
        }
    }
    if (e == "勤务队") {
        list.value = qinwu
    } else if (e == "消防科") {
        list.value = xiaofangke
    } else if (e == "综合科") {
        list.value = zongheke
    } else if (e == "办公室") {
        list.value = bangongshi
    }
}


const guard_points = require('@/assets/geojson/personnel/guardMarker.json')
function click_jump_to_guard(index) {
    flyToPoint_ByIndex(getmap(), guard_points, index)
}

onMounted(() => {
    for (let i = 0; i < is_state.value.length; i++) {
        if (is_state.value[i].innerHTML == '未知') {
            is_state.value[i].style.color = 'rgb(255, 80, 80)'
        } else if (is_state.value[i].innerHTML == '值班') {
            is_state.value[i].style.color = 'rgba(24, 160, 24)'
        } else if (is_state.value[i].innerHTML == '请假') {
            is_state.value[i].style.color = 'rgb(247, 244, 93)'
        }

    }

})

</script>

<template>
    <div class="top_box">
        <img src="./img/事件_标题分割线.png" class="top_box_title_img">
        <span class="title_style">值班列表</span>
        <div class="bar_box">
            <div class="column one" @click="click_selected('勤务队')" :class="{ selected: is_selecteds[0].value }">
                勤务队
            </div>
            <div class="column two" @click="click_selected('消防科')" :class="{ selected: is_selecteds[1].value }">
                消防科
            </div>
            <div class="column three" @click="click_selected('综合科')" :class="{ selected: is_selecteds[2].value }">
                综合科
            </div>
            <div class="column four" @click="click_selected('办公室')" :class="{ selected: is_selecteds[3].value }">
                办公室
            </div>
            <span class="car_top"></span>
        </div>
        <div class="care_box_bar">
            <div class="care_box_bar_column">头像</div>
            <div class="care_box_bar_column">姓名</div>
            <div class="care_box_bar_column">职务</div>
            <div class="care_box_bar_column">时间</div>
            <div class="care_box_bar_column">状态</div>
            <div class="care_box_bar_column">定位</div>
        </div>
        <div class="care_box">
            <div class="v_for" v-for="(item, index) in list" :key="index">
                <span class="care">
                    <div class="care_column">
                        <div class="box_img">
                            <img :src=item.pic class="img">
                        </div>
                    </div>
                    <div class="care_column">
                        {{ item.name }}
                    </div>
                    <div class="care_column">
                        {{ item.work }}
                    </div>
                    <div class="care_column">
                        {{ item.time }}
                    </div>
                    <div class="care_column" ref="is_state">
                        {{ item.state }}
                    </div>
                    <div class="care_column">
                        <div>
                            <span @click="click_jump_to_guard(index)" class="click_change"
                                onselectstart="return false;">定位</span>
                        </div>

                    </div>
                </span>
            </div>
        </div>
    </div>
</template>




<style scoped lang="less">
.top_box {
    position: relative;
    top: 12.5vh;
    left: 0.5vw;
    width: 19vw;
    height: 35vh;
    background: rgba(255, 255, 255, 0);
    z-index: 20;
}

.top_box_title_img {
    position: absolute;
    top: 0.5vh;
    left: 0;
    width: 19vw;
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

.care_box_bar {
    position: absolute;
    top: 10.6vh;
    left: 0;
    width: 19vw;
    height: 4vh;
    background: rgba(12, 84, 126, 0.438);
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
            flex: 3;
        }

        &:nth-child(2) {
            flex: 3;
        }

        &:nth-child(3) {
            flex: 4;
        }

        &:nth-child(4) {
            flex: 4;
        }

        &:nth-child(5) {
            flex: 3;
        }

        &:nth-child(6) {
            flex: 4;
        }
    }
}

.bar_box {
    position: absolute;
    left: 0;
    top: 5.5vh;
    width: 19vw;
    height: 4vh;
    background: rgba(255, 192, 203, 0);
    display: flex;
    line-height: 4vh;
    text-align: center;
    color: white;
    font-size: 0.9em;
    // font-weight: 500;
    font-family: 'ziku';
    letter-spacing: 0.8px;
    cursor: pointer;

    .column {
        flex: 5;
        transition: 0.3s;

        &:hover {
            color: rgba(45, 142, 221, 0.8);
            scale: 1.05;
        }

        &.selected {
            color: rgba(45, 142, 221, 0.8);
            scale: 1.05;
        }
    }

    .car_top {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 19vw;
        height: 0.3vh;
        background-color: rgba(45, 142, 221, 1);
    }

}

.care_box {
    position: absolute;
    top: 14.5vh;
    left: 0;
    width: 19vw;
    height: 28vh;
    overflow: auto;
    overflow-x: scroll;
    overflow-y: scroll;

    .v_for {
        &:nth-child(2n) {
            background: rgba(12, 84, 126, 0.438);
            transition: 0.5s;

            &:hover {
                background: rgba(15, 104, 156, 0.527);
            }
        }

        &:nth-child(2n-1) {
            background: rgba(27, 123, 179, 0.616);
            transition: 0.5s;

            &:hover {
                background: rgba(19, 129, 192, 0.527);
            }
        }

        .care {
            // position: absolute;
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
                    background: rgba(7, 80, 163, 0.74);
                    padding: 6px 12px;
                    cursor: pointer;
                    border-radius: 2px;

                    &:hover {
                        background: rgba(38, 125, 255, 0.514);
                    }
                }

                &:nth-child(1) {
                    flex: 3;

                }

                &:nth-child(2) {
                    flex: 3;

                }

                &:nth-child(3) {
                    flex: 4;

                }

                &:nth-child(4) {
                    flex: 4;

                }

                &:nth-child(5) {
                    flex: 3;

                }

                &:nth-child(6) {
                    flex: 4;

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