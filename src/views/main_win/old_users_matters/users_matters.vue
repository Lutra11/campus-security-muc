<script setup>
import users_left from './users_left/users_left.vue';
import users_right from './users_right/users_right.vue';
import users_mid from './users_mid/users_mid.vue';
import { ref, onActivated, onDeactivated, onMounted } from 'vue';
const isLeft = ref(false)
const isRight = ref(false)
var ishow = ref(false)


onActivated(() => {
    ishow.value = true
})

onDeactivated(() => {
    ishow.value = false
})

function click_left() {
    isLeft.value = !isLeft.value
}

function click_right() {
    isRight.value = !isRight.value
}

</script>

<template>
    <div class="box">
        <div class="users_map">
            <users_mid></users_mid>
        </div>
        <Transition name="users_left_trans">
            <div v-show="ishow" class="users_left" :class="{ hidden_left: isLeft }">
                <users_left></users_left>
                <button class="left_button" @click="click_left">
                    <DArrowRight class="icon" />收缩
                </button>
            </div>
        </Transition>

        <Transition name="users_right_trans">
            <div v-show="ishow" class="users_right" :class="{ hidden_Right: isRight }">
                <users_right></users_right>
                <button class="right_button" @click="click_right">
                    <DArrowLeft class="icon" />收缩
                </button>
            </div>
        </Transition>
    </div>
</template>

<style scoped lang="less">
* {
    padding: 0px;
    margin: 0px;
}

.box {
    position: relative;
    width: 100vw;
    height: 90vh;
    background-color: aqua;
}





.users_right_trans {
    &-enter-active {
        transition: all 0.3s;
        transform: translateX(100%);
        opacity: 0.5;
    }

    &-enter-to {
        transform: translateX(0%);
        opacity: 1;
    }

    &-leave-active {
        transition: all 0.3s ease-out;
    }

    &-leave-to {
        transform: translateX(100%);
        opacity: 0.5;
    }
}

.users_left_trans {
    &-enter-active {
        transition: all 0.3s;
        transform: translateX(-100%);
        opacity: 0.5;
    }

    &-enter-to {
        transform: translateX(0%);
        opacity: 1;
    }

    &-leave-active {
        transition: all 0.3s ease-out;
    }

    &-leave-to {
        transform: translateX(-100%);
        opacity: 0.5;
    }
}

.hidden_left {
    transform: translateX(-102%);
    opacity: 0.8;
}

.hidden_Right {
    transform: translateX(118%);
    opacity: 0.8;
}


.users_left {
    position: absolute;
    top: 0;
    left: 0;
    transition: all 1s ease-in-out;

    button {
        position: absolute;
        top: 5vh;
        left: 27.5vw;
        width: 1.5vw;
        height: 6vh;
        color: #fff;
        font-weight: 700;
        background-color: #0d5b6ecb;
        cursor: pointer;
    }
}


.users_map {
    position: absolute;
}

.users_right {
    position: fixed;
    right: 0;
    width: 30vw;
    height: 90vh;
    background-color: rgba(0, 0, 0, 0);
    transition: all 1s ease-in-out;

    button {
        position: absolute;
        top: 5vh;
        right: 35.5vw;
        width: 1.5vw;
        height: 6vh;
        font-weight: 700;
        color: #fff;
        background-color: #0d5b6ecb;
        cursor: pointer;
    }
}
</style>