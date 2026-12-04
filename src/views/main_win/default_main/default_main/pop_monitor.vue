<script>
export default {
    emits: ['showPop_monitor'],
    methods: {
        showPop_monitor() {
            this.$emit('showPop_monitor');
        },
        skip_risk_judge() {
            this.$router.push({ path: 'risk' });
        },
    },

};
</script>

<template>
    <transition name="modal-fade">
        <div class="pop" @click="showPop_monitor">
            <div class="modal-content" @click.stop>
                <div class="pop_infor">
                    <span class="title">监控名称:</span>
                    <span>监控#体育馆前</span>
                </div>
                <div class="video">
                    <slot name="video"></slot>
                    <button class="careful" @click="skip_risk_judge">
                        <Pointer class="pointer" />详细<br />信息
                    </button>
                </div>
                <slot></slot>
                <button class="button" @click="showPop_monitor">
                    <Close class="close" />
                </button>

            </div>
        </div>
    </transition>
</template>

<style scoped>
.pop {
    position: fixed;
    top: 37.5vh;
    left: 40vw;
    width: 20vw;
    height: 25vh;

}

.modal-content {
    background-image: url(./img//弹窗.png);
    background-color: #24608869;
    background-size: 20vw 25vh;
    border-radius: 4px;
    position: relative;
    width: 20vw;
    height: 25vh;
}

.pop_infor {
    position: absolute;
    width: 20vw;
    height: 4vh;
    font-size: 1.7vh;
    color: aliceblue;
    font-weight: 600;
    font-size: 1.8vh;
    text-align: center;
}

.video {
    position: absolute;
    top: 3vh;
    left: 1vw;
    width: 18vw;
    height: 21vh;

}

.button {
    position: absolute;
    width: 2vw;
    height: 2vw;
    right: 0;
    background-color: #0000;
    cursor: pointer;

}

.close {
    color: rgb(255, 255, 255);
}

.close:hover {
    color: rgb(255, 0, 0);
}

.careful {
    position: absolute;
    color: rgb(255, 255, 255);
    width: 3.5vw;
    height: 3.5vh;
    bottom: 0.7vh;
    right: 0;
    text-align: right;
    cursor: pointer;
    background-color: #a1ad309c;
}

.pointer {
    position: absolute;
    width: 3vh;
    left: 0vh;
    top: 0.3vh;
}

.careful:hover {
    background-color: #3aaaff8e;
}



.modal-fade-enter-active,
.modal-fade-leave-active {
    transition: opacity 1s;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
    opacity: 0;
}
</style>