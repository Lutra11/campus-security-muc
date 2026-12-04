<template>
    <div class="bottom_box">
        <img src="./img/事件_标题分割线.png" class="img_title">
        <span class="title_style">警报信息</span>
        <div class="box">
            <lunbo></lunbo>
        </div>

    </div>
</template>
<script setup>
import lunbo from './lunbo.vue';
</script>

<style scoped lang="less">
.bottom_box {
    position: absolute;
    top: 30.8vh;
    width: 20vw;
    height: 32vh;
    z-index: 12;
    background: rgba(255, 255, 255, 0);
}
.img_title{
    position: absolute;
    top: 0.5vh;
    left: 0.5vw;
    width: 19vw;
    height: atuo;
    z-index: 20;

}
.title_style {
    position: absolute;
    left: 2.25vw;
    top: 1vh;
    z-index: 20;
    font-family: 'albb';
    font-size: 1vw;
    color: white;
    font-weight: 600;
    letter-spacing: 1px;
    //text-shadow: 0 0 5px white,0 0 50px white;
}

.box {
    width: 20vw;
    height: 24vh;
}
</style>