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


<template>
    <transition name="modal-fade">
        <div class="pop" @click="showPop">
            <div class="modal-content" @click.stop>
                <slot></slot>
                <button @click="showPop">关闭</button>
            </div>
        </div>
    </transition>
</template>

<style scoped>
.pop {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);

    background-color: blueviolet;
    width: 20vw;
    height: 20vh;
}

.modal-content {
    background: rgb(218, 183, 183);
    padding: 1rem;
    border-radius: 4px;
    position: relative;
    width: 50%;
    height: 50%;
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