<template>
    <div class="index_bar">
        <!-- <div id="title" style="text-shadow: -1px -1px #000, 0.5px 0.5px #fff;">校园安全信息管理系统</div> -->

        <!-- ↓管理员头像 -->
        <div style="position: absolute;left: 1vw;top: 1.5vh;z-index: 51;">
            <el-avatar :size="40" :src="circleUrl" />
            <span style="position: fixed;color: white;left: 3.6vw;top: 1.2vh;font-size: 15px;">管理员▼</span>
            <span style="position: fixed;color: rgb(225, 228, 112);;left: 3.6vw;top: 3.7vh;font-size: 12px;">欢迎登录！</span>
        </div>

        <div style="position: absolute;right: 0vw;top: 2vh;z-index: 51;">
            <weather></weather>
        </div>

        <Time id="Time"></Time>

        <div style="font-family: ziku;color: white;letter-spacing: 1px;font-size:20px;line-height: 2vh;">
            <span class="main_style" @click="father('main')" :class="{ selected: isMain }">安全概况<div
                    class="main_style_bottom">—</div></span>
            <span class="risk_style" @click="father('risk')" :class="{ selected: isRisk }">危险预警
                <div class="risk_style_bottom">—</div>
            </span>
            <span class="users_style" @click="father('spatial')" :class="{ selected: isSpatial }">应急处理
                <div class="users_style_bottom">—</div>
            </span>
            <span class="enter_style" @click="father('personnel')" :class="{ selected: isPersonnel }">安保巡逻
                <div class="enter_style_bottom">—</div>
            </span>
            <span class="spatial_style" @click="father('statistics')" :class="{ selected: isUsers }">案件分析
                <div class="spatial_style_bottom">—</div>
            </span>
            <span class="personnel_style" @click="father('opinion')" :class="{ selected: isEnter }">舆情安全
                <div class="personnel_style_bottom">—</div>
            </span>
        </div>

    </div>
</template>

<script setup>
import Time from './time_data.vue'
import weather from './weather.vue'
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
import { useStore } from 'vuex'
const store = useStore()

var isMain = ref(false)
var isRisk = ref(false)
var isSpatial = ref(false)
var isPersonnel = ref(false)
var isUsers = ref(false)
var isEnter = ref(false)
var circleUrl = ref(require('@/assets/icon/猫猫.jpg'))

function change_light() {
    let current = router.currentRoute.value.fullPath
    isMain.value = false
    isRisk.value = false
    isSpatial.value = false
    isPersonnel.value = false
    isUsers.value = false
    isEnter.value = false
    if (current.includes("main")) {
        isMain.value = true
    } else if (current.includes("risk")) {
        isRisk.value = true
    } else if (current.includes("spatial")) {
        isSpatial.value = true
    } else if (current.includes("personnel")) {
        isPersonnel.value = true
    } else if (current.includes("statistics")) {
        isUsers.value = true
    } else if (current.includes("opinion")) {
        isEnter.value = true
    }
}

onMounted(() => {
    change_light()
    // console.log("第一个按钮",isMain.value)
})

router.afterEach((to, from) => {
    change_light()
})

function father(click_router) {
    let path = "/home/" + click_router
    router.push({ path: path })
    // console.log("点击了第一个按钮",isMain.value)
}
</script>

<style scoped lang="less">
.index_bar {
    position: relative;
    background-image: url(./img/导航栏.png);
    background-size: 100vw 7vh;
    width: 100vw;
    height: 7vh;
    text-align: center;
    // font-size: 1.6em;
    z-index: 50;
}

.main_style {
    position: absolute;
    left: 11vw;
    top: 2.1vh;
    z-index: 51;
    transition: 0.2s;
    cursor: pointer;

    .main_style_bottom {
        opacity: 0;
    }

    &.selected {
        color: rgb(225, 228, 112);
        scale: 1.05;

        .main_style_bottom {
            opacity: 1;
        }
    }

    &:hover {
        color: rgb(225, 228, 112);
        scale: 1.05;

        .main_style_bottom {
            opacity: 0;
            animation: fadeIn_index_bar 0.3s forwards;
        }
    }

}

.risk_style {
    position: absolute;
    left: 18vw;
    top: 2.1vh;
    z-index: 51;
    transition: 0.2s;
    cursor: pointer;

    .risk_style_bottom {
        opacity: 0;
    }

    &.selected {
        color: rgb(225, 228, 112);
        scale: 1.05;

        .risk_style_bottom {
            opacity: 1;
        }
    }

    &:hover {
        color: rgb(225, 228, 112);
        scale: 1.05;

        .risk_style_bottom {
            opacity: 0;
            animation: fadeIn_index_bar 0.3s forwards;
        }
    }

}

.users_style {
    position: absolute;
    left: 25vw;
    top: 2.1vh;
    z-index: 51;
    transition: 0.2s;
    cursor: pointer;

    .users_style_bottom {
        opacity: 0;
    }

    &.selected {
        color: rgb(225, 228, 112);
        scale: 1.05;

        .users_style_bottom {
            opacity: 1;
        }
    }

    &:hover {
        color: rgb(225, 228, 112);
        scale: 1.05;

        .users_style_bottom {
            opacity: 0;
            animation: fadeIn_index_bar 0.3s forwards;
        }
    }

}

.enter_style {
    position: absolute;
    right: 25vw;
    top: 2.1vh;
    z-index: 51;
    transition: 0.2s;
    cursor: pointer;

    .enter_style_bottom {
        opacity: 0;
    }

    &.selected {
        color: rgb(225, 228, 112);
        scale: 1.05;

        .enter_style_bottom {
            opacity: 1;
        }
    }

    &:hover {
        color: rgb(225, 228, 112);
        scale: 1.05;

        .enter_style_bottom {
            opacity: 0;
            animation: fadeIn_index_bar 0.3s forwards;
        }
    }
}

.spatial_style {
    position: absolute;
    right: 18vw;
    top: 2.1vh;
    z-index: 51;
    transition: 0.2s;
    cursor: pointer;

    .spatial_style_bottom {
        opacity: 0;
    }

    &.selected {
        color: rgb(225, 228, 112);
        scale: 1.05;

        .spatial_style_bottom {
            opacity: 1;
        }
    }

    &:hover {
        color: rgb(225, 228, 112);
        scale: 1.05;

        .spatial_style_bottom {
            opacity: 0;
            animation: fadeIn_index_bar 0.3s forwards;
        }
    }
}

.personnel_style {
    position: absolute;
    right: 11vw;
    top: 2.1vh;
    z-index: 51;
    transition: 0.2s;
    cursor: pointer;

    .personnel_style_bottom {
        opacity: 0;
    }

    &.selected {
        color: rgb(225, 228, 112);
        scale: 1.05;

        .personnel_style_bottom {
            opacity: 1;
        }
    }

    &:hover {
        color: rgb(225, 228, 112);
        scale: 1.05;

        .personnel_style_bottom {
            opacity: 0;
            animation: fadeIn_index_bar 0.3s forwards;
        }
    }
}

@keyframes fadeIn_index_bar {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

// #title {
//     position: absolute;
//     color: aliceblue;
//     right: 50vw;
//     top: 1vh;
//     font-size: 4vh;
//     margin-right: -5em;
// }

#Time {
    position: absolute;
    right: 1vw;
    top: 1vh;
    color: aliceblue;
    z-index: 51;
}


// button {
//     position: absolute;
//     color: white;
//     font-size: 2vh;
//     top: 4vh;
//     width: 6vw;
//     height: 5vh;
//     background: #fffec000;
//     transition: all 0.2s;
//     background-image: url(./img/bnt.png);
//     background-size: 6vw 5vh;
//     background-repeat: no-repeat;
// }

// button:hover {

//     transform: scale(1.08);
//     background-image: url(./img/bnt1.png);
// }

// button:active {
//     background-image: url(./img/bnt2.png);
// }



// .left-1 {
//     left: 4vw;
//     border: 2px solid v-bind("button_active1");

//     &.selected {
//         border: solid 2px rgb(102, 189, 255);
//     }
// }

// .left-2 {
//     left: 14vw;
//     border: 2px solid v-bind("button_active2");

//     &.selected {
//         border: solid 2px rgb(102, 189, 255);
//     }
// }

// .left-3 {
//     right: 14vw;
//     border: 2px solid v-bind("button_active3");

//     &.selected {
//         border: solid 2px rgb(102, 189, 255);
//     }
// }



// .right-1 {
//     left: 24vw;
//     border: 2px solid v-bind("button_active4");

//     &.selected {
//         border: solid 2px rgb(102, 189, 255);
//     }
// }

// .right-2 {
//     right: 24vw;
//     border: 2px solid v-bind("button_active5");

//     &.selected {
//         border: solid 2px rgb(102, 189, 255);
//     }
// }

// .right-3 {
//     right: 4vw;
//     border: 2px solid v-bind("button_active6");

//     &.selected {
//         border: solid 2px rgb(102, 189, 255);
//     }
// }
</style>
