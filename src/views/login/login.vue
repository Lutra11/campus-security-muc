<template>
    <div id="body">
        <img src="./img/标题.png" class="title">

        <div class="center">
            <div class="usename_password_enter_positon">
                <div class="usename">
                    <input type="text" placeholder="用户名" v-model="usename">
                </div>
                <div class="password">
                    <input type="text" placeholder="密 码" v-model="password">
                </div>
                <div class="enter">
                    <button @click="skip"></button>
                </div>
            </div>
        </div>

    </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

var password = '123456'
var usename = 'admin'
function skip() {
    if (password == '123456' && usename == 'admin') {
        router.push({ path: 'home/main' })
    }
    else {
        alert("用户名或密码错误")
    }
}
</script>

<style scoped lang="less">
#body {
    position: relative;
    overflow: hidden;
    height: 100vh;
    width: 100vw;
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-position: center;
    background-image: url("./img/登录背景.jpg");
}
.title{
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 25vh;
    opacity: 0;
    animation: fadeIn_title 2s forwards;

}
.center {
    position: relative;
    top: 22vh;
    width: 25vw;
    height: 35vh;
    margin: 14vh auto;
    background-image: url(./img/登录框.png);
    background-size: 25vw 35vh;
    opacity: 0;  /* 初始透明度为0 */
    animation: fadeIn 2s forwards; /* 使用fadeIn动画，持续2秒，结束后保持动画最后一帧的样式 */
}

// .top {
//     line-height: 9vh;
//     height: 9vh;
//     font-size: 36px;
//     text-align: center;
//     // line-height: vh;
//     // border-bottom: 2px solid #4b62e195;
//     color: #FFF;
// }
.usename_password_enter_positon{
    position: absolute;
    top: 7vh;
    left: 50%;
    width: 88%;
    transform: translateX(-50%);
}
.usename {
    width: 100%;
    height: 45px;
    margin: 30px auto;
    background-image: url("img/账号框.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
}

.password {
    width: 100%;
    height: 45px;
    margin: 30px auto;
    background-image: url("img/密码框.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;

}

input {
    box-sizing: border-box;
    width: 100%;
    height: 45px;
    padding-left: 95px;
    background: rgba(0, 0, 0, 0);
    border-style: none;
    color: rgb(255, 255, 255);
    font-size: 15px;
    border: 0;
    outline: none;
}

input::placeholder {
    color: rgba(255, 255, 255, 0);
    border-style: none;
}

.enter {
    // border: 2px solid white;
    line-height: 40px;
    margin: 30px auto;
    font-size: 24px;
    text-align: center;

    button {
        width: 15vw;
        height: 4vh;
        background: rgba(0, 0, 0, 0);
        background-image: url(./img/登录按钮\(1\).png);
        background-size: 15vw 4.5vh;
        background-size: 100%;
        background-repeat: no-repeat;
        // transition: all 0.8s;
        color: #ffffff;
        cursor: pointer;
    }

    // button:hover {
    //     color: red;
    //     border-color: red;
    //     background-color: #bbbbbb;
    // }
    button:active {
        color: green;
        border-color: aqua;
    }
}

video {
    position: fixed;
    right: 0px;
    bottom: 0px;
    min-width: 100%;
    min-height: 100%;
    height: auto;
    width: auto;
    /*加滤镜*/
    filter: blur(1px); //背景模糊设置 
    /*-webkit-filter: grayscale(100%);*/
    /*filter:grayscale(100%); //背景灰度设置*/
    z-index: -11
}
source {
    min-width: 100%;
    min-height: 100%;
    height: auto;
    width: auto;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        top: 25vh;
    }

    to {
        opacity: 1;
        top: 22vh;
    }
}
@keyframes fadeIn_title {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}
</style>
