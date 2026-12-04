<template>
    <div style="position: absolute;top: 0vh;left: 50vw;">
        <!-- <button style="position: absolute;top: 0vw;left: 50%;z-index: 50;" @click="close_window_event">测试弹窗</button> -->
        <!-- 外层弹窗定位 -->
        <div class="transition_box_position">
            <!-- 弹窗动画 -->
            <transition name="el-zoom-in-center">
                <!-- 弹窗显示语法 -->
                <div v-if="window_show" class="transition_box">
                    <!-- 下拉框 -->
                    <div class="select_box_position">
                        <select class="select_box" v-model="selece_value" @change="select_monitor_place">
                            <option value="东区室内">东区室内</option>
                            <option value="东区室外">东区室外</option>
                            <option value="西区室内">西区室内</option>
                            <option value="西区室外">西区室外</option>
                        </select>
                    </div>
                    <!-- 搜索框 -->
                    <input v-model="inputValue" class="video_Search" placeholder="搜索监控画面:" />
                    <div class="video_Search_button">搜索</div>
                    <!-- 弹窗第一排监控 -->
                    <div class="video_box">
                        <span class="video_box_care" v-for="(item, index) in monitor_data.slice(0, 3)" :key="index">
                            <video class="video" controls muted preload="none" :src=item.src>
                            </video>
                            <div class="video_text">{{ item.place }}</div>
                            <!-- ↓弹窗边框 -->
                            <div class="video_boder"></div>
                            <!-- ↓三角形图形 -->
                            <div class="triangle"></div>
                        </span>
                    </div>
                    <!-- 弹窗第二排监控 -->
                    <div class="video_box_second">
                        <span class="video_box_care_second" v-for="(item, index) in monitor_data.slice(3, 6)" :key="index">
                            <video class="video" controls muted preload="none" :src=item.src></video>
                            <div class="video_text">{{ item.place }}</div>
                            <div class="video_boder"></div>
                            <div class="triangle"></div>
                        </span>
                    </div>
                    <!-- 分页 -->
                    <div class="Pagination_box">
                        <span style="background:rgba(64, 158, 255, 1);color: white;">＜</span>
                        <span style="background:rgba(64, 158, 255, 1);color: white;">1</span>
                        <span>2</span>
                        <span>3</span>
                        <span>4</span>
                        <span>5</span>
                        <span style="background:rgba(64, 158, 255, 1);color: white;">＞</span>
                    </div>
                    <!-- 关闭 -->
                    <img src="./img/关闭.png" class="close_window" @click="close_window_event">
                </div>
            </transition>
        </div>

    </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
const window_show = ref(false)
var monitor_data = ref([
    {
        ip: "",
        place: "电气楼楼梯",
        src: require("@/assets/video/东区室内/电气楼楼梯.mp4"),
    },
    {
        ip: "",
        place: "电气楼走廊",
        src: require("@/assets/video/东区室内/电气楼走廊.mp4"),
    },
    {
        ip: "",
        place: "机械楼楼道",
        src: require("@/assets/video/东区室内/机械楼楼道.mp4"),
    },
    {
        ip: "",
        place: "机械楼楼梯",
        src: require("@/assets/video/东区室内/机械楼楼梯.mp4"),
    },
    {
        ip: "",
        place: "机械楼走廊",
        src: require("@/assets/video/东区室内/机械楼走廊.mp4"),
    },
    {
        ip: "",
        place: "教学楼中间",
        src: require("@/assets/video/东区室内/教学楼中间.mp4"),
    },
])
const monitor_east_data = [
    {
        ip: "",
        place: "电气楼楼梯",
        src: require("@/assets/video/东区室内/电气楼楼梯.mp4"),
    },
    {
        ip: "",
        place: "电气楼走廊",
        src: require("@/assets/video/东区室内/电气楼走廊.mp4"),
    },
    {
        ip: "",
        place: "机械楼楼道",
        src: require("@/assets/video/东区室内/机械楼楼道.mp4"),
    },
    {
        ip: "",
        place: "机械楼楼梯",
        src: require("@/assets/video/东区室内/机械楼楼梯.mp4"),
    },
    {
        ip: "",
        place: "机械楼走廊",
        src: require("@/assets/video/东区室内/机械楼走廊.mp4"),
    },
    {
        ip: "",
        place: "教学楼中间",
        src: require("@/assets/video/东区室内/教学楼中间.mp4"),
    },
]
const monitor_east_outside_data = [
    {
        ip: "",
        place: "会峰湖边",
        src: require("@/assets/video/东区室外/会峰湖边.mp4"),
    },
    {
        ip: "",
        place: "健身器材",
        src: require("@/assets/video/东区室外/健身器材.mp4"),
    },
    {
        ip: "",
        place: "山下篮球场",
        src: require("@/assets/video/东区室外/山下篮球场.mp4"),
    },
    {
        ip: "",
        place: "山下食堂",
        src: require("@/assets/video/东区室外/山下食堂.mp4"),
    },
    {
        ip: "",
        place: "山下图书馆",
        src: require("@/assets/video/东区室外/山下图书馆.mp4"),
    },
    {
        ip: "",
        place: "实训中心门口",
        src: require("@/assets/video/东区室外/实训中心门口.mp4"),
    },
]
const monitor_west_data = [
    {
        ip: "",
        place: "化工院走廊",
        src: require("@/assets/video/西区室内/化工院走廊.mp4"),
    },
    {
        ip: "",
        place: "数学楼走廊",
        src: require("@/assets/video/西区室内/数学楼走廊.mp4"),
    },
    {
        ip: "",
        place: "信息楼楼梯",
        src: require("@/assets/video/西区室内/信息楼楼梯.mp4"),
    },
    {
        ip: "",
        place: "信息楼走廊",
        src: require("@/assets/video/西区室内/信息楼走廊.mp4"),
    },
    {
        ip: "",
        place: "逸夫二号楼楼梯口",
        src: require("@/assets/video/西区室内/逸夫二号楼楼梯口.mp4"),
    },
    {
        ip: "",
        place: "逸夫三号楼楼梯",
        src: require("@/assets/video/西区室内/逸夫三号楼楼梯.mp4"),
    },
   
]
const monitor_west_outside_data = [
    {
        ip: "",
        place: "地信楼前",
        src: require("@/assets/video/西区室外/地信楼前.mp4"),
    },
    {
        ip: "",
        place: "化工楼门前",
        src: require("@/assets/video/西区室外/化工楼门前.mp4"),
    },
    {
        ip: "",
        place: "蔚然湖边",
        src: require("@/assets/video/西区室外/蔚然湖边.mp4"),
    },
    {
        ip: "",
        place: "逸夫楼之间",
        src: require("@/assets/video/西区室外/逸夫楼之间.mp4"),
    },
    {
        ip: "",
        place: "知行桥",
        src: require("@/assets/video/西区室外/知行桥.mp4"),
    },
    {
        ip: "",
        place: "信息楼门口",
        src: require("@/assets/video/西区室外/信息楼门口.mp4"),
    },
  
]

var selece_value = ref('东区室内')

function select_monitor_place() {
    if (selece_value.value == '东区室内') {
        monitor_data.value = monitor_east_data
    } else if (selece_value.value == '东区室外') {
        monitor_data.value = monitor_east_outside_data
    } else if (selece_value.value == '西区室内') {
        monitor_data.value = monitor_west_data
    } else if (selece_value.value == '西区室外') {
        monitor_data.value = monitor_west_outside_data
    }
    
}


function close_window_event() {
    window_show.value = !window_show.value
}

defineExpose({close_window_event})
</script>

<style scoped lang="less">
.transition_box_position {
    position: absolute;
    top: 12vh;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;

    .transition_box {
        width: 57vw;
        height: 64vh;
        background: rgba(27, 44, 73, 0.8);
        border-width: 1px;
        border-color: rgba(32, 112, 133, 0.8);
        border-style: solid;

        .select_box_position {
            position: absolute;
            left: 1vw;
            top: 4.5vh;
            .select_box {
                background-color: transparent;
                /* 设置背景为透明 */
                border: 2px solid rgba(43, 135, 158, 0.7);
                /* 设置黑色边框 */
                color: rgba(255, 255, 255, 0.658);
                /* 设置字体颜色为白色 */
                padding: 5px 10px;
                /* 一些内边距以增加可读性和美观性 */
                font-size: 1em;
                /* 字体大小，可以根据需要调整 */
                cursor: pointer;
                /* 更改鼠标样式为手指，表明这是一个可点击的元素 */

                font-family: 'ziku';
                letter-spacing: 1px;
                

                border-radius: 3px;
                width: 15vw;
                height: 3.5vh;
            }

            option {
                background-color: none;
                /* 设置背景色为黑色 */
                color: rgb(82, 82, 82);
                /* 设置文本颜色为白色 */
                padding: 5px;
                /* 添加一些内边距 */
            }

            .select_box:focus {
                outline: none;
                // 去掉点击的阴影
            }

            // option:checked {
            //     color: #fff;
            //     background: rgb(128, 64, 99);
            // }
        }
        .video_Search {
            position: absolute;
            right: 6.5vw;
            top: 4.5vh;

            background-color: transparent;
            border: 2px solid rgba(43, 135, 158, 0.7);
            /* 设置黑色边框 */
            color: white;
            /* 设置字体颜色为白色 */
            padding: 5px 10px;
            /* 一些内边距以增加可读性和美观性 */
            // font-size: px;
            /* 字体大小，可以根据需要调整 */
            cursor: pointer;
            /* 更改鼠标样式为手指，表明这是一个可点击的元素 */
            border-radius: 3px;
            width: 15vw;
            height: 2.1vh;
            outline: none;

            /* 这是为了确保鼠标点击时不会有外观变化 */
            -webkit-appearance: none;
            -moz-appearance: none;
            appearance: none;

        }
        .video_Search_button {
            position: absolute;
            right: 1vw;
            top: 4.5vh;
            width: 5vw;
            height:3.5vh;
            background: rgba(32, 113, 133, 0.596);
            text-align: center;
            line-height: 3.5vh;
            color: rgba(255, 255, 255, 0.712);
            font-family: 'ziku';
            font-size: 1em;
            letter-spacing: 2px;
            border-radius: 3px;
            cursor: pointer;
            &:hover{
                background: rgba(32, 113, 133, 0.801)
            }
        }

        .video_box {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            top: 10vh;
            width: 55.5vw;
            height: 22vh;
            background: rgba(255, 255, 255, 0);
            padding: 8px 3px 5px 3px;
            display: flex;

            .video_box_care {
                position: relative;
                text-align: center;
                flex: 3;

                // &:nth-child(1) {
                // }
                .video {
                    width: 17vw;
                    height: auto;
                    border: 12px solid rgba(27, 27, 27, 0.8);
                }

                .video_text {
                    position: absolute;
                    bottom: 1.8vh;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 17vw;
                    height: 2.8vh;
                    background: rgba(53, 53, 53, 0.74);
                    color: white;
                    font-family: 'albb';
                    font-family: 0.8em;
                    font-weight: 600;
                    line-height: 2.8vh;
                    letter-spacing: 1px;
                    text-align: center;
                }

                .video_boder {
                    position: absolute;
                    top: 0vh;
                    left: 50%;
                    transform: translateX(-50%);
                    border-width: 2px;
                    // background: rgba(56, 56, 56, 0.8);
                    border-color: rgba(43, 135, 158, 0.8);
                    width: 18vw;
                    height: 21vh;
                    border-style: solid;
                }

                .triangle {
                    position: absolute;
                    top: 0.8vh;
                    left: 0.4vw;
                    width: 0;
                    height: 0;
                    border-left: 8px solid transparent;
                    /* 等腰三角形的左边，透明 */
                    border-right: 8px solid transparent;
                    /* 等腰三角形的右边，透明 */
                    border-bottom: 8px solid rgba(43, 135, 158, 0.8);
                    /* 等腰三角形的底部，有颜色 */
                    /* 添加旋转 */
                    transform-origin: 0% 100%;
                    /* 这设置旋转的中心点为左下角 */
                    transform: rotate(-45deg);
                    /* 这将元素逆时针旋转45度 */
                }
            }
        }

        .video_box_second {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            top: 32.5vh;
            width: 55.5vw;
            height: 22vh;
            background: rgba(255, 255, 255, 0);
            padding: 8px 3px 5px 3px;
            display: flex;

            .video_box_care_second {
                position: relative;
                text-align: center;
                flex: 3;
                // &:nth-child(1) {

                // }
                .video {
                    width: 17vw;
                    height: auto;
                    border: 12px solid rgba(27, 27, 27, 0.8);
                }

                .video_text {
                    position: absolute;
                    bottom: 1.8vh;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 17vw;
                    height: 2.8vh;
                    background: rgba(53, 53, 53, 0.74);
                    color: white;
                    font-family: 'albb';
                    font-family: 0.8em;
                    font-weight: 600;
                    line-height: 2.8vh;
                    letter-spacing: 1px;
                    text-align: center;
                }

                .video_boder {
                    position: absolute;
                    top: 0vh;
                    left: 50%;
                    transform: translateX(-50%);
                    border-width: 2px;
                    // background: rgba(56, 56, 56, 0.8);
                    border-color: rgba(43, 135, 158, 0.8);
                    width: 18vw;
                    height: 21vh;
                    border-style: solid;
                }

                .triangle {
                    position: absolute;
                    top: 0.8vh;
                    left: 0.4vw;
                    width: 0;
                    height: 0;
                    border-left: 8px solid transparent;
                    /* 等腰三角形的左边，透明 */
                    border-right: 8px solid transparent;
                    /* 等腰三角形的右边，透明 */
                    border-bottom: 8px solid rgba(43, 135, 158, 0.8);
                    /* 等腰三角形的底部，有颜色 */
                    /* 添加旋转 */
                    transform-origin: 0% 100%;
                    /* 这设置旋转的中心点为左下角 */
                    transform: rotate(-45deg);
                    /* 这将元素逆时针旋转45度 */
                }
            }
        }

        .Pagination_box {
            position: absolute;
            right: 1vw;
            bottom: 4vh;
            width: auto;
            height: auto;
            background: rgba(255, 255, 255, 0);

            span {
                text-align: center;
                line-height: 1.5vw;
                width: 1.5vw;
                height: 1.5vw;
                background: rgb(255, 255, 255);
                display: inline-block;
                border-radius: 2px;
                margin-right: 0.2vw;
                cursor: pointer;
                // font-family: 'albb';
                font-weight: 500;
                font-size: 0.8em;
                color: rgb(83, 83, 83);
                transition: all 0.3s;

                &:hover {
                    background: rgba(64, 158, 255, 1);
                    color: rgb(255, 255, 255);
                }
            }

        }
        .close_window{
            position: absolute;
            top: 0.8vh;
            right: 0.3vw;
            opacity: 0.6;
            width: 1.2vw;
            height: auto;
            cursor: pointer;
            &:hover{
                opacity: 0.8;
            }
        }
    }
}
</style>