<script setup>
import { ref } from 'vue';

const emit = defineEmits(['click_pipeline_panel'])
var isservice = ref(true)
var isdrain = ref(false)
var iseletric = ref(false)
var isbooster = ref(false)
var isflow = ref(false)
var isgas = ref(false)
var show = ref(true)



function click_pipeline_panel(type) {
    switch (type) {
        case '爆管点': emit('click_pipeline_panel', '爆管点'); break;
        case '流向': emit('click_pipeline_panel', '流向'); break;
        case '爆管分析': emit('click_pipeline_panel', '爆管分析'); break;
        case '给水管': emit('click_pipeline_panel', '给水管'); break;
        case '排水管': emit('click_pipeline_panel', '排水管'); break;
        case '电信管': emit('click_pipeline_panel', '电信管'); break;
        case '天然气管': emit('click_pipeline_panel', '天然气管'); break;
        case '清除': emit('click_pipeline_panel', '清除'); break;
        default: break;
    }
    if (type == '给水管') {
        isservice.value = true
        isdrain.value = false
        iseletric.value = false
        isgas.value = false
        show.value = true
    } else if (type == '排水管') {
        isservice.value = false
        isdrain.value = true
        iseletric.value = false
        isgas.value = false
        show.value = true
    } else if (type == '电信管') {
        isservice.value = false
        isdrain.value = false
        iseletric.value = true
        isgas.value = false
        isbooster.value = false
        isflow.value = false
        show.value = false
    } else if (type == '天然气管') {
        isservice.value = false
        isdrain.value = false
        iseletric.value = false
        isgas.value = true
        show.value = true
    } else if (type == '爆管点') {
        isbooster.value = !isbooster.value
    } else if (type == '流向') {
        isflow.value = !isflow.value
    }



}
const list_pipeline = [
    {
        id: 'W1152',
        type: '给水管道',
        state: '正常',
        lan: '118.311506',
        lat: '32.278704',
        elev: '-10.15',
        rotaion: '151'
    },
    {
        id: 'W1153',
        type: '给水管道',
        state: '正常',
        lan: '118.310907',
        lat: '32.278663',
        elev: '-11.15',
        rotaion: '121'
    },
    {
        id: 'W1154',
        type: '给水管道',
        state: '正常',
        lan: '118.309939',
        lat: '32.278912',
        elev: '-9.56',
        rotaion: '302'
    },
    {
        id: 'W1155',
        type: '给水管道',
        state: '正常',
        lan: '118.309440',
        lat: '32.278880',
        elev: '-7.15',
        rotaion: '56'
    },
    {
        id: 'W1156',
        type: '给水管道',
        state: '正常',
        lan: '118.309424',
        lat: '32.279037',
        elev: '-9.16',
        rotaion: '25'
    },
    {
        id: 'W1157',
        type: '给水管道',
        state: '正常',
        lan: '118.309421',
        lat: '32.279166',
        elev: '-9.75',
        rotaion: '101'
    },
    {
        id: 'W1158',
        type: '给水管道',
        state: '正常',
        lan: '118.309416',
        lat: '32.2793431',
        elev: '-5.54',
        rotaion: '345'
    },
    {
        id: 'W1159',
        type: '给水管道',
        state: '正常',
        lan: '118.310043',
        lat: '32.279198',
        elev: '-9.46',
        rotaion: '153'
    },
    {
        id: 'W1160',
        type: '给水管道',
        state: '正常',
        lan: '118.310331',
        lat: '32.279212',
        elev: '-7.45',
        rotaion: '110'
    },
    {
        id: 'W1161',
        type: '给水管道',
        state: '正常',
        lan: '118.310633',
        lat: '32.279226',
        elev: '-6.88',
        rotaion: '12'
    },
    {
        id: 'W1162',
        type: '给水管道',
        state: '正常',
        lan: '118.309102',
        lat: '32.278639',
        elev: '11.15',
        rotaion: '354'
    },
    {
        id: 'W1163',
        type: '给水管道',
        state: '正常',
        lan: '118.309141',
        lat: '32.2781937',
        elev: '-6.98',
        rotaion: '12'
    },
]

</script>

<template>
    <div class="pipeline_panel">
        <div class="title">管线信息表</div>
        <div class="pipeline_table">
            <div class="table_bar">
                <div class="table_bar_column">管线ID</div>
                <div class="table_bar_column">管线信息</div>
                <div class="table_bar_column">管线状态</div>
                <div class="table_bar_column">经度</div>
                <div class="table_bar_column">维度</div>
                <div class="table_bar_column">管线深度</div>
                <div class="table_bar_column">管线角度</div>
            </div>
            <div class="table_box">
                <div class="v_for" v-for="(item, index) in list_pipeline" :key="index">
                    <div class="care_column">
                        {{ item.id }}
                    </div>
                    <div class="care_column">
                        {{ item.type }}
                    </div>
                    <div class="care_column">
                        {{ item.state }}
                    </div>
                    <div class="care_column">
                        {{ item.lan }}
                    </div>
                    <div class="care_column">
                        {{ item.lat }}
                    </div>
                    <div class="care_column">
                        {{ item.elev }}
                    </div>
                    <div class="care_column">
                        {{ item.rotaion }}
                    </div>

                </div>
            </div>
        </div>


        <div class="change_pipeline_box">
            <span class="service" @click="click_pipeline_panel('给水管')" :class="{ active: isservice }">给水管</span>
            <span class="drain" @click="click_pipeline_panel('排水管')" :class="{ active: isdrain }">排水管</span>
            <span class="eletric" @click="click_pipeline_panel('电信管')" :class="{ active: iseletric }">电信管</span>
            <span class="gas" @click="click_pipeline_panel('天然气管')" :class="{ active: isgas }"> 天然气</span>
        </div>
        <div class="tool_box">
            <span v-if="show" @click="click_pipeline_panel('爆管点')" :class="{ active: isbooster }">模拟爆管点</span>
            <span v-if="show" @click="click_pipeline_panel('流向')" :class="{ active: isflow }">查询管道流向</span>
            <span  v-if="show" class="analyse" @click="click_pipeline_panel('爆管分析')">爆管分析</span>
            <span  v-if="show" class="clear" @click="click_pipeline_panel('清除')">清除</span>
        </div>
    </div>
</template>

<style scoped lang="less">
.pipeline_panel {
    position: absolute;
    width: 46vw;
    height: 26vh;

    .title {
        position: absolute;
        left: 1.5vw;
        top: 1.2vh;
        color: #fff;
        font-family: 'ziku';
        font-size: 2vh;
    }

    .pipeline_table {
        position: absolute;
        top: 4vh;
        left: 1.5vw;
        width: 37vw;
        height: 22vh;

        .table_bar {
            position: absolute;
            width: 37vw;
            height: 4vh;
            background: rgba(9, 148, 228, 0.808);
            display: flex;
            flex-direction: row;
            line-height: 4vh;
            text-align: center;
            font-size: 1em;
            font-family: 'ziku';
            color: white;

            .table_bar_column {
                width: 7vw;
            }
        }

        .table_box {
            position: absolute;
            top: 4vh;
            width: 37vw;
            height: 18vh;
            overflow: hidden;
            overflow-y: scroll;

            .v_for {
                display: flex;
                flex-direction: row;
                color: rgb(255, 255, 255);
                font-size: 0.9em;
                font-family: 'ziku';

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
                    width: 7.5vw;
                    height: 6vh;
                    text-align: center;
                    line-height: 6vh;


                }

            }
        }



    }

    .change_pipeline_box {
        position: absolute;
        width: 39vw;
        height: 3.5vh;

        span {
            display: inline-block;
            position: absolute;
            top: 1vh;
            width: 5vw;
            height: 2.5vh;
            color: #fff;
            font-family: "ziku";
            background-color: rgb(0, 92, 154);
            text-align: center;
            line-height: 2.5vh;
            border-radius: 1px;
            cursor: pointer;


            &:hover {
                background-color: rgb(47, 172, 255);
            }

            &.active {
                background-color: rgb(47, 172, 255);
            }
        }

        .service {
            left: 10vw;

        }

        .drain {
            left: 15.5vw;
        }

        .eletric {
            left: 21vw;
        }

        .gas {
            left: 26.5vw
        }


    }

    .tool_box {
        position: absolute;
        top: 2.5vh;
        right: 1vw;
        width: 5.5vw;
        height: 20vh;

        span {
            display: inline-block;
            width: 5.5vw;
            height: 3.5vh;
            color: #fff;
            margin-top: 2vh;
            font-family: "ziku";
            background-color: rgb(0, 92, 154);
            text-align: center;
            line-height: 3.5vh;
            border-radius: 3px;
            cursor: pointer;

            &.active {
                background-color: rgb(47, 172, 255);
            }
        }

        .clear:active {
            background-color: rgb(47, 172, 255);

        }

        .analyse:active {

            background-color: rgb(47, 172, 255);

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