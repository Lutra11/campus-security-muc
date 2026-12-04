<template>
    <div class="box_position">
        <!-- 标题 -->
        <img src="./img/设备_标题分割线.png" class="top_box_title_img">
        <span class="title_style">监控分析</span>
        <div class="buttons">
            <span @click="map_control_panel('监控大屏')" >监控画面查询</span>
            <span @click="map_control_panel('监控盲区')"  >监控盲区分析</span>
            <span @click="map_control_panel('危险识别点')"  >危险识别地点</span>

        </div>

    </div>
</template>

<script setup>
import { reactive } from 'vue'
const emit = defineEmits(['map_control_panel'])

var is_actived = reactive([false, false, false])

function map_control_panel(type) {
    emit('map_control_panel', type)
   
    if(type == '监控大屏'){
        is_actived[0] = true
        is_actived[1] = false
        is_actived[2] = false
    }else if(type == '监控盲区'){
        is_actived[1] = true
        is_actived[0] = false
        is_actived[2] = false
    }else if(type == '危险识别点'){
        is_actived[2] = true
        is_actived[1] = false
        is_actived[0] = false
    }

    
}
</script>


<style scoped lang="less">
.box_position {
    position: relative;
    top: 75vh;
    z-index: 20;
    left: 50%;
    transform: translateX(-50%);
    width: 19vw;
    .buttons {
        position: absolute;
        top: 5vh;
        left: 0.3vw;
        color: rgba(240, 248, 255, 0.719);

        font-family: 'ziku';
        font-size: 1em;
        text-align: center;
        line-height: 4vh;
        letter-spacing: 1px;

        span {
            display: inline-block;
            width: 6.2vw;
            height: 4vh;
            background: rgba(18, 75, 128, 0.9);
            transition: all 0.3s;
            &:hover{
                color: rgba(240, 248, 255, 1);
                background: rgba(30, 119, 202, 0.9)
            }

            &.actived{
                color: rgba(240, 248, 255, 1);
                background: rgba(30, 119, 202, 0.9)
            }
        }
    }
    .top_box_title_img {
        width: 19vw;
        height: auto;
    }
    .title_style {
        position: absolute;
        left: 2vw;
        top: 0.7vh;
        z-index: 18;
        font-family: 'albb';
        font-size: 1.1em;
        color: rgb(255, 255, 255);
        font-weight: 600;
        letter-spacing: 1.5px;
        width: 10vw;
    }
}
</style>
