<template>
    <div class="box">
        <map_enter></map_enter>
        <div class="enter_bottom_right">
            <div class="bottom_right">
                <bottom_right></bottom_right>
            </div>
        </div>
        <div class="enter_bottom_left">
            <div class="bottom_left">
                <bottom_left></bottom_left>
            </div>
        </div>
        <div class="enter_right">
            <div class="right_right">
                <right_right></right_right>
            </div>
            <div class="right_left_top">
                <right_left_top></right_left_top>
            </div>
            <div class="right_left_bottom">
                <right_left_bottom></right_left_bottom>
            </div>
        </div>
        <div class="enter_left">
            <div class="left_bottom">
                <left_bottom></left_bottom>
            </div>
            <div class="left_top">
                <left_top></left_top>
            </div>
        </div>
    </div>
</template>

<script setup>
import right_right from "./enter_right/right_right.vue";
import right_left_top from "./enter_right/right_left_top.vue";
import right_left_bottom from "./enter_right/right_left_bottom.vue";
import bottom_left from "./enter_bottom_left/bottom_left.vue";
import bottom_right from "./enter_bottom_right/bottom_right.vue";
import left_bottom from "./enter_left/left_bottom.vue";
import left_top from "./enter_left/left_top.vue";
import map_enter from './map_enter/map_enter.vue';
//车辆进出
</script>
  
<style scoped>
.box {
    position: relative;
    width: 100vw;
    height: 93vh;
    background-color: rgb(17, 23, 118);
    background-image: url(./img/index_bg.png);
    background-size: 100%;

}

.enter_bottom_left {
    position: absolute;
    top: 59vh;
    left: 1vw;
    width: 48.5vw;
    height: 30vh;
    background-image: url(./img/puleftmidd.png);
    background-size: 48.5vw 30vh;

}

.enter_bottom_right {
    position: absolute;
    top: 59vh;
    left: 50.5vw;
    width: 48.5vw;
    height: 30vh;
    background-image: url(./img/puleftmidd.png);
    background-size: 48.5vw 30vh;


}

.enter_left {
    position: absolute;
    width: 48.5vw;
    height: 54vh;
    left: 1vw;
    top: 1vh;
}

.left_bottom {
    position: absolute;
    width: 48.5vw;
    height: 26.5vh;
    top: 27.5vh;
    background-image: url(./img/pulefttop.png);
    background-size: 49vw 26.5vh;
}

.left_top {
    position: absolute;
    width: 48.5vw;
    height: 26.5vh;
    background-image: url(./img/pulefttop.png);
    background-size: 49vw 26.5vh;
}

.enter_right {
    position: absolute;
    width: 48.5vw;
    height: 54vh;
    left: 50.5vw;
    top: 1vh;

}

.right_left_top {
    position: absolute;
    width: 24vw;
    height: 26.5vh;
    background-image: url(./img/border_bg01.png);
    background-size: 24vw 27vh;
}

.right_left_bottom {
    position: absolute;
    width: 24vw;
    height: 26.5vh;
    top: 27.5vh;
    background-image: url(./img/border_bg01.png);
    background-size: 24vw 27vh;
}

.right_right {
    position: absolute;
    width: 24vw;
    height: 54vh;
    left: 24.5vw;
    background-color: #00000000;
    background-image: url(./img/left1box.png);
    background-size: 24vw 54vh;
    background-repeat: no-repeat;

}
</style>