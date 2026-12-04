<template>
    <transition name="Tooltip_animation">
        <div class="Message_prompts_box" v-show="Message_prompts_box_show">
            <div style="position: absolute;top: 1.2vh;left: 0.8vw;">
                <el-icon color="#fff" :size="25">
                    <CircleCheckFilled />
                </el-icon>
                <div class="Message_prompts_title">消息</div>
                <div class="Message_prompts_text">分析成功！</div>
            </div>

        </div>
    </transition>
    <!-- 弹窗空间分析窗口 -->
    <div class="Case_analysis_traffic_box" v-loading="loading_data" element-loading-text="加载数据..."
        element-loading-background="rgba(122, 122, 122, 0.9)">
        <div class="box_position" @click="open_this(0)">--偷窃案件分析--</div>

        <!-- 第一层下拉框 -->
        <div class="box_open" :class="{ actived: is_open_bug[0], close_actived: is_close_bug[0] }">
            <div class="chose_analysis" @click="close_this_analyse('分层设色')">
                ✔ 分层设色法
            </div>
            <div class="chose_analysis" @click="close_this_analyse('局部自相关')">
                ✔ 局部自相关
            </div>
        </div>
        <!-- 第二层下拉框-聚类图 and 热力图 -->
        <div class="second_box_open" :class="{ actived: is_open_bug[1], close_actived: is_close_bug[1] }">
            <!-- 数据选择 -->
            <div class="second_box_select_data">
                <span class="select_Traffic_datas_text">*选择数据</span>
                <select v-model="Traffic_data" @change="Change()" class="select_Traffic_datas">
                    <option style="color: rgba(240, 248, 255, 0.822);" selected hidden disabled value="">选择数据</option>
                    <option v-for="item in Traffic_datas" :key="item" :label="item" :value="item" />
                </select>
            </div>
            <!-- 事件尺度 -->
            <div class="second_box_select_data_time">
                <span class="select_Traffic_datas_time_text">*数据年份</span>
                <div class="select_Traffic_datas_time">
                    <el-date-picker v-model="date_value" type="monthrange" unlink-panels range-separator="至"
                        start-placeholder="起始时间" end-placeholder="截止时间" :shortcuts="shortcuts" />
                </div>
            </div>
        </div>
        <!-- 第三层下拉框-聚类图 -->
        <div class="third_box_open" :class="{ actived: is_open_bug[2], close_actived: is_close_bug[2] }">
            <!-- 最大缩放 -->
            <div class="search_box">
                <div class="search_box_text">分类方法</div>
                <select v-model="steal_data" @change="Change()" class="select_steal_datas">
                    <option style="color: rgba(240, 248, 255, 0.822);" selected hidden disabled value="">相等间隔</option>
                    <option value="">相等间隔</option>
                </select>
            </div>
            <!-- 集群半径 -->
            <div class="search_box_second">
                <div class="search_second_box_text">*分类类别</div>
                <div>
                    <input v-model="search2" placeholder="6">
                </div>
            </div>
            <!-- 开始分析 -->
            <div class="start_analysis_btn" @click="start_timer">开始分析</div>
        </div>
        <!-- 第三层下拉框-热力图-->
        <div class="third_box_open_copy" :class="{ actived: is_open_bug_copy, close_actived: is_close_bug_copy }">
            <!-- 开始分析 -->
            <div class="start_analysis_btn_second" @click="start_timer">开始分析</div>
            <!-- 文本 -->
            <div class="Description_text">
                &emsp;&emsp;局部自相关描述了在地理空间数据中，一个位置的属性值与其邻近位置的属性值之间的关系,局部自相关分析有助于识别空间模式中的集群、异常或其他特殊特征。
            </div>

        </div>
        <!-- 最下一层 工具栏 -->
        <div class="bottom_tool" @click="return_box_fh">
            <img src="./img/返回.png" class="bottom_tool_img">
            <span class="bottom_tool_title">返回</span>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, watch, onMounted, onBeforeUnmount } from "vue";
// 提示框
var Message_prompts_box_show = ref(false)
const timer_Message_prompts_box = ref(null)

// 懒加载
const loading_data = ref(false)
const timer_box = ref(null);

const emit = defineEmits('steal_panel_emit')
function start_timer() {

    loading_data.value = true

    if (timer_box.value) {
        clearTimeout(timer_box.value);
    }

    timer_box.value = setTimeout(() => {
        loading_data.value = false
        Message_prompts();

        emit('steal_panel_emit', which_analysis.value)

    }, 1500);
}

onBeforeUnmount(() => {
    if (timer_box.value) {
        clearTimeout(timer_box.value);
    }
    if (timer_Message_prompts_box.value) {
        clearTimeout(timer_Message_prompts_box.value);
    }
});

//加载成功提示框
function Message_prompts() {
    Message_prompts_box_show.value = true
    if (timer_Message_prompts_box.value) {
        clearTimeout(timer_Message_prompts_box.value);
    }
    timer_Message_prompts_box.value = setTimeout(() => {
        Message_prompts_box_show.value = false
    }, 4500);
}

//下拉面板变量
var is_open_bug = reactive([false, false, false])
var is_close_bug = reactive([false, false, false])

//第二个分析的第三个下拉面板，再定义变量
var is_open_bug_copy = reactive(false)
var is_close_bug_copy = reactive(false)

//用作选择哪个分析的判断
var which_analysis = ref('')

//选择框
var Traffic_data = ref('')
var steal_data = ref('')
const Traffic_datas = [
    '所有偷窃案件',
    '室内偷窃',
    '户外偷窃',

]
var count_data = []
const count_datas = [
    'count'
]
// 日期选择
const date_value = ref('')
//日期选择快捷键
const shortcuts = [
    {
        text: '本月',
        value: [new Date(), new Date()],
    },
    {
        text: '今年',
        value: () => {
            const end = new Date()
            const start = new Date(new Date().getFullYear(), 0)
            return [start, end]
        },
    },
    {
        text: '六个月内',
        value: () => {
            const end = new Date()
            const start = new Date()
            start.setMonth(start.getMonth() - 6)
            return [start, end]
        },
    },
]

function close_this_analyse(e) {
    //先初始化关闭Box的数据
    is_close_bug = [false, false, false]
    is_close_bug_copy = false,
        Traffic_data.value = ''
    date_value.value = ''

    //再开始执行
    is_close_bug[0] = true
    is_open_bug[0] = false
    is_open_bug[1] = true

    if (e == '分层设色') {
        which_analysis.value = '分层设色'
    } else if (e == '局部自相关') {
        which_analysis.value = '局部自相关'
    }
}
// 数据监听
watch([Traffic_data, date_value], ([newTraffic_data, newvalue2], [oldTraffic_data, oldvalue2]) => {
    if (newTraffic_data !== '' && oldTraffic_data !== '') {
        if (which_analysis.value == '分层设色') {
            is_open_bug[2] = true
        } else if (which_analysis.value == '局部自相关') {
            is_open_bug_copy = true
        }

    }
});

// 回退到一次组情况
function return_box_fh() {
    //启动关闭动画
    is_close_bug[0] = false

    //只有第二个打开的时候才需要启动第二个盒子的关闭动画
    if (is_open_bug[1] && which_analysis.value == '分层设色') {
        is_close_bug[1] = true
    } else if (is_open_bug[1] && which_analysis.value == '局部自相关') {
        is_close_bug[1] = true
    }
    //只有三个盒子打开的时候才需要启动第三个盒子的关闭动画
    if (is_open_bug[2] && which_analysis.value == '分层设色') {
        is_close_bug[2] = true
    } else if (is_open_bug_copy && which_analysis.value == '局部自相关') {
        is_close_bug_copy = true

    }
    //打开box的数据回到最初
    is_open_bug[0] = true
    is_open_bug[1] = false
    is_open_bug[2] = false
    is_open_bug_copy = false
}

onMounted(() => {
    is_open_bug[0] = true
})



</script>

<style scoped lang="less">
.Message_prompts_box {
    position: absolute;
    bottom: 30vh;
    left: 0.5vw;
    width: 12vw;
    height: 10vh;
    background: rgba(15, 37, 66, 0.5);
    // border: 1.5px solid rgba(15, 37, 66, 0.8);
    border-radius: 20px;
    box-shadow: 0px 0px 12px rgba(0, 0, 0, 0.3);

    .Message_prompts_title {
        position: absolute;
        top: 0.1vh;
        left: 2vw;
        color: rgba(255, 255, 255, 0.863);
        width: 5vw;
        font-family: 'ziku';
        font-size: 1.2em;
        letter-spacing: 4px;
    }

    .Message_prompts_text {
        position: absolute;
        top: 4vh;
        left: 2vw;
        color: white;
        width: 12vw;
        font-family: 'albb';
        font-weight: 700;
        font-size: 0.9em;
        letter-spacing: 2px;
    }
}

.Case_analysis_traffic_box {
    position: absolute;
    top: 8vh;
    left: 0.5vw;

    .box_position {
        width: 22vw;
        height: 4vh;
        background: rgb(15, 37, 66);
        border-bottom: 2px solid rgba(255, 255, 255, 0.76);

        line-height: 4vh;
        font-family: 'ziku';
        font-size: 1.2em;
        color: rgb(255, 255, 255);
        text-align: center;
        letter-spacing: 2px;
    }

    .bottom_tool {
        position: relative;
        top: 0vh;
        left: 0vw;
        width: 22vw;
        height: 5vh;
        background: rgba(15, 37, 66, 0.5);
        border-top: 1px solid rgba(255, 255, 255, 0.582);

        line-height: 5vh;
        font-family: 'ziku';
        font-size: 1.1em;
        color: rgb(255, 255, 255);
        text-align: center;
        letter-spacing: 2px;

        .bottom_tool_img {
            position: absolute;
            right: 3.5vw;
            top: 1.4vh;
            width: auto;
            height: 2.2vh;
            cursor: pointer;
        }

        .bottom_tool_title {
            position: absolute;
            right: 1vw;
            top: 0.2vh;
            display: inline-block;
            font-family: 'ziku';
            font-size: 1em;
            color: rgba(255, 255, 255, 1);
            letter-spacing: 2px;
            cursor: pointer;

        }

    }

    .box_open {
        position: relative;
        width: 22vw;
        height: 0vh;
        background: rgba(15, 37, 66, 0.5);
        overflow: hidden;

        &.actived {
            animation: decline 0.5s forwards;
        }

        &.close_actived {
            animation: withdraw 0.5s forwards;
        }

        .chose_analysis {
            float: left;
            width: 11vw;
            height: 5vh;
            background: rgba(255, 255, 255, 0);

            color: rgba(255, 255, 255, 0.5);
            font-family: 'ziku';
            font-size: 1.1em;
            letter-spacing: 1px;
            line-height: 5vh;
            text-align: center;

            cursor: pointer;

            &:hover {
                color: rgb(255, 255, 255);
                background: rgba(46, 128, 236, 0.692);
            }

        }

    }

    .second_box_open {
        position: relative;
        width: 22vw;
        height: 0vh;
        background: rgba(15, 37, 66, 0.5);
        overflow: hidden;

        &.actived {
            animation: decline_size 1s forwards;
        }

        &.close_actived {
            animation: withdraw_size 0.5s forwards;
        }

        .second_box_select_data {
            position: relative;
            top: 4vh;

            .select_Traffic_datas_text {
                position: absolute;
                left: 1vw;
                top: 1vh;
                width: 10vw;
                font-family: 'albb';
                font-size: 1em;
                color: rgb(255, 255, 255);
                font-weight: 600;
                letter-spacing: 1.5px;
            }

            .select_Traffic_datas {
                position: absolute;
                top: 0vh;
                right: 1vw;
                background-color: transparent;
                border: 2px solid rgba(43, 135, 158, 0.7);
                color: rgba(255, 255, 255, 0.658);
                padding: 2px 8px;
                font-size: 0.9em;
                cursor: pointer;

                font-family: 'ziku';
                letter-spacing: 1px;

                border-radius: 3px;
                width: 15vw;
                height: 4vh;
            }

            option {
                background-color: none;
                color: rgb(82, 82, 82);
                // padding: 5px;
            }

            .select_Traffic_datas:focus {
                outline: none;
            }
        }

        .second_box_select_data_time {
            position: relative;
            top: 12vh;

            .select_Traffic_datas_time_text {
                position: absolute;
                left: 1vw;
                top: 1vh;
                width: 10vw;
                font-family: 'albb';
                font-size: 1em;
                color: rgb(255, 255, 255);
                font-weight: 600;
                letter-spacing: 1.5px;
            }

            .select_Traffic_datas_time {
                position: absolute;
                right: 1vw;

                :deep(.el-input__wrapper ){
                    background-color: rgba(255, 255, 255, 0);
                    border: 2px solid rgba(43, 135, 158, 0.7);
                    height: 3.7vh;
                    width: 13.8vw;
                }

                :deep(.el-date-editor.el-input__wrapper ){
                    box-shadow: 0px 0px 0px 0px
                }
            }
        }
    }

    .third_box_open {
        position: relative;
        width: 22vw;
        height: 0vh;
        background: rgba(15, 37, 66, 0.5);
        overflow: hidden;

        &.actived {
            animation: decline_size 1s forwards;
        }

        &.close_actived {
            animation: withdraw_size 0.5s forwards;
        }

        .search_box {
            position: absolute;
            top: 0vh;

            .search_box_text {
                position: absolute;
                left: 1vw;
                top: 1vh;
                width: 10vw;
                font-family: 'albb';
                font-size: 1em;
                color: rgb(255, 255, 255);
                font-weight: 600;
                letter-spacing: 1.5px;
            }

            .select_steal_datas {
                position: absolute;
                top: 0vh;
                left: 5.9vw;
                background-color: transparent;
                border: 2px solid rgba(43, 135, 158, 0.7);
                color: rgba(255, 255, 255, 0.658);
                padding: 2px 8px;
                font-size: 0.9em;
                cursor: pointer;

                font-family: 'ziku';
                letter-spacing: 1px;

                border-radius: 3px;
                width: 5.5vw;
                height: 4vh;
            }

            option {
                background-color: none;
                color: rgb(82, 82, 82);
                // padding: 5px;
            }

            .select_steal_datas:focus {
                outline: none;
            }
        }

        .search_box_second {
            position: absolute;
            top: 0vh;
            left: 11.5vw;

            .search_second_box_text {
                position: absolute;
                left: 1vw;
                top: 1vh;
                width: 10vw;
                font-family: 'albb';
                font-size: 1em;
                color: rgb(255, 255, 255);
                font-weight: 600;
                letter-spacing: 1.5px;
            }
        }

        input {
            position: absolute;
            top: 0vh;
            left: 5.9vw;

            background-color: transparent;
            border: 2px solid rgba(43, 135, 158, 0.7);
            color: rgba(255, 255, 255, 0.658);
            /* 设置字体颜色为白色 */
            padding: 2px 8px;
            font-size: 1em;
            cursor: pointer;

            font-family: 'ziku';
            letter-spacing: 1px;

            border-radius: 5px;
            width: 2.5vw;
            height: 3.2vh;
        }

        input:focus {
            outline: none;
            // 去掉点击的阴影
        }
    }

    .third_box_open_copy {
        position: relative;
        width: 22vw;
        height: 0vh;
        background: rgba(15, 37, 66, 0.5);
        overflow: hidden;

        &.actived {
            animation: decline_size 1s forwards;
        }

        &.close_actived {
            animation: withdraw_size 0.5s forwards;
        }

        .select_Traffic_datas_text_copy {
            position: absolute;
            left: 1vw;
            top: 1vh;
            width: 10vw;
            font-family: 'albb';
            font-size: 1em;
            color: rgb(255, 255, 255);
            font-weight: 600;
            letter-spacing: 1.5px;
        }

        .select_Traffic_datas_copy {
            position: absolute;
            top: 0vh;
            left: 5.9vw;
            background-color: transparent;
            border: 2px solid rgba(43, 135, 158, 0.7);
            color: rgba(255, 255, 255, 0.658);
            padding: 2px 8px;
            font-size: 0.9em;
            cursor: pointer;

            font-family: 'ziku';
            letter-spacing: 1px;

            border-radius: 3px;
            width: 5vw;
            height: 4vh;
        }

        option {
            background-color: none;
            color: rgb(82, 82, 82);
            // padding: 5px;
        }

        .select_Traffic_datas_copy:focus {
            outline: none;
        }

        .search_box_second_copy {
            position: absolute;
            top: 0vh;
            left: 11vw;

            .search_second_box_text_copy {
                position: absolute;
                left: 1vw;
                top: 1vh;
                width: 10vw;
                font-family: 'albb';
                font-size: 1em;
                color: rgb(255, 255, 255);
                font-weight: 600;
                letter-spacing: 1.5px;
            }

            input {
                position: absolute;
                top: 0vh;
                left: 5.9vw;

                background-color: transparent;
                border: 2px solid rgba(43, 135, 158, 0.7);
                color: rgba(255, 255, 255, 0.658);
                /* 设置字体颜色为白色 */
                padding: 2px 8px;
                font-size: 1em;
                cursor: pointer;

                font-family: 'ziku';
                letter-spacing: 1px;

                border-radius: 5px;
                width: 3vw;
                height: 3.2vh;
            }

            input:focus {
                outline: none;
                // 去掉点击的阴影
            }
        }



    }

    .start_analysis_btn {
        position: absolute;
        left: 1vw;
        top: 8vh;
        width: 20vw;
        height: 4vh;
        border-radius: 5px;
        background: rgba(15, 37, 66, 0.6);
        border: 1px solid rgba(15, 37, 66, 1);
        cursor: pointer;

        color: rgba(255, 255, 255, 0.6);
        font-family: 'ziku';
        font-size: 1.1em;
        letter-spacing: 1px;
        line-height: 4vh;
        text-align: center;

        &:hover {
            color: rgba(255, 255, 255, 1);
            background: rgba(15, 37, 66, 0.8);
        }
    }

    .start_analysis_btn_second {
        position: absolute;
        left: 1vw;
        top: 0vh;
        width: 20vw;
        height: 4vh;
        border-radius: 5px;
        background: rgba(15, 37, 66, 0.6);
        border: 1px solid rgba(15, 37, 66, 1);
        cursor: pointer;

        color: rgba(255, 255, 255, 0.6);
        font-family: 'ziku';
        font-size: 1.1em;
        letter-spacing: 1px;
        line-height: 4vh;
        text-align: center;

        &:hover {
            color: rgba(255, 255, 255, 1);
            background: rgba(15, 37, 66, 0.8);
        }
    }

    .Description_text {
        position: absolute;
        left: 1.25vw;
        top: 6vh;
        width: 20vw;
        height: 10vh;
        background: rgba(245, 222, 179, 0);

        color: rgba(255, 255, 255, 0.945);
        font-family: 'albb';
        font-weight: 600;
        font-size: 0.9em;
        letter-spacing: 1px;
        line-height: 1.5;
        // text-align: center;
    }
}

@keyframes decline {
    from {

        height: 0vh;
    }

    to {

        height: 5vh;
    }
}

@keyframes withdraw {
    from {

        height: 5vh;
    }

    to {

        height: 0vh;
    }
}

@keyframes decline_size {
    from {

        height: 0vh;
    }

    to {

        height: 20vh;
    }
}

@keyframes withdraw_size {
    from {

        height: 20vh;
    }

    to {

        height: 0vh;
    }
}

.Tooltip_animation {
    &-enter-active {
        transition: all 0.5s cubic-bezier(.62, -0.14, .62, 1.25);
        opacity: 0.5;
        transform: translateX(-100%);
    }

    &-enter-to {
        transform: translateX(0%);
        opacity: 1;
    }

    &-leave-active {
        transition: all 0.3s ease-out;
        opacity: 1;
    }

    &-leave-to {
        opacity: 0;
    }
}
</style>