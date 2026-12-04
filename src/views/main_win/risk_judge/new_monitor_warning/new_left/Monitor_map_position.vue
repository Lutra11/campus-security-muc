<template>
    <div class="top_box">
        <!-- 标题 -->
        <img src="./img/设备_标题分割线.png" class="top_box_title_img">
        <span class="title_style">监控定位</span>
        <!-- 模糊搜索 -->
        <div class="search_box">
            <div class="search_box_text">模糊搜索：</div>
            <div>
                <input v-model="search" placeholder="搜索 编号/地点/状态/---">
            </div>
        </div>
        <!-- 条件查询 -->
        <div class="select_box">
            <span class="select_box_text">条件查询：</span>
            <select v-model="college" @change="Change()" class="select_colleges">
                <option style="color: rgba(240, 248, 255, 0.822);" selected hidden disabled value="">地点</option>
                <option v-for="item in colleges" :key="item" :label="item" :value="item" />
            </select>
            <select v-model="_class" @change="Change()" class="select_classes">
                <option style="color: rgba(240, 248, 255, 0.822);" selected hidden disabled value="">状态</option>
                <option v-for="item in classes" :key="item" :label="item" :value="item" />
            </select>
            <!-- <div class="data_positon">
                <el-date-picker popper-class="elDatePicker" v-model="selectedDate" type="date" placeholder="选择日期"
                    @change="Change()" style="width: 170px;"></el-date-picker>'
            </div> -->
        </div>

        <!-- table -->
        <div style="position: absolute;top: 12vh;">
            <div class="care_box_bar">
                <div class="care_box_bar_column">编号</div>
                <div class="care_box_bar_column">地点</div>
                <div class="care_box_bar_column">类型</div>
                <div class="care_box_bar_column">状态</div>
                <div class="care_box_bar_column">定位</div>
            </div>
            <div class="care_box">
                <div class="v_for" v-for="(item, index) in filterTableData" :key="index">
                    <span class="care">
                        <div class="care_column">
                            {{ item.id }}
                        </div>
                        <div class="care_column">
                            {{ item.postion }}
                        </div>
                        <div class="care_column">
                            {{ item.type }}
                        </div>
                        <div class="care_column">
                            {{ item.state }}
                        </div>
                        <div class="care_column">
                            <span style="position: relative;">
                                <span class="datav_btn" @click="clickHandler">定位</span>
                            </span>
                        </div>
                        <div class="care_column"></div>
                    </span>
                </div>
            </div>
        </div>

    </div>
</template>

<script setup>
import { onMounted, ref, reactive, computed } from 'vue'
import { getmap } from '@/utils/add_capmus_feature.js'
const emits = defineEmits(['highlight_event_dormitort'])

const map_text = '离校'

// const is_state = ref(null)
var highlight_event_btn_text = ref("加载地图")

//选择的学院
const college = ref('')
//选择班级
const _class = ref('')
//选择的日期
const selectedDate = ref(null);

const colleges = [
    '逸夫楼',
    '土木楼',
    '文学楼',
    '数学楼',
    '生工楼',
    "信息楼",
    "地信楼",
    "电气楼",
    "学生宿舍",
    "教师公寓",
    "研学中心",
    "主要道路",
    "次要道路",
    "出入大门"
]
const classes = [
    "运行", "离线"
]
const list = [
    {
        id: "m1003",
        postion: "逸夫楼东1",
        type: "离线",
        state: "异常",
    },
    {
        id: "m1004",
        postion: "土木楼",
        type: "画面未显示",
        state: "异常",
    },
    {
        id: "m1005",
        postion: "数学楼西2",
        type: "在线",
        state: "正常",
    },
    {
        id: "m1006",
        postion: "生工楼北2",
        type: "画面未显示",
        state: "异常",
    },
    {
        id: "m1007",
        postion: "信息楼栋2",
        type: "在线",
        state: "正常",
    },
    {
        id: "m1008",
        postion: "电气楼西3",
        type: "在线",
        state: "正常",
    },
    {
        id: "m1009",
        postion: "研学中心1",
        type: "在线",
        state: "正常",
    },
    {
        id: "m1010",
        postion: "出入大门1",
        type: "在线",
        state: "正常",
    },
    {
        id: "m1011",
        postion: "逸夫楼西2",
        type: "在线",
        state: "正常",
    }
]


//搜索框
const search = ref('')
//搜索后过滤数据
const filterTableData = computed(() =>
    list.filter(
        (data) =>
            data.id.toLowerCase().includes(search.value.toLowerCase()) ||
            data.postion.toLowerCase().includes(search.value.toLowerCase()) ||
            data.type.toLowerCase().includes(search.value.toLowerCase()) ||
            data.state.toLowerCase().includes(search.value.toLowerCase())
    )
)

function student_outing_event() {
    emits('student_outing_event', map_text)

    // if (highlight_event_btn_text.value == '加载地图') {
    //     highlight_event_btn_text.value = '正在显示'
    // } else {
    //     highlight_event_btn_text.value = '加载地图'
    // }


}

const monitorPoints = require('@/assets/geojson/facility/monitorPoints.json')
var index = 15
function clickHandler() {
    const map = getmap()
    const feature = monitorPoints.features[index++]
    const lan = feature.geometry.coordinates[0]
    const lat = feature.geometry.coordinates[1]
    map.flyTo({
        center: [lan, lat],
        essential: true,
        zoom: 18,
        speed: 0.4,
    });
}


onMounted(() => {
    // for (let i = 0; i < is_state.value.length; i++) {
    //     if (is_state.value[i].innerHTML == '异常') {
    //         is_state.value[i].style.color = 'rgb(255, 80, 80)'
    //     } else if (is_state.value[i].innerHTML == '值班中') {
    //         is_state.value[i].style.color = 'rgba(24, 160, 24)'
    //     }
    // }
})



</script>

<style scoped lang="less">
.top_box {
    position: relative;
    top: 35vh;
    left: 0.5vw;
    z-index: 20;

    .top_box_title_img {
        position: absolute;
        top: 1vh;
        left: 0vw;
        width: 19vw;
        height: auto;
    }

    .title_style {
        position: absolute;
        left: 2vw;
        top: 1.6vh;
        z-index: 18;
        font-family: 'albb';
        font-size: 1.1em;
        color: rgb(255, 255, 255);
        font-weight: 600;
        letter-spacing: 1.5px;
        width: 10vw;
    }
}

.search_box {
    position: absolute;
    top: 8vh;

    .search_box_text {
        position: absolute;
        left: 0.2vw;
        top: -2.5vh;
        width: 10vw;
        font-family: 'albb';
        font-size: 0.9em;
        color: rgba(255, 255, 255, 0.74);
        font-weight: 600;
        letter-spacing: 1.5px;
    }

    input {
        position: absolute;
        top: -0.5vh;
        left: 0vw;

        background-color: transparent;
        /* 设置背景为透明 */
        border: 2px solid rgba(43, 135, 158, 0.7);
        /* 设置黑色边框 */
        color: rgba(255, 255, 255, 0.658);
        /* 设置字体颜色为白色 */
        padding: 2px 8px;
        /* 一些内边距以增加可读性和美观性 */
        font-size: 0.8em;
        /* 字体大小，可以根据需要调整 */
        cursor: pointer;
        /* 更改鼠标样式为手指，表明这是一个可点击的元素 */

        font-family: 'ziku';
        letter-spacing: 1px;

        border-radius: 5px;
        width: 8vw;
        height: 2.5vh;
    }

    input:focus {
        outline: none;
        // 去掉点击的阴影
    }

}

.select_box {
    position: absolute;
    left: 9.5vw;
    top: 8vh;

    .select_box_text {
        position: absolute;
        left: 0.2vw;
        top: -2.5vh;
        width: 10vw;
        font-family: 'albb';
        font-size: 0.9em;
        color: rgba(255, 255, 255, 0.74);
        font-weight: 600;
        letter-spacing: 1.5px;
    }

    .select_colleges {
        position: absolute;
        top: -0.5vh;
        left: 0vw;

        background-color: transparent;
        /* 设置背景为透明 */
        border: 2px solid rgba(43, 135, 158, 0.7);
        /* 设置黑色边框 */
        color: rgba(255, 255, 255, 0.658);
        /* 设置字体颜色为白色 */
        padding: 2px 8px;
        /* 一些内边距以增加可读性和美观性 */
        font-size: 0.8em;
        /* 字体大小，可以根据需要调整 */
        cursor: pointer;
        /* 更改鼠标样式为手指，表明这是一个可点击的元素 */

        font-family: 'ziku';
        letter-spacing: 1px;

        border-radius: 5px;
        width: 5.8vw;
        height: 3.3vh;
    }

    .select_classes {
        position: absolute;
        top: -0.5vh;
        left: 6vw;
        background-color: transparent;
        /* 设置背景为透明 */
        border: 2px solid rgba(43, 135, 158, 0.7);
        /* 设置黑色边框 */
        color: rgba(255, 255, 255, 0.658);
        /* 设置字体颜色为白色 */
        padding: 2px 8px;
        /* 一些内边距以增加可读性和美观性 */
        font-size: 0.8em;
        /* 字体大小，可以根据需要调整 */
        cursor: pointer;
        /* 更改鼠标样式为手指，表明这是一个可点击的元素 */

        font-family: 'ziku';
        letter-spacing: 1px;
        border-radius: 5px;
        width: 3.5vw;
        height: 3.3vh;
    }

    option {
        background-color: none;
        /* 设置背景色为黑色 */
        color: rgb(82, 82, 82);
        /* 设置文本颜色为白色 */
        // padding: 5px;
        /* 添加一些内边距 */
    }

    .select_colleges,
    .select_classes:focus {
        outline: none;
        // 去掉点击的阴影
    }

    .data_positon {
        position: absolute;
        top: 0;
        left: 14vw;

        :deep(.el-input__wrapper) {
            background-color: #77616100;
            border: 2px solid rgba(43, 135, 158, 0.7);
            box-shadow: 0 0 0 0
        }

        :deep(.el-input__inner) {
            font-family: 'ziku';
            font-size: 0.8em;
            // text-align: center;
            color: rgba(255, 255, 255, 0.829);
        }
    }


}

.care_box_bar {
    position: absolute;
    top: 0vh;
    left: 0;
    width: 19vw;
    height: 3vh;
    background: rgba(9, 148, 228, 0.808);
    z-index: 20;
    display: flex;
    line-height: 3vh;
    text-align: center;
    font-size: 0.9em;
    font-family: 'ziku';
    color: white;

    .care_box_bar_column {
        flex: 3;
    }
}

.care_box {
    position: absolute;
    top: 2.9vh;
    left: 0;
    width: 19vw;
    height: 23vh;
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
            // position: absolute;
            width: 23vw;
            height: 4vh;
            background: rgba(245, 222, 179, 0);
            display: flex;
            color: rgb(255, 255, 255);
            font-size: 0.7em;
            font-family: 'albb';
            font-weight: 600;
            margin-bottom: 0px;

            .care_column {
                line-height: 4vh;
                text-align: center;

                .box_img {
                    position: absolute;

                    .img {
                        position: absolute;
                        top: 0.55vh;
                        left: 0.3vw;
                        // margin: 5px;
                        width: 2vw;
                        height: 5vh;
                    }
                }

                .click_change {
                    width: 3vw;
                    height: 2vh;
                    background: rgba(38, 125, 255, 0.74);
                    padding: 5px 5px;
                    letter-spacing: 1px;
                    cursor: pointer;
                    border-radius: 2px;

                    &:hover {
                        background: rgba(38, 125, 255, 0.514);
                    }
                }

                flex: 3;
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