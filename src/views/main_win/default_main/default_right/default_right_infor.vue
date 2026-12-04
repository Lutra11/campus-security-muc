<template>
    <div class="default_right_infor">
        <img src="./img/工具_标题分割线.png" class="img_title">
        <span class="title_style">工具栏</span>
        <!-- 跳转地点选择 时间更改 -->
        <div class="goto_place">
            <div>
                <span class="goto_place_text">跳转地点:</span>
                <select class="goto_place_select" v-model="selected">
                    <option v-for="option in options" :value="option" :key="option">
                        {{ option }}
                    </option>
                </select>
                <button class="goto_place_select_button" @click="fly_to">点击跳转</button>
            </div>
            <div style="position: absolute;top: 4.5vh;">
                <span class="day_select_text">切换时间:</span>
                <select class="goto_place_select" v-model="time">
                    <option v-for="day in days" :value="day" :key="day">
                        {{ day }}
                    </option>
                </select>
                <button class="goto_place_select_button" @click="set_time">更改时间</button>
            </div>
        </div>
        <!-- 工具 第一排 -->
        <div class="tool_box_top">
            <div class="first_div" @click="highting" :class="{ isActive: isClass.highting }">
                <img src="./img/灯泡.png" class="first_img">
                <span class="first_span">选择<br>高亮</span>
            </div>
            <div class="two_div" @click="hide_by_region('东区')" :class="{ isActive: isClass.region_east }">
                <img src="./img/隐藏.png" class="first_img">
                <span class="first_span">隐藏<br>东区</span>
            </div>
            <div class="three_div" @click="hide_by_region('西区')" :class="{ isActive: isClass.region_west }">
                <img src="./img/隐藏.png" class="first_img">
                <span class="first_span">隐藏<br>西区</span>
            </div>
            <div class="four_div" @click="hide_by_click" :class="{ isActive: isClass.hide }">
                <img src="./img/隐藏.png" class="first_img">
                <span class="first_span">点击<br>隐藏</span>
            </div>
        </div>
        <!-- 工具 第二排 -->
        <div class="tool_box_bottom"  @click="de_hide" :class="{ isActive: isClass.de_hide }">
            <div class="first_div">
                <img src="./img/灯泡.png" class="first_img">
                <span class="first_span">显示<br>全部</span>
            </div>
            <div class="two_div" @click="set_sun" :class="{ isActive: isClass.set_sun }">
                <img src="./img/阴影.png" class="first_img">
                <span class="first_span">添加<br>阴影</span>
            </div>
            <div class="three_div" @click="set_key" :class="{ isActive: isClass.set_key }">
                <img src="./img/键盘.png" class="first_img">
                <span class="first_span">键盘<br>控制</span>
            </div>
            <div class="four_div"  @click="set_label" :class="{ isActive: isClass.set_label }">
                <img src="./img/文本.png" class="first_img">
                <span class="first_span">地点<br>标签</span>
            </div>
        </div>

        <!-- <div class="fuction">
            <select class="position" v-model="selected">
                <option v-for="option in options" :value="option" :key="option">
                    {{ option }}
                </option>
            </select>
            <button class="but1" @click="fly_to">跳转至</button>
            <select class="time" v-model="time">
                <option v-for="day in days" :value="day" :key="day">
                    {{ day }}
                </option>
            </select>
            <button class="but2" @click="set_time">时间</button>
        </div> -->
        <!-- <div class="tool">
            <button class="button1" @click="highting" :class="{ isActive: isClass.highting }">高亮<br/>显示</button>
            <button class="button2" @click="hide_by_region('东区')" :class="{ isActive: isClass.region_east }">隐藏<br/>东区</button>
            <button class="button3" @click="hide_by_region('西区')" :class="{ isActive: isClass.region_west }">隐藏<br/>西区</button>
            <button class="button4" @click="hide_by_click" :class="{ isActive: isClass.hide }">点击<br /> 隐藏</button>
            <button class="button5" @click="de_hide" :class="{ isActive: isClass.de_hide }">显示<br />全部</button>
            <button class="button6" @click="set_sun" :class="{ isActive: isClass.set_sun }">设置<br />阴影</button>
            <button class="button7" @click="set_key" :class="{ isActive: isClass.set_key }">键盘<br />控制</button>
            <button class="button8" @click="set_label" :class="{ isActive: isClass.set_label }">显示<br />标签</button>
        </div> -->
        <!-- <div class="mode">
            <button class="button" @click="toggleDrawer">
                工具栏
                <Tools class="icon_tool" />
            </button>
        </div> -->
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue';

var isClass = reactive({
    highting: false,
    region_east: false,
    region_west: false,
    hide: false,
    de_hide: false,
    set_sun: false,
    set_key: false,
    set_label: false
})

const options = ["前门", "风雨操场", "新图书馆", "东区排球场", "东区篮球场", "西区教学楼", "后门", "西区宿舍", "西区操场", "东区俯视", "西区俯视"]
var selected = "前门"
const days = ["早晨", "上午", "中午", "下午", "傍晚"]
var time = "上午"
const emit = defineEmits(['fly_to', "highting", "hide_by_region", "hide_by_click", "de_hide", "set_sun", "set_time", "set_key", "set_label"])

function set_time() {
    emit('set_time', time)
}

function fly_to() {
    emit('fly_to', selected)
}

function highting() {
    isClass.highting = !isClass.highting
    emit('highting')
}

function hide_by_region(region) {
    if (region == "东区") {
        isClass.region_east = !isClass.region_east
    } else if (region == "西区") {
        isClass.region_west = !isClass.region_west
    }
    emit('hide_by_region', region)
}

function hide_by_click() {
    isClass.hide = !isClass.hide
    emit('hide_by_click')
}
function unActive() {
    isClass.hide = false
}
defineExpose({ unActive })

function de_hide() {
    isClass.region_east = false
    isClass.region_west = false
    emit('de_hide')
}

function set_sun() {
    isClass.set_sun = !isClass.set_sun
    emit('set_sun')
}


function set_key() {
    isClass.set_key = !isClass.set_key
    emit('set_key')
}

function set_label() {
    isClass.set_label = !isClass.set_label
    emit('set_label')
}

const isOpen = ref(false);

function toggleDrawer() {
    isOpen.value = !isOpen.value;
}
</script>

<style scoped lang="less">
.default_right_infor {
    position: absolute;
    bottom: 1vh;
    left: 0.5vw;
    width: 19vw;
    height: 29vh;
    background-color: rgba(245, 222, 179, 0);
    z-index: 20;
}

.img_title {
    position: absolute;
    top: 0vh;
    left: 0vw;
    width: 19vw;
    height: auto;
    z-index: 20;
}

.title_style {
    position: absolute;
    left: 1.6vw;
    top: 0.4vh;
    z-index: 20;
    font-family: 'albb';
    font-size: 1vw;
    color: rgb(255, 255, 255);
    font-weight: 600;
    letter-spacing: 1px;
    //text-shadow: 0 0 5px white,0 0 50px white;
}

.goto_place {
    position: absolute;
    top: 5vh;
    left: 0.8vw;
    width: 19vw;
    height: 10vh;
    background: rgba(255, 192, 203, 0);

    // 地点跳转
    .goto_place_text {
        position: absolute;
        top: 0.5vh;
        left: 0vw;
        color: rgb(255, 255, 255);
        font-family: 'ziku';
        font-size: 1em;
        letter-spacing: 2px;
    }

    .goto_place_select {
        position: absolute;
        left: 5vw;
        background-color: rgba(43, 135, 158, 0.2);
        border: 1px solid rgba(43, 135, 158, 0.8);
        color: rgba(255, 255, 255, 0.658);
        padding: 5px 10px;
        font-size: 0.8em;
        cursor: pointer;
        font-family: 'ziku';
        letter-spacing: 1px;
        border-radius: 3px;
        width: 8vw;
        height: 3vh;

        &:focus {
            outline: none;
            // 去掉点击的阴影
        }
    }

    option {
        background-color: none;
        /* 设置背景色为黑色 */
        color: rgb(82, 82, 82);
        /* 设置文本颜色为白色 */
        padding: 5px;
        /* 添加一些内边距 */
    }

    .goto_place_select_button {
        position: absolute;
        left: 13.5vw;
        width: 4vw;
        height: 3vh;
        background: rgba(32, 113, 133, 0.596);
        text-align: center;
        line-height: 3vh;
        color: rgba(255, 255, 255, 0.904);
        font-family: 'ziku';
        font-size: 0.8em;
        letter-spacing: 2px;
        border-radius: 3px;
        cursor: pointer;

        &:hover {
            background: rgba(32, 113, 133, 0.801)
        }
    }

    // 时间跳转
    .day_select_text {
        position: absolute;
        top: 0.5vh;
        left: 0vw;
        color: rgb(255, 255, 255);
        font-family: 'ziku';
        font-size: 1em;
        letter-spacing: 2px;
        width: 5vw;
    }

}

.tool_box_top {
    position: absolute;
    top: 15.5vh;
    left: 0.3vw;
    width: 18vw;
    height: auto;
    background: rgba(255, 192, 203, 0);
    color: rgba(255, 255, 255, 0.712);
    font-family: 'albb';
    font-weight: 700;
    font-size: 0.8em;
    letter-spacing: 1.5px;

    div {
        position: relative;
        margin-left: 9px;
        float: left;
        width: 4vw;
        height: 4.5vh;
        background: rgba(43, 135, 158, 0.8);
        border-radius: 5px;
        cursor: pointer;
    }

    .first_div:hover {
        color: rgb(255, 255, 255);

        .first_img {
            animation: rotate360 0.4s linear;
            opacity: 1;
        }
    }
    .first_div.isActive {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }

    .two_div:hover {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }
    .two_div.isActive {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }

    .three_div:hover {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }
     .three_div.isActive {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }

    .four_div:hover {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }
    .four_div.isActive {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }


    .first_span {
        position: absolute;
        right: 0.5vw;
        top: 0.7vh;
    }

    .first_img {
        position: absolute;
        left: 0.3vw;
        top: 0.8vh;
        height: 3vh;
        width: auto;
        opacity: 0.5;
    }

}
.tool_box_bottom {
    position: absolute;
    top: 22vh;
    left: 0.3vw;
    width: 18vw;
    height: auto;
    background: rgba(255, 192, 203, 0);
    color: rgba(255, 255, 255, 0.712);
    font-family: 'albb';
    font-weight: 700;
    font-size: 0.8em;
    letter-spacing: 1.5px;

    div {
        position: relative;
        margin-left: 9px;
        float: left;
        width: 4vw;
        height: 4.5vh;
        background: rgba(43, 135, 158, 0.8);
        border-radius: 5px;
        cursor: pointer;
    }

    .first_div:hover {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }
    .first_div.isActive {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }

    .two_div:hover {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }
    .two_div.isActive {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }

    .three_div:hover {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }
     .three_div.isActive {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }

    .four_div:hover {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }
    .four_div.isActive {
        color: rgb(255, 255, 255);

        .first_img {
            opacity: 1;
            animation: rotate360 0.4s linear;
        }
    }


    .first_span {
        position: absolute;
        right: 0.5vw;
        top: 0.7vh;
    }

    .first_img {
        position: absolute;
        left: 0.3vw;
        top: 0.8vh;
        height: 3vh;
        width: auto;
        opacity: 0.5;
    }

}
@keyframes rotate360 {
  from {
    transform: rotateY(0deg);
  }
  to {
    transform: rotateY(360deg);
  }
}

</style> 