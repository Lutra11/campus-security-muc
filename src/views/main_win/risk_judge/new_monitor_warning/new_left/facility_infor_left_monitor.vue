<template>
    <div class="top_box">
        <div>
            <img src="./img/设备_标题分割线.png"
                style="position: absolute;left: 0.4vw;top: 2.2vh;z-index: 15;width: 19vw;height: auto;">

            <span class="title_style">监控设施</span>
        </div>
        <div class="box">
            <div class="top_img">
                <span class="normal_facility">128</span>
                <span class="abnormal_facility">3</span>
                <span class="repairing">2</span>
            </div>
            <div class="bottom_img">
                <span class="normal_franes">123</span>
                <span class="abnormal_franes">5</span>
                <span class="repair_number">57</span>
            </div>
        </div>

    </div>
</template>

<script setup>

</script>

<style scoped lang="less">
.top_box {
    position: absolute;
    width: 20vw;
    height: 18vh;
}

.title_style {
    position: absolute;
    left: 2vw;
    top: 2.65vh;
    z-index: 16;
    font-family: 'albb';
    font-size: 1vw;
    color: white;
    font-weight: 600;
    letter-spacing: 1px;
}

span {
    position: absolute;
    color: aliceblue;
    font-size: 1.3vw;
    font-family: 'shuzi';

   // text-shadow: 0 0 5px white,0 0 50px white;
    
}

.top_img {
    position: absolute;
    top: 6.5vh;
    left: 0.4vw;
    width: 19vw;
    height: 29vh;
    background-image: url(./img/监控第一排卡片.png);
    background-size: 19vw auto;
    background-repeat: no-repeat;
    z-index: 15;

    .normal_facility {
        left: 2.5vw;
        top: 1vh;
    }

    .abnormal_facility {
        left: 9vw;
        top: 1vh;

    }

    .repairing {
        left: 15.3vw;
        top: 1vh;
    }
}

.bottom_img {
    position: absolute;
    top: 13.5vh;
    left: 0.4vw;
    width: 19vw;
    height: 29vh;
    background-image: url(./img/监控第二排卡片.png);
    background-size: 19vw auto;
    background-repeat: no-repeat;
    z-index: 15;

    .normal_franes {
        left: 2.5vw;
        top: 1vh;

    }

    .abnormal_franes {
        left: 9vw;
        top: 1vh;
    }

    .repair_number {
        left: 15.3vw;
        top: 1vh;
    }
}
</style>