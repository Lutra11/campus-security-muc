<template>
    <div class="top_box">
        <div class="care_box">
            <div class="v_for" v-for="(item, index) in list" :key="index">
                <span class="care">
                    <div class="care_column">
                        <div class="box_img">
                            <img :src=item.pic class="img">
                        </div>
                    </div>
                    <div class="care_column">
                        {{ item.name }}
                    </div>
                    <div class="care_column">
                        {{ item.phone }}
                    </div>
                    <div class="care_column" ref='is_state'>
                        {{ item.state }}
                    </div>
                    <div class="care_column">
                        <div>
                            <input v-model="item.site" :disabled="item.input_disable" />
                        </div>
                    </div>
                    <div class="care_column">
                        <div>
                            <input v-model="item.time" :disabled="item.input_disable" />
                        </div>
                    </div>
                    <div class="care_column">
                        <div>
                            <span @click="is_item(index)" class="click_change" onselectstart="return false;">{{ item.input_text }}</span>
                        </div>
                    </div>
                </span>
            </div>
        </div>
    </div>
</template>



<script setup>
import { onMounted, ref, reactive, toRefs } from 'vue'
const is_state = ref(null)
const list = reactive(
    [
        {
            name: "郑东河",
            state: "值班中",
            site: "后山区域",
            time: "7:00-19:00",
            pic: require('../img/人员1.jpg'),
            phone: "16576983487",
            input_disable: true,
            input_text: "修改",

        },
        {
            name: "朱小明",
            state: "休息中",
            site: "后山区域",
            time: "7:00-19:00",
            pic: require('../img/人员1.jpg'),
            phone: "14526354875",
            input_disable: true,
            input_text: "修改"

        },
        {
            name: "袁小帅",
            state: "异常",
            site: "后山区域",
            time: "7:00-19:00",
            pic: require('../img/人员1.jpg'),
            phone: "14526354875",
            input_disable: true,
            input_text: "修改"

        },
        {
            name: "俞小峰",
            state: "异常",
            site: "后山区域",
            time: "7:00-19:00",
            pic: require('../img/人员1.jpg'),
            phone: "14526354875",
            input_disable: true,
            input_text: "修改"

        },
        {
            name: "谢小杰",
            state: "值班中",
            site: "后山区域",
            time: "7:00-19:00",
            pic: require('../img/人员1.jpg'),
            phone: "14526354875",
            input_disable: true,
            input_text: "修改"

        },
        {
            name: "徐大虾",
            state: "值班中",
            site: "后山区域",
            time: "7:00-19:00",
            pic: require('../img/人员1.jpg'),
            phone: "14526354875",
            input_disable: true,
            input_text: "修改"

        },
    ],
)
// const { list } = toRefs(state)

function is_item(index) {
    if (list[index].input_text == '修改') {
        list[index].input_text = '保存'
        list[index].input_disable = !list[index].input_disable
    } else {
        list[index].input_text = '修改'
        list[index].input_disable = !list[index].input_disable
    }

}
onMounted(() => {
    for (let i = 0; i < is_state.value.length; i++) {
        if (is_state.value[i].innerHTML == '异常') {
            is_state.value[i].style.color = 'rgb(255, 80, 80)'
        }else if(is_state.value[i].innerHTML == '值班中'){
            is_state.value[i].style.color = 'rgba(24, 160, 24)'
        }
    }
})

</script>

<style scoped lang="less">
.top_box {
    position: relative;
    top: 2vh;
    left: 0.5vw;
    width: 19vw;
    height: 16vh;
    background: rgba(255, 255, 255, 0);
    z-index: 20;
}

.care_box {
    position: absolute;
    top: 0vh;
    left: 0;
    width: 40vw;
    height: 20vh;
    overflow: auto;
    overflow-x: scroll;
    overflow-y: scroll;


    .v_for {
        &:nth-child(2n) {
            background: rgba(15, 104, 156, 0.623);
            transition: 0.5s;

            &:hover {
                background: rgba(7, 57, 114, 0.76);
            }
        }

        &:nth-child(2n-1) {
            background: rgba(12, 80, 158, 0.705);
            transition: 0.5s;

            &:hover {
                background: rgba(7, 57, 114, 0.76);
            }
        }

        .care {
            // position: absolute;
            width: 40vw;
            height: auto;
            background: rgba(245, 222, 179, 0);
            display: flex;
            color: white;
            font-size: 0.8em;
            font-family: 'albb';
            font-weight: 600;
            margin-bottom: 0px;

            .care_column {
                flex: 6;
                line-height: 6vh;
                text-align: center;
                .box_img {
                    position: absolute;
                }
                .img {
                    margin: 5px;
                    width: 2vw;
                    height: 5vh;
                }
                .click_change{
                    width: 3vw;
                    height: 2vh;
                    background: rgba(255, 255, 255, 0.541);
                    padding: 5px;
                    cursor: pointer;
                    border-radius: 2px;
                    &:hover{
                        background: rgba(255, 255, 255, 0.76);
                    }
                }
                &:nth-child(1) {
                    flex: 2;

                }
                &:nth-child(2) {
                    flex: 4;

                }
                &:nth-child(3) {
                    flex: 4;

                }
                &:nth-child(4) {
                    flex: 4;

                }
                &:nth-child(5) {
                    flex: 4;
                }

                &:nth-child(6) {
                    flex: 12;
                }
                &:nth-child(7) {
                    flex: 4;
                }
            }


        }
    }
}



/*定义滚动条的高宽*/
::-webkit-scrollbar {
    width: 6px;
    height: 1px;
}

/*CSS的坐标系，左上角为(0,0),往右往下为增加，往上往左为减少*/
/*显示滚动条上方的渐增按钮*/
::-webkit-scrollbar-button:start:decrement,
/*显示滚动条上方的渐减按钮*/
::-webkit-scrollbar-button:end:increment {
    display: none;
}

/*隐藏滚动条上方的渐增按钮*/
::-webkit-scrollbar-button:vertical:start:increment,
::-webkit-scrollbar-button:vertical:end:decrement {
    display: none;
}

/* 垂直滚动条的第三层轨道的上段 */
::-webkit-scrollbar-track-piece:vertical:start {
    background: rgba(145, 145, 145, 0.555);
    background-repeat: no-repeat, repeat-y;
}

/* 垂直滚动条的第三层轨道的下段 */
::-webkit-scrollbar-track-piece:vertical:end {
    background: rgba(145, 145, 145, 0.555);
    background-repeat: no-repeat, repeat-y;
    background-position: bottom left, 0 0;
}

/* 垂直滚动条的滑动块 */
::-webkit-scrollbar-thumb:vertical {
    min-height: 40px;
    height: auto;
    max-height: 60px;
    overflow: hidden;
    border-radius: 3px;
    background-size: top 100%;
    background-color: rgba(240, 248, 255, 0.76);
}
</style>