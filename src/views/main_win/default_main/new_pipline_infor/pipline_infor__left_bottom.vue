<template>
    <div class="bottom_box">
        <img src="./img/设备_标题分割线.png" class="img_title">
        <span class="title_style">管线信息</span>
        <div class="box">
            <pipline_lunbo></pipline_lunbo>
        </div>

    </div>
</template>
<script setup>
import pipline_lunbo from './pipline_lunbo.vue';
</script>

<style scoped lang="less">
.bottom_box {
    position: absolute;
    top: 54vh;
    width: 20vw;
    height: 36vh;
    z-index: 12;
}

.img_title {
    position: absolute;
    top: 6.5vh;
    left: 0.5vw;
    width: 19vw;
    height: atuo;
    z-index: 20;

}

.title_style {
    position: absolute;
    left: 2.25vw;
    top: 7vh;
    z-index: 20;
    font-family: 'albb';
    font-size: 1vw;
    color: white;
    font-weight: 600;
    letter-spacing: 1px;
}

.box {
    position: absolute;
    top: 11.5vh;
    left: 0.5vw;
    width: 19vw;
    height: 21vh;

    
}
</style>