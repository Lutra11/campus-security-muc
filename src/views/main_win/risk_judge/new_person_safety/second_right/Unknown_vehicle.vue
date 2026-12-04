<template>
    <div class="top_box">
        <!-- 标题 -->
        <img src="./img/标题分割线_车.png" class="top_box_title_img">
        <span class="title_style">校外车辆</span>
        <!-- 模糊搜索 -->
        <div class="search_box">
            <div class="search_box_text">模糊搜索：</div>
            <div>
                <input v-model="search" placeholder="搜索 车牌号---">
            </div>
        </div>
        <!-- 条件查询 -->
        <div class="select_box">
            <span class="select_box_text">条件查询：</span>
            <select v-model="college" @change="Change()" class="select_colleges">
                <option style="color: rgba(240, 248, 255, 0.822);" selected hidden disabled value="">进校位置</option>
                <option v-for="item in colleges" :key="item" :label="item" :value="item" />
            </select>
            <!-- <div class="data_positon">
                <el-date-picker popper-class="elDatePicker" v-model="selectedDate" type="date" placeholder="选择日期"
                    @change="Change()" style="width: 170px;"></el-date-picker>'
            </div> -->
        </div>

        <!-- 放大图片 -->
        <div v-show="img_show" class="open_img_style">
            <img src="./img/出校车辆.webp" class="one_img" loading="lazy" decoding="async">
            <img src="./img/取消_圆框.png" @click="open_img" class="close_img">
        </div>

        <!-- table -->
        <div style="position: absolute;top: 13vh;">
            <div class="care_box_bar">
                <div class="care_box_bar_column">预览</div>
                <div class="care_box_bar_column">日期</div>
                <div class="care_box_bar_column">时间</div>
                <div class="care_box_bar_column">车牌</div>
                <div class="care_box_bar_column">位置</div>
                <div class="care_box_bar_column">详情</div>
            </div>
            <div class="care_box">
                <vue3-seamless-scroll :list="list" class="scroll" :hover="true" :step="0.2">
                    <div class="v_for" v-for="(item, index) in filterTableData" :key="index">
                        <span class="care">
                            <div class="care_column">
                                <img style="position: relative;top: 1.2vh;width: 38px; height: 42px;cursor: pointer;"
                                    :src="url" @click="open_img" />
                            </div>
                            <div class="care_column" ref='is_state'>
                                {{ item.time }}
                            </div>
                            <div class="care_column">
                                {{ item.date }}
                            </div>
                            <div class="care_column">
                                {{ item.state }}
                            </div>
                            <div class="care_column" ref='is_state'>
                                {{ item.address }}
                            </div>

                            <div class="care_column">
                                <div>
                                    <span @click="is_item(index)" class="click_change"
                                        onselectstart="return false;">详情</span>
                                </div>
                            </div>
                        </span>
                    </div>
                </vue3-seamless-scroll>
            </div>
        </div>

    </div>
</template>

<script setup>
import { onMounted, ref, reactive, computed } from 'vue'

const url = require('./img/图片.png')

const map_text = '离校'
var title_style_text = ref('进校车辆')

// const is_state = ref(null)
var highlight_event_btn_text = ref("加载地图")

//选择的学院
const college = ref('')
//选择班级
const _class = ref('')
//选择的日期
const selectedDate = ref(null);

//高亮
var is_actived = reactive([true, false])

const colleges = [
    '东门',
    '东南二门',
    '南门',
]
var timeDefaultShow = new Date();
const year = timeDefaultShow.getFullYear();
const month = (timeDefaultShow.getMonth() + 1).toString().padStart(2, '0');
const day = timeDefaultShow.getDate().toString().padStart(2, '0');
timeDefaultShow = `${year}-${month}-${day}`;
var list = ref([
    {
        time: timeDefaultShow,
        date: "8:12",
        state: "皖CK8S45",
        photo: require("@/assets/pic/建筑照片/待定.jpg"),
        address: "东门"
    },
    {
        time: timeDefaultShow,
        date: "9:50",
        state: "鲁B777SV",
        photo: require("@/assets/pic/建筑照片/待定.jpg"),
        address: "东南二门"
    },
    {
        time: timeDefaultShow,
        date: "15:40",
        state: "赣ACC242",
        photo: require("@/assets/pic/建筑照片/待定.jpg"),
        address: "南门"
    },
    {
        time: timeDefaultShow,
        date: "17:42",
        state: "皖M5AA2C",
        photo: require("@/assets/pic/建筑照片/待定.jpg"),
        address: "南门"
    },
])

//搜索框
const search = ref('')
//搜索后过滤数据
const filterTableData = computed(() =>
    list.value.filter(
        (data) =>
            data.date.toLowerCase().includes(search.value.toLowerCase()) ||
            data.time.toLowerCase().includes(search.value.toLowerCase()) ||
            data.address.toLowerCase().includes(search.value.toLowerCase()) ||
            data.state.toLowerCase().includes(search.value.toLowerCase())
    )
)
var img_show = ref(false)
function open_img() {
    img_show.value = !img_show.value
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
    top: 46vh;
    left: 0.5vw;
    z-index: 20;

    .top_box_title_img {
        position: absolute;
        top: 1vh;
        left: 0vw;
        width: 23vw;
        height: auto;
    }

    .title_style {
        position: absolute;
        left: 2.2vw;
        top: 1.8vh;
        z-index: 20;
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
    top: 9vh;

    .search_box_text {
        position: absolute;
        left: 0.2vw;
        top: -3vh;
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
    top: 9vh;

    .select_box_text {
        position: absolute;
        left: 0.2vw;
        top: -3vh;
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
        width: 8vw;
        height: 3.3vh;
    }

    .select_classes {
        position: absolute;
        top: -0.5vh;
        left: 8.3vw;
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
        width: 5.1vw;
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

.open_img_style {
    position: absolute;
    top: 20vh;
    left: 50%;
    transform: translateX(-50%);
    z-index: 20;

    .one_img {
        height: 20vh;
        width: auto;
    }

    .close_img {
        position: absolute;
        top: -1vh;
        left: 14vw;
        height: 30px;
        width: auto;
        cursor: pointer;
    }
}

.care_box_bar {
    position: absolute;
    top: 0vh;
    left: 0;
    width: 23vw;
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
            flex: 3;
        }

        &:nth-child(2) {
            flex: 5;
        }

        &:nth-child(3) {
            flex: 4;
        }

        &:nth-child(4) {
            flex: 4;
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
    top: 3.9vh;
    left: 0;
    width: 23vw;
    height: 26vh;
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
            height: 6vh;
            background: rgba(245, 222, 179, 0);
            display: flex;
            color: rgb(255, 255, 255);
            font-size: 0.7em;
            font-family: 'albb';
            font-weight: 600;
            margin-bottom: 0px;

            .care_column {
                flex: 6;
                line-height: 7vh;
                text-align: center;

                .box_img {
                    // position: absolute;
                    top: 0.55vh;
                    left: 0.3vw;
                    // margin: 5px;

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

                &:nth-child(1) {
                    flex: 3;

                }

                &:nth-child(2) {
                    flex: 5;

                }

                &:nth-child(3) {
                    flex: 4;

                }

                &:nth-child(4) {
                    flex: 4;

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
}</style>
