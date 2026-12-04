<template>
    <div class="pop" @click="showPop">
        <div class="modal-content" @click.stop>
            <div class="pop_infor">
                <span class="title">模块信息:</span>
                <slot name="name"></slot>
                <slot name="phone"></slot>
                <slot name="hometown"></slot>
                <slot name="address"></slot>
                <slot name="Parent_phone"></slot>
                <slot name="teacher"></slot>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    emits: ['showPop'],
    methods: {
        showPop() {
            this.$emit('showPop');
        },
    },
};
</script>


<style scoped lang="less">
.pop {
    position: fixed;
    left: 40%;
    top: 40%;
    width: 20vw;
    height: 40vh;
    background-color: antiquewhite;

    .modal-content {
        position: relative;
        width: 100%;
        height: 100%;
        font-size: 1.8vh;
        font-weight: 600;
        color: rgb(255, 255, 255);
    }

    .pop_infor {
        position: absolute;
        width: 20vw;
        height: 5vh;
        font-size: 2vh;
        top: 1vh;
        left: 2vw;
    }

}
</style>