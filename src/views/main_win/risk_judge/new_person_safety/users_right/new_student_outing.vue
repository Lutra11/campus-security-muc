<template>
    <div class="top_box">
        <!-- 标题 -->
        <img src="./img/人数_标题分割线.png" class="top_box_title_img">
        <span class="title_style">离校人员</span>
        <!-- 开启图层按钮 -->
        <div class="highlight_event_box">
            <div class="search_text">离校人员地图：</div>
            <div class="highlight_event_btn" @click="student_outing_event">{{ highlight_event_btn_text }}</div>
        </div>

        <!-- 模糊搜索 -->
        <div class="search_box">
            <div class="search_box_text">模糊搜索：</div>
            <div>
                <input v-model="search" placeholder="搜索 姓名/学号/院系/专业---">
            </div>
        </div>
        <!-- 条件查询 -->
        <div class="select_box">
            <span class="select_box_text">条件查询：</span>
            <select v-model="college" @change="Change()" class="select_colleges">
                <option style="color: rgba(240, 248, 255, 0.822);" selected hidden disabled value="">院系</option>
                <option v-for="item in colleges" :key="item" :label="item" :value="item" />
            </select>
            <select v-model="_class" @change="Change()" class="select_classes">
                <option style="color: rgba(240, 248, 255, 0.822);" selected hidden disabled value="">专业</option>
                <option v-for="item in classes" :key="item" :label="item" :value="item" />
            </select>
            <div class="data_positon">
                <el-date-picker popper-class="elDatePicker" :default-value="timeDefaultShow" v-model="selectedDate"
                    type="date" :placeholder="timeDefaultShow" @change="Change()" style="width: 170px;"></el-date-picker>'
            </div>
        </div>

        <!-- table -->
        <div style="position: absolute;top: 23vh;">
            <div class="care_box_bar">
                <div class="care_box_bar_column">图片</div>
                <div class="care_box_bar_column">学号</div>
                <div class="care_box_bar_column">姓名</div>
                <div class="care_box_bar_column">性别</div>
                <div class="care_box_bar_column">院系</div>
                <div class="care_box_bar_column">专业</div>
                <div class="care_box_bar_column">状态</div>
                <div class="care_box_bar_column">详情</div>
            </div>
            <div class="care_box">
                <div class="v_for" v-for="(item, index) in filterTableData" :key="index">
                    <span class="care">
                        <div class="care_column">
                            <div class="box_img">
                                <img :src=item.photo class="img">
                            </div>
                        </div>
                        <div class="care_column" ref='is_state'>
                            {{ item.date }}
                        </div>
                        <div class="care_column">
                            {{ item.name }}
                        </div>
                        <div class="care_column">
                            {{ item.sex }}
                        </div>
                        <div class="care_column">
                            {{ item.college }}
                        </div>
                        <div class="care_column" ref='is_state'>
                            {{ item.major }}
                        </div>
                        <div class="care_column" ref='is_state'>
                            {{ item.state }}
                        </div>

                        <div class="care_column">
                            <div>
                                <span @click="is_item(index)" class="click_change" onselectstart="return false;">详情</span>
                            </div>
                        </div>
                    </span>
                </div>
            </div>
        </div>

    </div>
</template>

<script setup>
import { onMounted, ref, reactive, computed } from 'vue'

const emits = defineEmits(['highlight_event_dormitort'])

const map_text = '离校'

// const is_state = ref(null)
var highlight_event_btn_text = ref("加载地图")

//选择的学院
const college = ref('')
//选择班级
const _class = ref('')
//选择的日期
const selectedDate = ref(null);

const colleges = [
    '地理信息与旅游学院',
    '计算机与信息工程学院',
    '机械与电气工程学院',
    '材料与化学工程学院',
    '生物与食品工程学院',
    "土木与建筑工程学院",
    "数学与金融学院",
    "经济与管理学院",
    "文学与传媒学院",
    "外国语学院",
    "体育学院"
]
const classes = [
    // 'All', '201', '202', '203', '211', '212', '213',
    // '221', '222', '223', '231', '232', '233',
]
const list = [
    {
        date: '2020203212',
        sex: '男',
        college: '地信学院',
        major: '地信',
        photo: require('@/assets/pic/student/2.jpg'),
        name: "李光伟",
        state: "离校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅",
        outing_time: "6月13日",
        back_time: "6月15日",
        reason: "旅游",
        vehicle: "高铁",
        destination: "江苏省南京市"
    },
    {
        date: '2021210783',
        sex: '男',
        college: '食品学院',
        major: '食品安全',
        photo: require('@/assets/pic/student/1.jpg'),
        name: "李华",
        state: "离校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅",
        outing_time: "6月13日",
        back_time: "6月15日",
        reason: "旅游",
        vehicle: "高铁",
        destination: "江苏省南京市"
    },
    {
        date: '2019190076',
        sex: '男',
        college: '金融学院',
        major: '金融管理',
        photo: require('@/assets/pic/student/8.jpg'),
        name: "王乐",
        state: "离校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅",
        outing_time: "6月13日",
        back_time: "6月15日",
        reason: "旅游",
        vehicle: "高铁",
        destination: "江苏省南京市"
    },
    {
        date: '2023230076',
        sex: '男',
        college: '化工院',
        major: '生物制药',
        photo: require('@/assets/pic/student/3.jpg'),
        name: "徐明",
        state: "离校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅",
        outing_time: "6月13日",
        back_time: "6月15日",
        reason: "旅游",
        vehicle: "高铁",
        destination: "江苏省南京市"
    },
    {
        date: '2021214512',
        sex: '女',
        college: '机电学院',
        major: '机械工程',
        photo: require('../img/人员9.jpg'),
        name: "莫友",
        state: "离校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅",
        outing_time: "6月13日",
        back_time: "6月15日",
        reason: "旅游",
        vehicle: "高铁",
        destination: "江苏省南京市"
    },
    {
        date: '2021215436',
        sex: '男',
        college: '美术学院',
        major: '工业设计',
        photo: require('@/assets/pic/student/9.jpg'),
        name: "黄一鸣",
        state: "离校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅",
        outing_time: "6月13日",
        back_time: "6月15日",
        reason: "旅游",
        vehicle: "高铁",
        destination: "江苏省南京市"
    },
    {
        date: '2023230098',
        sex: '男',
        college: '地信学院',
        major: '地理科学',
        photo: require('@/assets/pic/student/10.jpg'),
        name: "张勋磊",
        state: "离校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅",
        outing_time: "6月13日",
        back_time: "6月15日",
        reason: "旅游",
        vehicle: "高铁",
        destination: "江苏省南京市"
    },
    {
        date: '2021219834',
        sex: '女',
        college: '土木学院',
        major: '土木工程',
        photo: require('../img/人员6.jpg'),
        name: "田芳",
        state: "离校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅",
        outing_time: "6月13日",
        back_time: "6月15日",
        reason: "旅游",
        vehicle: "高铁",
        destination: "江苏省南京市"
    },
    {
        date: '2022228721',
        sex: '男',
        college: '经管学院',
        major: '经济管理',
        photo: require('../img/人员5.jpg'),
        name: "赵子毅",
        state: "离校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅",
        outing_time: "6月13日",
        back_time: "6月15日",
        reason: "旅游",
        vehicle: "高铁",
        destination: "江苏省南京市"
    },
    {
        date: '2021215432',
        sex: '男',
        college: '土木学院',
        major: '土木工程',
        photo: require('../img/人员7.jpg'),
        name: "林志强",
        state: "离校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅",
        outing_time: "6月13日",
        back_time: "6月15日",
        reason: "旅游",
        vehicle: "高铁",
        destination: "江苏省南京市"
    },
    {
        date: '2018189832',
        sex: '男',
        college: '美术学院',
        major: '环境设计',
        photo: require('../img/人员8.jpg'),
        name: "孙畅",
        state: "离校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅",
        outing_time: "6月13日",
        back_time: "6月15日",
        reason: "旅游",
        vehicle: "高铁",
        destination: "江苏省南京市"
    },
    {
        date: '2021214512',
        sex: '女',
        college: '机电学院',
        major: '机械工程',
        photo: require('../img/人员9.jpg'),
        name: "莫友",
        state: "离校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅",
        outing_time: "6月13日",
        back_time: "6月15日",
        reason: "旅游",
        vehicle: "高铁",
        destination: "江苏省南京市"
    },

]


//搜索框
const search = ref('')
//搜索后过滤数据
const filterTableData = computed(() =>
    list.filter(
        (data) =>
            data.date.toLowerCase().includes(search.value.toLowerCase()) ||
            data.name.toLowerCase().includes(search.value.toLowerCase()) ||
            data.college.toLowerCase().includes(search.value.toLowerCase()) ||
            data.major.toLowerCase().includes(search.value.toLowerCase()) ||
            data.state.toLowerCase().includes(search.value.toLowerCase())
    )
)

function student_outing_event() {
    emits('student_outing_event', map_text)

    // if (highlight_event_btn_text.value == '加载地图') {
    //     highlight_event_btn_text.value = '正在显示'
    // } else {
    //     highlight_event_btn_text.value = '加载地图'
    // }


}
var timeDefaultShow = new Date();
const year = timeDefaultShow.getFullYear();
const month = (timeDefaultShow.getMonth() + 1).toString().padStart(2, '0');
const day = timeDefaultShow.getDate().toString().padStart(2, '0');
timeDefaultShow = `${year}-${month}-${day}`;

onMounted(() => {
    console.log(timeDefaultShow);
})

</script>

<style scoped lang="less">
.top_box {
    position: relative;
    top: 0vh;
    left: 0.5vw;
    z-index: 20;

    .top_box_title_img {
        position: absolute;
        top: 2vh;
        left: 0vw;
        width: 23vw;
        height: auto;
    }

    .title_style {
        position: absolute;
        left: 2vw;
        top: 2.8vh;
        z-index: 18;
        font-family: 'albb';
        font-size: 1.1em;
        color: rgb(255, 255, 255);
        font-weight: 600;
        letter-spacing: 1.5px;
        width: 10vw;
    }

    .highlight_event_box {
        position: absolute;
        top: 10vh;
        left: 15vw;

        .highlight_event_btn {
            position: absolute;
            // right: 1.2vw;
            // top: 2.7vh;
            width: 5vw;
            height: 3.3vh;
            background: rgba(23, 119, 197, 0.6);
            border-radius: 3px;
            cursor: pointer;
            z-index: 20;

            color: white;
            font-family: 'ziku';
            font-size: 0.9em;
            letter-spacing: 1px;
            line-height: 3.3vh;
            text-align: center;

            &:hover {
                background: rgba(23, 119, 197, 0.8);
            }
        }

        .search_text {
            position: absolute;
            left: 0.2vw;
            top: -3vh;
            width: 10vw;
            font-family: 'albb';
            font-size: 1em;
            color: rgba(255, 255, 255, 0.74);
            font-weight: 600;
            letter-spacing: 1.5px;
        }
    }

}

.search_box {
    position: absolute;
    top: 10vh;

    .search_box_text {
        position: absolute;
        left: 0.2vw;
        top: -3vh;
        width: 10vw;
        font-family: 'albb';
        font-size: 1em;
        color: rgba(255, 255, 255, 0.74);
        font-weight: 600;
        letter-spacing: 1.5px;
    }

    input {
        position: absolute;
        top: 0vh;
        left: 0vw;

        background-color: transparent;
        /* 设置背景为透明 */
        border: 2px solid rgba(43, 135, 158, 0.7);
        /* 设置黑色边框 */
        color: rgba(255, 255, 255, 0.658);
        /* 设置字体颜色为白色 */
        padding: 2px 8px;
        /* 一些内边距以增加可读性和美观性 */
        font-size: 0.8em;
        /* 字体大小，可以根据需要调整 */
        cursor: pointer;
        /* 更改鼠标样式为手指，表明这是一个可点击的元素 */

        font-family: 'ziku';
        letter-spacing: 1px;

        border-radius: 5px;
        width: 12.5vw;
        height: 2.4vh;
    }

    input:focus {
        outline: none;
        // 去掉点击的阴影
    }

}

.select_box {
    position: absolute;
    top: 18vh;

    .select_box_text {
        position: absolute;
        left: 0.2vw;
        top: -3vh;
        width: 10vw;
        font-family: 'albb';
        font-size: 1em;
        color: rgba(255, 255, 255, 0.74);
        font-weight: 600;
        letter-spacing: 1.5px;
    }

    .select_colleges {
        position: absolute;
        top: 0vh;
        left: 0vw;

        background-color: transparent;
        /* 设置背景为透明 */
        border: 2px solid rgba(43, 135, 158, 0.7);
        /* 设置黑色边框 */
        color: rgba(255, 255, 255, 0.658);
        /* 设置字体颜色为白色 */
        padding: 2px 8px;
        /* 一些内边距以增加可读性和美观性 */
        font-size: 0.8em;
        /* 字体大小，可以根据需要调整 */
        cursor: pointer;
        /* 更改鼠标样式为手指，表明这是一个可点击的元素 */

        font-family: 'ziku';
        letter-spacing: 1px;

        border-radius: 5px;
        width: 8vw;
        height: 3.3vh;
    }

    .select_classes {
        position: absolute;
        top: 0vh;
        left: 8.5vw;
        background-color: transparent;
        /* 设置背景为透明 */
        border: 2px solid rgba(43, 135, 158, 0.7);
        /* 设置黑色边框 */
        color: rgba(255, 255, 255, 0.658);
        /* 设置字体颜色为白色 */
        padding: 2px 8px;
        /* 一些内边距以增加可读性和美观性 */
        font-size: 0.8em;
        /* 字体大小，可以根据需要调整 */
        cursor: pointer;
        /* 更改鼠标样式为手指，表明这是一个可点击的元素 */

        font-family: 'ziku';
        letter-spacing: 1px;
        border-radius: 5px;
        width: 5.1vw;
        height: 3.3vh;
    }

    option {
        background-color: none;
        /* 设置背景色为黑色 */
        color: rgb(82, 82, 82);
        /* 设置文本颜色为白色 */
        // padding: 5px;
        /* 添加一些内边距 */
    }

    .select_colleges,
    .select_classes:focus {
        outline: none;
        // 去掉点击的阴影
    }

    .data_positon {
        position: absolute;
        top: 0;
        left: 14vw;

        :deep(.el-input__wrapper) {
            background-color: #77616100;
            border: 2px solid rgba(43, 135, 158, 0.7);
            box-shadow: 0 0 0 0
        }

        :deep(.el-input__inner) {
            font-family: 'ziku';
            font-size: 0.8em;
            // text-align: center;
            color: rgba(255, 255, 255, 0.829);
        }
    }


}


.care_box_bar {
    position: absolute;
    top: 0vh;
    left: 0;
    width: 23vw;
    height: 4vh;
    background: rgba(9, 148, 228, 0.808);
    z-index: 20;
    display: flex;
    line-height: 4vh;
    text-align: center;
    font-size: 0.9em;
    font-family: 'ziku';
    color: white;

    .care_box_bar_column {
        flex: 8;

        &:nth-child(1) {
            flex: 3;


        }

        &:nth-child(2) {
            flex: 4;

        }

        &:nth-child(3) {
            flex: 3;

        }

        &:nth-child(4) {
            flex: 3;

        }

        &:nth-child(5) {
            flex: 4;

        }

        &:nth-child(6) {
            flex: 3;

        }

        &:nth-child(7) {
            flex: 3;

        }

        &:nth-child(8) {
            flex: 3;

        }
    }
}

.care_box {
    position: absolute;
    top: 3.9vh;
    left: 0;
    width: 23vw;
    height: 40vh;
    overflow: auto;
    overflow-x: scroll;
    overflow-y: scroll;

    .v_for {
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

        .care {
            // position: absolute;
            width: 23vw;
            height: 7vh;
            background: rgba(245, 222, 179, 0);
            display: flex;
            color: rgb(255, 255, 255);
            font-size: 0.7em;
            font-family: 'albb';
            font-weight: 600;
            margin-bottom: 0px;

            .care_column {
                flex: 8;
                line-height: 7vh;
                text-align: center;

                .box_img {
                    position: absolute;

                    .img {
                        position: absolute;
                        top: 1.1vh;
                        left: 0.3vw;
                        // margin: 5px;
                        width: 2vw;
                        height: 5vh;
                    }
                }

                .click_change {
                    width: 3vw;
                    height: 2vh;
                    background: rgba(38, 125, 255, 0.74);
                    padding: 5px 5px;
                    letter-spacing: 1px;
                    cursor: pointer;
                    border-radius: 2px;

                    &:hover {
                        background: rgba(38, 125, 255, 0.514);
                    }
                }

                &:nth-child(1) {
                    flex: 3;

                }

                &:nth-child(2) {
                    flex: 4;

                }

                &:nth-child(3) {
                    flex: 3;

                }

                &:nth-child(4) {
                    flex: 3;

                }

                &:nth-child(5) {
                    flex: 4;

                }

                &:nth-child(6) {
                    flex: 3;

                }

                &:nth-child(7) {
                    flex: 3;

                }

                &:nth-child(8) {
                    flex: 3;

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