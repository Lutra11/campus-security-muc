
<script setup>
import map_fireVue from './map_fire.vue';
import { ref } from 'vue'

const emit = defineEmits(['click_fire_panel'])
var map = ref(null)
var isadd_fire = ref(false)
var ispath = ref(false)


function click_fire_panel(type) {
    switch (type) {
        case "添加火灾点": emit('click_fire_panel', "添加火灾点"); isadd_fire.value = !isadd_fire.value; break;
        case "最近路径": emit('click_fire_panel', "最近路径"); break;
        case "清除": emit('click_fire_panel', "清除"); break;
        default: break;
    }
}



const list_fog = [
    {
        floor: '一楼',
        id: 'Y1011',
        postion: '一楼走廊东',
        fog: '0.1%OBS/M',
    },
    {
        floor: '一楼',
        id: 'Y1012',
        postion: '一楼走廊西',
        fog: '0.1%OBS/M',
    },
    {
        floor: '一楼',
        id: 'Y1013',
        postion: '一楼走廊中',
        fog: '0.1%OBS/M',
    },
    {
        floor: '一楼',
        id: 'Y1014',
        postion: '102教室',
        fog: '0.1%OBS/M',
    },
    {
        floor: '二楼',
        id: 'Y1021',
        postion: '203教室',
        fog: '0.1%OBS/M',
    },
    {
        floor: '二楼',
        id: 'Y1022',
        postion: '二楼走廊中',
        fog: '0.1%OBS/M',
    },
    {
        floor: '二楼',
        id: 'Y1023',
        postion: '二楼走廊西',
        fog: '0.1%OBS/M',
    },
    {
        floor: '二楼',
        id: 'Y1024',
        postion: '二楼走廊东',
        fog: '0.1%OBS/M',
    },
    {
        floor: '三楼',
        id: 'Y1031',
        postion: '三楼走廊西',
        fog: '0.1%OBS/M',
    },
    {
        floor: '三楼',
        id: 'Y1032',
        postion: '三楼走廊东',
        fog: '0.1%OBS/M',
    },
]
const list_temperature = [
    {
        floor: '一楼',
        id: 'T1016',
        postion: '西楼梯拐角',
        temperature: '15℃'
    },
    {
        floor: '一楼',
        id: 'T1017',
        postion: '一楼走廊中',
        temperature: '18℃'
    },
    {
        floor: '一楼',
        id: 'T1018',
        postion: '一楼走廊东',
        temperature: '19℃'
    },
    {
        floor: '楼',
        id: 'T1019',
        postion: '一楼走廊西',
        temperature: '20℃'
    },
    {
        floor: '一楼',
        id: 'T1025',
        postion: '102教室',
        temperature: '22℃'
    },
    {
        floor: '一楼',
        id: 'T1021',
        postion: '101教室',
        temperature: '15℃'
    },
    {
        floor: '一楼',
        id: 'T1022',
        postion: '103教室',
        temperature: '15℃'
    },
    {
        floor: '二楼',
        id: 'T1023',
        postion: '202教室',
        temperature: '16℃'
    },
    {
        floor: '二楼',
        id: 'T1024',
        postion: '西楼梯拐角',
        temperature: '17℃'
    },
    {
        floor: '二楼',
        id: 'T1025',
        postion: '203教室',
        temperature: '18℃'
    },
    {
        floor: '三楼',
        id: 'T1035',
        postion: '304教室',
        temperature: '16℃'
    },
]
const building = [
    '逸夫楼',
    '行政楼',
    '图书馆',
    '土木楼',
    '体育馆',
    '地信楼',
    '数学楼',
    '信息楼',
    '化工楼',
    '机电楼',
    '文学楼',
]

</script>


<template>
    <!-- <map_fireVue ref="map"></map_fireVue> -->
    <div class="fire_panel">
        <select class="left_build">
            <option v-for="item in building" :key="item" :label="item" :value="item" />
        </select>
        <div class="left_table">
            <div class="title">烟雾警报表</div>
            <div class="left_table_bar">
                <div class="table_bar_column">楼层</div>
                <div class="table_bar_column">编号</div>
                <div class="table_bar_column">位置</div>
                <div class="table_bar_column">烟雾</div>
            </div>
            <div class="left_table_box">
                <div class="v_for" v-for="(item, index) in list_fog" :key="index">
                    <div class="care_column">
                        {{ item.floor }}
                    </div>
                    <div class="care_column">
                        {{ item.id }}
                    </div>
                    <div class="care_column">
                        {{ item.postion }}
                    </div>
                    <div class="care_column">
                        {{ item.fog }}
                    </div>
                </div>
            </div>
        </div>
        <select class="right_build">
            <option v-for="item in building" :key="item" :label="item" :value="item" />
        </select>
        <div class="right_table">
            <div class="title">温度检测表</div>
            <div class="right_table_bar">
                <div class="table_bar_column">楼层</div>
                <div class="table_bar_column">编号</div>
                <div class="table_bar_column">位置</div>
                <div class="table_bar_column">温度</div>
            </div>
            <div class="right_table_box">
                <div class="v_for" v-for="(item, index) in list_temperature" :key="index">
                    <div class="care_column">
                        {{ item.floor }}
                    </div>
                    <div class="care_column">
                        {{ item.id }}
                    </div>
                    <div class="care_column">
                        {{ item.postion }}
                    </div>
                    <div class="care_column">
                        {{ item.temperature }}
                    </div>
                </div>
            </div>
        </div>
        <div class="buttons">
            <span @click="click_fire_panel('添加火灾点')" :class="{ active: isadd_fire }">模拟火灾点</span>
            <span @click="click_fire_panel('最近路径')" :class="{ active: ispath }">消防栓接线线路</span>
            <span class="clear" @click="click_fire_panel('清除')">清除</span>
        </div>
    </div>
</template>


<style scoped lang="less">
.fire_panel {
    position: absolute;
    width: 46vw;
    height: 20vh;

    select {
        width: 4vw;
        height: 2.5vh;
        border-radius: 1px;
        color: #fff;
        background-color: rgba(58, 186, 255, 0.468);
        cursor: pointer;

        option {
            background-color: #005174;
        }
    }

    .left_build {
        position: absolute;
        left: 7vw;
        top: 1vh;
    }


    .left_table {
        position: absolute;
        top: 4vh;
        left: 1vw;
        width: 18vw;
        height: 20vh;

        .title {
            position: absolute;
            color: #fff;
            font-family: 'ziku';
            font-size: 2vh;
            top: -2.8vh;
        }

        .left_table_bar {
            position: absolute;
            width: 18vw;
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
                width: 5vw;
            }
        }

        .left_table_box {
            position: absolute;
            top: 4vh;
            width: 18vw;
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
                    width: 5vw;
                    height: 6vh;
                    text-align: center;
                    line-height: 6vh;


                }

            }
        }
    }

    .right_build {
        position: absolute;
        left: 26vw;
        top: 1vh;
    }

    .right_table {
        position: absolute;
        top: 4vh;
        left: 20vw;
        width: 18vw;
        height: 20vh;

        .title {
            position: absolute;
            color: #fff;
            font-family: 'ziku';
            font-size: 2vh;
            top: -2.8vh;
        }

        .right_table_bar {
            position: absolute;
            width: 18vw;
            height: 4vh;
            background: #0994e4ce;
            display: flex;
            flex-direction: row;
            line-height: 4vh;
            text-align: center;
            font-size: 1em;
            font-family: 'ziku';
            color: white;

            .table_bar_column {
                width: 5vw;
            }
        }

        .right_table_box {
            position: absolute;
            top: 4vh;
            width: 18vw;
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
                    width: 5vw;
                    height: 6vh;
                    text-align: center;
                    line-height: 6vh;

                }

            }
        }
    }





    .buttons {
        position: absolute;
        top: 2vh;
        right: 1vw;
        width: 6vw;
        height: 20vh;

        span {
            display: inline-block;
            width: 6vw;
            height: 4vh;
            color: #fff;
            font-family: 'ziku';
            font-size: 1em;
            margin-top: 2vh;
            text-align: center;
            line-height: 4vh;
            background-color: rgb(0, 92, 154);
            cursor: pointer;
            transition: all 0.3s;
            border-radius: 3px;

            &:hover {
                background-color: rgb(47, 172, 255);
            }

            &.active {
                background-color: rgb(47, 172, 255);
            }
        }

        .clear:hover {
            background-color: rgb(0, 92, 154);
        }

        .clear:active {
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
}</style>