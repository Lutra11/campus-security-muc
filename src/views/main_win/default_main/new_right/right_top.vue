<template>
    <div class="mid_box">
        <img src="./img/监控_标题分割线.png" class="img_title">
        <span class="title_style">地图导航</span>
        <div class="box">
            <div class="map_box">
                <img class="campus_map" src="./img/清晰校园地图与功能分区示意.png" alt="校园地图与功能分区示意图">
                <span>校园功能分区示意</span>
            </div>
        </div>
    </div>
</template>
<script>

</script>

<style scoped lang="less">
.mid_box {
    position: relative;
    top: 0.8vh;
    width: 20vw;
    height: 29vh;
    z-index: 12;
    background: rgba(255, 255, 255, 0);
}

.img_title {
    position: absolute;
    top: 1vh;
    left: 0.3vw;
    width: 19.2vw;
    height: auto;
    z-index: 16;
}
.title_style {
    position: absolute;
    left: 2vw;
    top: 1.4vh;
    z-index: 20;
    font-family: 'albb';
    font-size: 1vw;
    color: rgb(255, 255, 255);
    font-weight: 600;
    letter-spacing: 1px;
    //text-shadow: 0 0 5px white,0 0 50px white;
}

.box {
    position: absolute;
    top: 6vh;
    width: 19vw;
    height: 22vh;
    left: 0.5vw;
    background: rgba(245, 222, 179, 0);
    font-family: 'albb';
    font-weight: 500;
    Letter-spacing: 1px;
    font-size: 1.3vh;
    color: white;
}

.map_box {
    position: absolute;
    width: 19vw;
    height: 22vh;

    .campus_map {
        width: 100%;
        height: 19.4vh;
        object-fit: contain;
        border: 1px solid rgba(255, 255, 255, 0.25);
        background: rgba(15, 37, 66, 0.35);
    }

    span {
        position: absolute;
        bottom: 0vh;
        width: 100%;
        height: 2.6vh;
        background: rgba(0, 0, 0, 0.555);
        line-height: 2.6vh;
        text-align: center;
        display: block;
    }
}</style>
