<template>
    <div class="template_box">
        <img src="./img//监控_标题分割线.png" style="position: absolute;top:2vh;left: 0.5vw;height: auto;width: 19vw;">
        <span class="title_style">监控预警</span>
        <span class="Emergency_management_title_style">点击前往应急管理</span>
        <div class="tooltip_text">--点击画面详细预览--</div>

        <!-- 识别预警分类 -->
        <div class="alert_ground_box">
            <span>摔倒&nbsp;x3</span>
            <span>晕倒&nbsp;x1</span>
            <span>落水&nbsp;x1</span>
            <span>翻墙&nbsp;x1</span>
            <span>高空坠物&nbsp;x1</span>

        </div>

        <!-- 监控画面轮播 -->
        <div class="swiperbox">
            <!-- <div class="video_boder"></div> -->
            <swiper :slidesPerView="3" :slidesPerGroup="1" :direction="'vertical'" :spaceBetween="-180" :loop="true"
                :centeredSlides="true" :pauseOnMouseEnter="true" :modules="modules"
                :autoplay="{ delay: 3000, disableOnInteraction: false }" class="mySwiper">
                <!-- ↓弹窗边框 -->
                <swiper-slide v-for="(item, index) in SourceList" :key="index">
                    <div style="position: absolute;">
                        <video class="alert_video" muted :src=item.src @click="handleImageClick(index)"></video>
                        <span class="video_text_span">NO.{{ index + 1 }}&nbsp;{{ item.place }}</span>
                        <!-- ↓三角形图形 -->
                        <div class="triangle"></div>
                    </div>
                </swiper-slide>
            </swiper>
        </div>

        <!-- 点击画面放大监控 -->
        <div class="Monitor_alert_show_box_position">
            <transition name="el-zoom-in-center">
                <div v-if="Monitor_alert_show" class="Monitor_alert_show_box">
                    <span class="window_title_style">监控预警</span>
                    <video class="open_alert_video" :src="open_alert_video_src" autoplay></video>
                    <img src="./img/关闭.png" class="close_alert_video_box_img" @click="close_alert_video">

                    <!-- 信息表 -->
                    <div class="monitor_information_position">
                        <div class="monitor_information_box_bar">
                            <span class="group">IP地址</span>
                            <span class="group">设备编号</span>
                            <span class="group">监控地点</span>
                            <span class="group">异常类型</span>
                            <span class="group">识别时间</span>
                            <span class="group">监控定位</span>
                        </div>
                        <div class="monitor_information_box_body">
                            <span class="group_body">{{ Monitor_alert_information_show.ip }}</span>
                            <span class="group_body">{{ Monitor_alert_information_show.id }}</span>
                            <span class="group_body">{{ Monitor_alert_information_show.Monitor }}</span>
                            <span class="group_body">{{ Monitor_alert_information_show.state }}</span>
                            <span class="group_body">{{ Monitor_alert_information_show.time }}</span>
                            <span class="group_body">
                                <div style="position: absolute;">
                                    <span class="group_body_btn" @click="close_alert_video">定位</span>
                                </div>

                            </span>
                        </div>
                    </div>
                </div>
            </transition>
        </div>

    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

import { Swiper, SwiperSlide } from 'swiper/vue'; // swiper所需组件
// 这是分页器和对应方法，swiper好像在6的时候就已经分离了分页器和一些其他工具
import { Autoplay, Navigation, Pagination, A11y } from 'swiper';
// 引入swiper样式，对应css 如果使用less或者css只需要把scss改为对应的即可
import 'swiper/css';
import { getmap } from '@/utils/add_capmus_feature.js'
const modules = [Autoplay];

var Monitor_alert_show = ref(false)
var open_alert_video_src = ref('')
var Monitor_alert_information_show = ref({})
const SourceList = [
    {
        ip: "192.168.144.93",
        id: "MG00921",
        Monitor: "地信楼地下车库",
        place: "地下车库摔倒（未处理）",
        state: "摔倒",
        time: "12:00",
        src: require("@/assets/video/识别/地下车库摔倒.mp4"),
    },
    {
        ip: "192.168.144.22",
        id: "Ml20130055",
        Monitor: "土木楼电梯",
        place: "电梯口摔倒（未处理）",
        state: "摔倒",
        time: "12:16",
        src: require("@/assets/video/识别/电梯口摔倒.mp4"),
    },
    {
        ip: "192.168.144.162",
        id: "Ml20130036",
        place: "电梯内晕倒（未处理）",
        Monitor: "数学楼电梯",
        state: "晕倒",
        time: "13:01",
        src: require("@/assets/video/识别/电梯内晕倒3.mp4"),
    },
    {
        ip: "192.168.144.36",
        id: "Mw20160210",
        place: "湖边落水（未处理）",
        state: "落水",
        Monitor: "蔚然湖",
        time: "13:18",
        src: require("@/assets/video/识别/湖边落水.mp4"),
    },
    {
        ip: "192.168.144.210",
        id: "M20160814",
        place: "门禁处摔倒（未处理）",
        state: "摔倒",
        Monitor: "东门",
        time: "14:19",
        src: require("@/assets/video/识别/门禁处摔倒.mp4"),
    },
    {
        ip: "192.168.144.199",
        id: "M20160201",
        place: "高空抛物（未处理）",
        state: "坠物",
        Monitor: "东门",
        time: "15:15",
        src: require("@/assets/video/识别/高空抛物.mp4"),
    },
]
function handleImageClick(index) {
    Monitor_alert_show.value = true
    open_alert_video_src.value = SourceList[index].src
    Monitor_alert_information_show.value = SourceList[index]
}


const monitorPoints = require('@/assets/geojson/facility/monitorPoints.json')
var index = 30
function close_alert_video() {
    Monitor_alert_show.value = false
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

})

</script>

<style scoped lang="less">
.template_box {
    position: relative;
    z-index: 20;
}

.title_style {
    position: absolute;
    left: 2vw;
    top: 2.5vh;

    font-family: 'albb';
    font-size: 1.1em;
    color: rgb(255, 255, 255);
    font-weight: 600;
    letter-spacing: 1.5px;
    width: 10vw;
}

.Emergency_management_title_style {
    position: absolute;
    left: 12vw;
    top: 2.8vh;
    text-decoration: underline;
    font-family: 'ziku';
    font-size: 1em;
    color: rgba(230, 64, 14, 0.808);
    //font-weight: 600;
    cursor: pointer;
    letter-spacing: 1.5px;
    width: 10vw;
}

.tooltip_text {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 6.2vh;
    width: 19vw;
    height: 3vh;
    line-height: 3vh;
    background: rgba(27, 90, 141, 0.664);
    font-family: 'ziku';
    font-size: 1.1em;
    color: rgba(255, 255, 255, 0.801);
    text-align: center;
    letter-spacing: 2px;

}

.alert_ground_box {
    position: absolute;
    top: 85vh;
    left: 0.5vw;

    span {
        display: inline-block;
        margin-left: 5px;
        width: 5vw;
        height: 3vh;
        background: rgba(23, 119, 197, 1);
        border-radius: 3px;

        color: rgba(255, 255, 255, 1);
        font-family: 'ziku';
        font-size: 0.9em;
        letter-spacing: 1px;
        line-height: 3vh;
        text-align: center;

    }
}

.swiperbox {
    position: absolute;
    top: 9.2vh;

    .video_boder {
        position: absolute;
        top: 0vh;
        left: 0.5vw;
        border-width: 2px;
        //background: rgba(56, 56, 56, 0.8);
        border-color: rgba(43, 135, 158, 0.8);
        width: 19vw;
        height: 70vh;
        border-style: solid;
    }

    .mySwiper {
        position: absolute;
        left: 0.5vw;
        top: 0vh;
        width: 20vw;
        height: 74vh;
        background: rgba(255, 255, 255, 0)
    }

    .alert_video {
        position: absolute;
        top: 0vh;
        width: 18vw;
        height: auto;
        border: 10px solid rgba(27, 27, 27, 0.8);
        cursor: pointer;
    }

    .video_text_span {
        position: absolute;
        line-height: 2vh;
        text-align: center;
        top: 15.6vh;
        left: 10px;
        width: 18vw;
        height: 2vh;
        background: rgba(95, 95, 95, 0.582);
        z-index: 21;

        color: white;
        font-family: 'ziku';
        letter-spacing: 1px;
    }

    .triangle {
        position: absolute;
        top: 0.7vh;
        left: 0.2vw;
        width: 0;
        height: 0;
        border-left: 8px solid transparent;
        /* 等腰三角形的左边，透明 */
        border-right: 8px solid transparent;
        /* 等腰三角形的右边，透明 */
        border-bottom: 8px solid rgb(43, 135, 158);
        /* 等腰三角形的底部，有颜色 */
        /* 添加旋转 */
        transform-origin: 0% 100%;
        /* 这设置旋转的中心点为左下角 */
        transform: rotate(-45deg);
        /* 这将元素逆时针旋转45度 */
    }
}

.Monitor_alert_show_box_position {
    position: absolute;
    top: 12vh;
    left: -50vw;
    z-index: 10;

    .Monitor_alert_show_box {
        width: 40vw;
        height: 50vh;
        background: rgba(27, 44, 73, 0.8);
        border-width: 1px;
        border-color: rgba(32, 112, 133, 0.8);
        border-style: solid;

        .window_title_style {
            position: absolute;
            left: 1vw;
            top: 1vh;
            width: 18vw;
            height: 2vh;


            color: white;
            font-size: 1.1em;
            font-family: 'ziku';
            letter-spacing: 1px;
        }

        .open_alert_video {
            position: absolute;
            top: 4vh;
            left: 50%;
            transform: translateX(-50%);
            width: 37vw;
            height: auto;

            border: 10px solid rgba(27, 27, 27, 0.8);
        }

        .close_alert_video_box_img {
            position: absolute;
            right: 0.3vw;
            top: 0.5vh;
            width: 20px;
            height: auto;
            opacity: 0.7;
            cursor: pointer;

            &:hover {
                opacity: 1;
            }
        }

        .monitor_information_position {
            position: absolute;
            top: 41vh;
            left: 1vw;

            .monitor_information_box_bar {
                width: 38vw;
                height: 3vh;
                background: rgba(192, 198, 255, 0);
                display: flex;
                line-height: 3vh;
                text-align: center;
                color: white;
                font-size: 1em;
                font-family: 'ziku';
                letter-spacing: 1px;
                border-bottom: 2px solid rgba(255, 255, 255, 0.575);

                .group {
                    flex: 6;

                    &:nth-child(1) {
                        flex: 4;
                    }

                    &:nth-child(2) {
                        flex: 4;
                    }

                    &:nth-child(3) {
                        flex: 4;
                    }

                    &:nth-child(4) {
                        flex: 3;
                    }

                    &:nth-child(5) {
                        flex: 3;
                    }

                    &:nth-child(6) {
                        flex: 3;
                    }
                }
            }

            .monitor_information_box_body {
                margin-top: 1vh;
                width: 38vw;
                height: 3vh;
                line-height: 3vh;
                text-align: center;
                background: rgba(255, 192, 203, 0);
                display: flex;
                color: rgba(255, 255, 255, 0.664);
                font-size: 0.9em;
                font-family: 'ziku';
                letter-spacing: 1px;

                .group_body {
                    flex: 6;

                    &:nth-child(1) {
                        flex: 4;
                    }

                    &:nth-child(2) {
                        flex: 4;
                    }

                    &:nth-child(3) {
                        flex: 4;
                    }

                    &:nth-child(4) {
                        flex: 3;
                    }

                    &:nth-child(5) {
                        flex: 3;
                    }

                    &:nth-child(6) {
                        flex: 3;
                    }
                }

                .group_body_btn {
                    position: absolute;
                    left: 0.5vw;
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
                }
            }

        }
    }
}
</style>