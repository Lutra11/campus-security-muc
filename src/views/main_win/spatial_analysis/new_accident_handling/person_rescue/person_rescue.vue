<template>
    <div>
        <!-- <map_person_rescue ref="map"></map_person_rescue> -->
        <div class="person_rescue_panel">
            <!-- <span @click="clicked_person_rescue_panel('match')">事件匹配</span> -->
            <div class="left_table">
                <div class="title">事故表</div>
                <div class="left_table_bar">
                    <div class="table_bar_column">事故</div>
                    <div class="table_bar_column">日期</div>
                    <div class="table_bar_column">时间</div>
                    <div class="table_bar_column">操作</div>
                </div>
                <div class="left_table_box">
                    <div class="v_for" v-for="(item, index) in list_accident" :key="index">
                        <div class="care_column">
                            {{ item.accident }}
                        </div>
                        <div class="care_column">
                            {{ item.date }}
                        </div>
                        <div class="care_column">
                            {{ item.time }}
                        </div>
                        <div class="care_column">
                            <div class="highlight_event_btn" color="#3d62db" @click="clicked_person_rescue_panel(index)">匹配保安</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="right_table">
                <div class="title">保安表</div>
                <div class="right_table_bar">
                    <div class="table_bar_column">头像</div>
                    <div class="table_bar_column">姓名</div>
                    <div class="table_bar_column">状态</div>
                    <div class="table_bar_column">派遣</div>
                </div>
                <div class="right_table_box">
                    <div class="v_for" v-for="(item, index) in list_guard" :key="index">
                        <div class="care_column">
                            <div class="box_img">
                                <img :src=item.pic class="img">
                            </div>
                        </div>
                        <div class="care_column">
                            {{ item.name }}
                        </div>
                        <div class="care_column">
                            {{ item.state }}
                        </div>
                        <div class="care_column">
                            <div class="care_column">
                                <div class="highlight_event_btn" color="#3d62db" @click="clicked_person_rescue_panel(index)">派遣</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </div>

    </div>
</template>


<script setup>
import map_person_rescue from './map_person_rescue.vue'
import { ref } from 'vue'

const emit = defineEmits(['clicked_person_rescue_panel'])
function clicked_person_rescue_panel(type) {
    emit('clicked_person_rescue_panel', type)
}


const list_accident = [
    {
        accident: '人员溺水',
        date: '今日',
        time: '14:35',
        state: '匹配'
    },
    {
        accident: '交通事故',
        date: '今日',
        time: '15:41',
        state: '匹配'
    },
    {
        accident: '突发疾病',
        date: '今日',
        time: '14:55',
        state: '匹配'
    },
    {
        accident: '人员溺水',
        date: '今日',
        time: '8:15',
        state: '匹配'
    },
]

const list_guard = [
    {
        pic: require('@/assets/pic/guard/OIP-C (6).jpg'),
        name: '张国强',
        state: '巡逻'
    },
    {
        pic: require('@/assets/pic/guard/OIP-C (20).jpg'),
        name: '王军',
        state: '巡逻'
    },
    {
        pic: require('@/assets/pic/guard/OIP-C (14).jpg'),
        name: '李中冰',
        state: '巡逻'
    },
    {
        pic: require('@/assets/pic/guard/OIP-C (11).jpg'),
        name: '朱小明',
        state: '休息'
    },
]
</script>


<style scoped lang="less">
.person_rescue_panel {
    position: absolute;
    width: 46vw;
    height: 20vh;

    .title {
        position: absolute;
        color: #fff;
        font-family: 'ziku';
        font-size: 2vh;
        top: -2.8vh;
    }

    .left_table {
        position: absolute;
        top: 4vh;
        left: 1vw;
        width: 20vw;
        height: 20vh;

        .left_table_bar {
            position: absolute;
            width: 21vw;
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
            width: 21vw;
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

                    .highlight_event_btn {
                        position: relative;
                        left: 1.2vw;
                        top: 2vh;
                        width: 3vw;
                        height: 2vh;
                        background: rgba(23, 119, 197, 0.7);
                        border-radius: 3px;
                        cursor: pointer;
                        z-index: 20;

                        color: white;
                        font-family: 'ziku';
                        font-size: 0.8em;
                        letter-spacing: 1px;
                        line-height: 2vh;
                        text-align: center;

                        &:hover {
                            background: rgba(23, 119, 197, 0.9);
                        }
                    }
                }

            }
        }
    }

    .right_table {
        position: absolute;
        top: 4vh;
        right: 1vw;
        width: 21vw;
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
            width: 21vw;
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

        .right_table_box {
            position: absolute;
            top: 4vh;
            width: 21vw;
            height: 18vh;
            overflow: hidden;
            overflow-y: scroll;

            .v_for {
                display: flex;
                flex-direction: row;
                color: rgb(255, 255, 255);
                font-size: 0.9em;
                font-family: 'ziku';
                text-align: center;
                line-height: 6vh;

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

                    .highlight_event_btn {
                        position: relative;
                        left: 1.2vw;
                        top: 2vh;
                        width: 3vw;
                        height: 2vh;
                        background: rgba(23, 119, 197, 0.7);
                        border-radius: 3px;
                        cursor: pointer;
                        z-index: 20;

                        color: white;
                        font-family: 'ziku';
                        font-size: 0.8em;
                        letter-spacing: 1px;
                        line-height: 2vh;
                        text-align: center;

                        &:hover {
                            background: rgba(23, 119, 197, 0.9);
                        }
                    }
                }

            }

            .img {
                margin-top: 0.5vh;
                width: 2vw;
                height: 5vh;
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