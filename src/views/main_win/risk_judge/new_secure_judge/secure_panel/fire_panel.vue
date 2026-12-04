<template>
    <div class="fire_panel">
        <div class="left_box">
            <span class="title">重点保护单位</span>
            <span class="show" @click="fire_hydrant_transfer('显示重点单位')" :class="{ active: isshow }">{{ isshow_text }}</span>
            <span class="add" @click="fire_hydrant_transfer('添加重点单位')" :class="{ active: isadd }">{{ isadd_text }}</span>

            <div class="left_table">
                <div class="table_bar">
                    <div class="table_bar_column">名称</div>
                    <div class="table_bar_column">地点</div>
                    <div class="table_bar_column">重要财产</div>
                    <div class="table_bar_column">负责人</div>
                </div>
                <div class="table_box">
                    <div class="v_for" v-for="(item, index) in list" :key="index">
                        <div class="care_column">
                            {{ item.name }}
                        </div>
                        <div class="care_column">
                            {{ item.location }}
                        </div>
                        <div class="care_column">
                            {{ item.property }}
                        </div>
                        <div class="care_column">
                            {{ item.principal }}
                        </div>
                    </div>
                </div>
            </div>

        </div>
        <div class="right_box">
            <span class="title">异常点信息</span>
            <div class="right_table">
                <div class="table_bar">
                    <div class="table_bar_column">地点</div>
                    <div class="table_bar_column">信息</div>
                    <div class="table_bar_column">时间</div>
                    <div class="table_bar_column">类型</div>
                </div>
                <div class="table_box">
                    <div class="v_for" v-for="(item, index) in tabledata" :key="index">
                        <div class="care_column">
                            {{ item.place }}
                        </div>
                        <div class="care_column">
                            {{ item.information }}
                        </div>
                        <div class="care_column">
                            {{ item.time }}
                        </div>
                        <div class="care_column">
                            {{ item.class }}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
    <div class="buttons">

        <button class="add_hydrant add_button" @click="fire_hydrant_transfer('添加消防栓')"
            :class="{ active: isHydrant }">添加消防栓</button>
        <button class="add_buffer add_button" @click="fire_hydrant_transfer('缓冲区')"
            :class="{ active: isBuffer }">构建缓冲区</button>
        <button class="add_voronoi add_button" @click="fire_hydrant_transfer('泰森')"
            :class="{ active: isVoronoi }">构建泰森多边形</button>
    </div>
</template>

<script setup>
import { ref } from 'vue'
const emit = defineEmits(["fire_hydrant_transfer"])

// 字
var isshow_text = ref('显示重点单位')
var isadd_text = ref('添加重点单位')

var isHydrant = ref(false)
var isBuffer = ref(false)
var isVoronoi = ref(false)
var isshow = ref(false)
var isadd = ref(false)
function fire_hydrant_transfer(event_type) {
    emit('fire_hydrant_transfer', event_type)
    switch (event_type) {
        case '添加消防栓': isHydrant.value = !isHydrant.value; break;
        case '缓冲区': isBuffer.value = !isBuffer.value; break;
        case '泰森': isVoronoi.value = !isVoronoi.value; break;
        default: break;
    }
    if (event_type == "显示重点单位") {
        isshow.value = !isshow.value
        if (isshow_text.value == '隐藏重点单位') {
            isshow_text.value = '显示重点单位'
        } else {
            isshow_text.value = '隐藏重点单位'
        }

    }
    else if (event_type == '添加重点单位') {
        isadd.value = !isadd.value
        if (isadd_text.value == '取消添加状态') {
            isadd_text.value = '添加重点单位'
        } else {
            isadd_text.value = '取消添加状态'
        }
    }
}
const list = [
    {
        name: "地信楼机房",
        location: "地信楼四楼",
        property: "机房电脑",
        principal: "朱晓明"
    },
    {
        name: "行政楼档案室",
        location: "行政楼四楼",
        property: "档案",
        principal: "于磊"
    },
    {
        name: "校主服务器",
        location: "信息楼五楼",
        property: "服务器",
        principal: "燕杰"
    },
    {
        name: "校档案室",
        location: "图书馆五楼",
        property: "档案",
        principal: "黄妮"
    },
    {
        name: "土木楼实验室",
        location: "土木楼六楼",
        property: "实验设备",
        principal: "孔波"
    },
]

const tabledata = [
    {
        place: "体育馆",
        information: "烟雾报警",
        time: "14:25",
        class: "火灾报警"
    },
    {
        place: "土木楼",
        information: "有明火",
        time: "09:15",
        class: "火灾报警"
    },
    {
        place: "地信楼",
        information: "温度异常",
        time: "10:15",
        class: "火灾报警"
    },
    {
        place: "逸夫楼",
        information: "烟雾报警",
        time: "13:15",
        class: "火灾报警"
    },
    {
        place: "机械楼",
        information: "烟雾报警",
        time: "07:15",
        class: "火灾报警"
    },
]
</script>

<style scoped lang="less">
.fire_panel {
    position: relative;
    top: 1vh;
    width: 38vw;
    height: 20vh;

    .left_box {
        position: absolute;
        width: 19vw;
        height: 20vh;

        .title {
            position: absolute;
            left: -0.7vw;
            top: 0vh;
            width: 6vw;
            font-family: 'ziku';
            font-size: 1em;
            color: white;
            letter-spacing: 1px;
        }

        span {
            display: inline-block;
            position: absolute;
            height: 2.5vh;
            color: rgb(255, 255, 255);
            font-size: 1.5vh;
            font-family: 'ziku';
            margin-top: 0.5vh;
            margin-left: 1vw;
            line-height: 2.5vh;
            text-align: center;
            cursor: pointer;
            transition: all 0.3s;
            border-radius: 2px;


        }

        .show {
            position: absolute;
            right: 5.7vw;
            top: 0vh;
            width: 5vw;
            height: 2.5vh;
            background: rgb(15, 90, 151);
            border-radius: 2px;
            cursor: pointer;
            color: white;
            font-family: 'ziku';
            font-size: 0.8em;
            letter-spacing: 0px;
            line-height: 2.5vh;
            text-align: center;

            &:hover {
                color: rgb(255, 221, 70);
            }

            &.active {
                color: rgb(255, 221, 70);
            }
        }

        .add {
            position: absolute;
            right: 0.5vw;
            top: 0vh;
            width: 5vw;
            height: 2.5vh;
            background: rgb(15, 90, 151);
            border-radius: 2px;
            cursor: pointer;
            color: white;
            font-family: 'ziku';
            font-size: 0.8em;
            letter-spacing: 0px;
            line-height: 2.5vh;
            text-align: center;

            &:hover {
                color: rgb(255, 221, 70);
            }

            &.active {
                color: rgb(255, 221, 70);
            }
        }

        .left_table {
            position: absolute;
            left: 0.5vw;
            top: 3.5vh;
            width: 18vw;
            height: 19vh;

            .table_bar {
                position: absolute;
                width: 18vw;
                height: 4vh;
                background: rgba(9, 148, 228, 0.808);
                display: flex;
                flex-direction: row;
                line-height: 4vh;
                text-align: center;
                font-size: 0.9em;
                font-family: 'ziku';
                color: white;

                .table_bar_column {
                    width: 4.5vw;
                }
            }

            .table_box {
                position: absolute;
                top: 4vh;
                width: 18vw;
                height: 17vh;
                overflow: hidden;
                overflow-y: scroll;

                .v_for {
                    display: flex;
                    flex-direction: row;
                    color: rgb(255, 255, 255);
                    font-size: 0.7em;
                    font-family: 'albb';
                    font-weight: 600;

                    &:nth-child(2n) {
                        background: rgba(15, 104, 156, 0.527);
                        transition: 0.5s;

                        &:hover {
                            background: rgba(15, 104, 156, 0.527);
                        }
                    }

                    &:nth-child(2n-1) {
                        background: rgba(15, 104, 156, 0.733);
                        transition: 0.5s;

                        &:hover {
                            background: rgba(15, 104, 156, 0.527);
                        }
                    }

                    .care_column {
                        width: 4.5vw;
                        height: 4vh;
                        text-align: center;
                        line-height: 4vh;
                    }

                }
            }
        }

    }

    .right_box {
        position: absolute;
        left: 19vw;
        width: 19vw;
        height: 20vh;

        .title {
            position: absolute;
            left: -1.3vw;
            top: 0vh;
            width: 6vw;
            font-family: 'ziku';
            font-size: 1em;
            color: white;
            letter-spacing: 1px;
        }

        span {
            display: inline-block;
            position: absolute;
            height: 2.5vh;
            color: rgb(255, 255, 255);
            font-size: 1.5vh;
            font-family: 'albb';
            margin-top: 0.5vh;
            margin-left: 1vw;
            line-height: 2.5vh;
            text-align: center;
        }

        .right_table {
            position: absolute;
            left: 0.5vw;
            top: 3.5vh;
            width: 18vw;
            height: 19vh;

            .table_bar {
                position: absolute;
                width: 18vw;
                height: 4vh;
                background: rgba(9, 148, 228, 0.808);
                display: flex;
                flex-direction: row;
                line-height: 4vh;
                text-align: center;
                font-size: 0.9em;
                font-family: 'ziku';
                color: white;

                .table_bar_column {
                    width: 6vw;
                }
            }

            .table_box {
                position: absolute;
                top: 4vh;
                width: 18vw;
                height: 17vh;
                overflow: hidden;
                overflow-y: scroll;


                .v_for {
                    display: flex;
                    flex-direction: row;
                    color: rgb(255, 255, 255);
                    font-size: 0.7em;
                    font-family: 'albb';
                    font-weight: 600;

                    &:nth-child(2n) {
                        background: rgba(15, 104, 156, 0.527);
                        transition: 0.5s;

                        &:hover {
                            background: rgba(15, 104, 156, 0.527);
                        }
                    }

                    &:nth-child(2n-1) {
                        background: rgba(15, 104, 156, 0.733);
                        transition: 0.5s;

                        &:hover {
                            background: rgba(15, 104, 156, 0.527);
                        }
                    }

                    .care_column {
                        width: 6vw;
                        height: 4vh;
                        text-align: center;
                        line-height: 4vh;
                    }

                }
            }
        }
    }
}

.buttons {
    position: absolute;
    top: 7vh;
    right: 1vw;
    display: flex;
    flex-direction: column;

    button {
        width: 6vw;
        height: 4vh;
        font-size: 0.9em;
        font-family: "ziku";
        color: rgb(255, 255, 255);
        margin-top: 1.5vh;
        background: rgba(36, 119, 226, 0.74);
        cursor: pointer;
        border-radius: 3px;
        transition: all 0.3s;

        &:hover {
            background: rgba(50, 163, 255, 0.718);
        }

        &.active {
            background: rgba(50, 163, 255, 0.718);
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
}</style>
