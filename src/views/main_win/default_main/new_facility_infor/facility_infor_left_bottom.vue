<template>
    <div class="bottom_box">
        <img src="./img/设备_标题分割线.png" class="img_title">
        <span class="title_style">设施信息</span>
        <div class="box">
            <facility_lunbo></facility_lunbo>
        </div>

    </div>
</template>
<script setup>
import facility_lunbo from './facility_lunbo.vue';
</script>

<style scoped lang="less">
.bottom_box {
    position: absolute;
    top: 56vh;
    width: 20vw;
    height: 36vh;
    z-index: 12;
}
.img_title{
    position: absolute;
    top: 5vh;
    left: 0.5vw;
    width: 19vw;
    height: atuo;
    z-index: 20;
}
.title_style {
    position: absolute;
    left: 2.25vw;
    top: 5.5vh;
    z-index: 20;
    font-family: 'albb';
    font-size: 1vw;
    color: white;
    font-weight: 600;
    letter-spacing: 1px;
}

.box {
    position: absolute;
    top: 10vh;
    left: 0.5vw;
    width: 19vw;
    height: 26vh;
}
</style>