<script>
export default {
    emits: ['showPop_message'],
    methods: {
        showPop_message() {
            this.$emit('showPop_message');
        },
    },
};


</script>

<template>
    <transition name="modal-fade">
        <div class="pop" @click="showPop_message">
            <div class="modal-content" @click.stop>

                <div class="pop_infor_class">
                    <div class="img"></div>
                    <span class="title">类型:</span>
                    <div class="class">
                        <slot name="class"></slot>
                    </div>
                </div>
                <div class="pop_infor_photo">
                    <span class="title"></span>
                    <slot name="image"></slot>
                </div>
                <div class="pop_infor_decrisbe">
                    <div class="img"></div>
                    <span class="title">描述:</span>
                    <div class="decribe"><slot name="describe"></slot></div>
                </div>
                <div class="pop_infor_time">
                    <div class="img"></div>
                    <span class="title">时间:</span>
                    <div class="time">
                        <slot name="time"></slot>
                    </div>
                </div>
                <div class="pop_infor_submit">
                    <div class="img"></div>
                    <span class="title">提交人:</span>
                    <div class="submitter">
                        <slot name="submitter"></slot>
                    </div>
                </div>
                <button class="button" @click="showPop_message">
                    <Close class="close" />
                </button>
            </div>
        </div>
    </transition>
</template>

<style scoped lang="less">
.pop {
    position: fixed;
    top: 37.5vh;
    left: 40vw;
    width: 20vw;
    height: 25vh;
    color: aliceblue;
}

.modal-content {
    border-radius: 4px;
    position: relative;
    width: 25vw;
    height: 25vh;
    background-image: url(./img/弹窗.png);
    background-size: 25vw 25vh;
    color: #00d6fe;
    font-size: 1.8vh;
    font-weight: 600;
    background-color: #0e598b69;
}

.pop_infor_photo {
    position: absolute;
    width: 11vw;
    height: 12vh;
    left: 1vw;
    top: 2vh;
}

.pop_infor_class {
    position: absolute;
    top: 15vh;
    left: 0.3vw;
    width: 8vw;
    height: 9vh;
    font-size: 1.8vh;
    background-size: 8vw 9vh;
   background-color: rgba(37, 59, 92, 0.452);
    .img {
        position: absolute;
        right: 0.3vw;
        top: 0.5vh;
        width: 1.5vw;
        height: 1.5vw;
        background-image: url(./img/类型.png);
        background-size: 1.4vw 1.4vw;
        background-repeat: no-repeat;
    }

    .title {
        position: absolute;
        top: 1.5vh;
        left: 1vw;
        font-size: 0.9vw;
        color:#7bcaee
    }

    .class {
        position: absolute;
        left: 1vw;
        top: 3.5vh;
        font-size: 1.2vw;
        color: #ffffff;
    }
}

.pop_infor_submit {
    position: absolute;
    top: 15vh;
    left: 8.5vw;
    width: 8vw;
    height: 9vh;
    font-size: 1.8vh;
    // background-color: #06163850;
    background-color: rgba(7, 29, 61, 0.452);
    .img {
        position: absolute;
        right: 0.3vw;
        top: 0.5vh;
        width: 1.5vw;
        height: 1.5vw;
        background-image: url(./img//我的.png);
        background-size: 1.5vw 1.5vw;
    }

    .title {
        position: absolute;
        top: 1.5vh;
        left: 1vw;
        font-size: 0.9vw;
        color:#7bcaee;
    }

    .submitter {
        position: absolute;
        left: 1vw;
        top: 4vh;
        font-size: 1.2vw;
        color: #ffffff
    }
}



.pop_infor_time {
    position: absolute;
    left: 16.8vw;
    top: 15vh;
    width: 8vw;
    height: 9vh;
    // background-color: #01113471;
    background-color: rgba(7, 29, 61, 0.452);
    .img {
        position: absolute;
        right: 0.3vw;
        top: 0.5vh;
        width: 1.5vw;
        height: 1.5vw;
        background-image: url(./img/time.png);
        background-size: 1.5vw 1.5vw;
    }

    .title {
        position: absolute;
        top: 1.5vh;
        left: 1vw;
        font-size: 0.9vw;
        color:#7bcaee
    }

    .time {
        position: absolute;
        left: 1vw;
        top: 4vh;
        font-size: 1.2vw;
        color: #ffffff;
    }
}


.pop_infor_decrisbe {
    position: absolute;
    left: 13vw;
    top: 2vh;
    width: 11vw;
    height: 12vh;
    font-size: 1.8vh;
    background-color: rgba(7, 29, 61, 0.452);

    .img {
        position: absolute;
        right: 0.5vw;
        width: 1.5vw;
        height: 1.5vw;
        background-image: url(./img/描述.png);
        background-size: 1.5vw 1.5vw;
    }

    .title {
        position: absolute;
        top: 1.5vh;
        left: 1vw;
        font-size: 0.9vw;
        color:#7bcaee
    }

    .decribe{
        position: absolute;
        left: 1.5vw;
        top: 4.5vh;
        font-size: 1.25vw;
        color: #cc9e32;
    }
}

.button {
    position: absolute;
    width: 2vw;
    height: 2vw;
    right: 0;
    top: -0.6vh;
    background-color: #0000;
    cursor: pointer;
}

.close {
    color: rgb(255, 255, 255);
}

.close:hover {
    color: rgb(255, 0, 0);
}

.modal-fade-enter-active,
.modal-fade-leave-active {
    transition: opacity 1s;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
    opacity: 0;
}</style>