<template>
    <div class="table_position">
        <span class="Maintenance_records_text">近期维修记录</span>
        <div class="datav_table_box">
            <dv-scroll-board :config="config" style="width:18.7vw;height:10vh" @mouseover="mouseoverHandler"
                @click="clickHandler" />
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { getmap, map } from '@/utils/add_capmus_feature.js'
const config = reactive({
    data: [
        ['2023/10/9', 'MG00921', '<span style="color:#9fe6b8; font-family: ziku">检修完成</span>', '<span style="position: relative;"> <span class="datav_btn">定位</span></span>'],
        ['2023/10/8', 'Ml20130055', '<span style="color:#9fe6b8;font-family: ziku">检修完成</span>', '<span style="position: relative;"> <span class="datav_btn" >定位</span></span>'],
        ['2023/10/4', 'Ml20130036', '<span style="color:#9fe6b8;font-family: ziku">检修完成</span>', '<span style="position: relative;"> <span class="datav_btn" >定位</span></span>'],
        ['2023/10/4', 'Mw20160210', '<span style="color:#9fe6b8;font-family: ziku">检修完成</span>', '<span style="position: relative;"> <span class="datav_btn" >定位</span></span>'],
        ['2023/9/28', 'M20160814', '<span style="color:#9fe6b8;font-family: ziku">等待更换</span>', '<span style="position: relative;"> <span class="datav_btn" >定位</span></span>'],
        ['2023/9/27', 'Ml20130111', '<span style="color:#9fe6b8;font-family: ziku">等待更换</span>', '<span style="position: relative;"> <span class="datav_btn" >定位</span></span>'],
    ],
    index: false,//行号
    columnWidth: [100, 120, 90],
    rowNum: 3,//表行数
    oddRowBGC: 'rgba(15, 104, 156, 0.527)',//奇数行背景
    evenRowBGC: 'rgba(15, 104, 156, 0.733)',//偶数行背景
    align: ['center'],
    waitTime: 3000,
    hoverPause: true,//悬停停止
})

const monitorPoints = require('@/assets/geojson/facility/monitorPoints.json')
var index = 20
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
</script>

<style scoped lang="less">
.table_position {
    position: absolute;
    top: 21vh;
    left: 50%;
    transform: translateX(-50%);
    z-index: 20;

    .Maintenance_records_text {
        display: inline-block;
        width: 18.7vw;
        height: 2.5vh;
        line-height: 2.5vh;
        background: rgb(27, 90, 141);
        font-family: 'ziku';
        font-size: 1em;
        color: rgba(255, 255, 255, 0.801);
        text-align: center;
        letter-spacing: 2px;
        border-bottom: 2px solid rgba(255, 255, 255, 0.5);
    }

    // .datav_table_box {

    // }


}
</style>

<style lang="less">
.datav_btn {
    display: inline-block;
    margin-left: -10px;
    width: 2vw;
    height: 2.5vh;
    background: rgba(23, 119, 197, 1);
    border-radius: 3px;
    cursor: pointer;

    color: rgba(255, 255, 255, 0.5);
    font-family: 'ziku';
    font-size: 0.8em;
    // letter-spacing: 1px;
    line-height: 2.5vh;
    text-align: center;

    &:hover {
        background: rgba(23, 119, 197, 0.8);
    }
}
</style>