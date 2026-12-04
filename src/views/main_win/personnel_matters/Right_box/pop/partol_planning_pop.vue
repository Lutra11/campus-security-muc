<script setup>
import { ref } from 'vue'
const emit = defineEmits(["hidden", "draw_guad_line", "add_item"])
var item_name = ref("")
var item = {
    name: item_name.value,
    repeat: "是",
    cycle: "日",
    strength: "强",
    demand: "照片上传",
    details: "详情"
}

//绘制
function click_draw() {
    emit("draw_guad_line")
}

//清除
function click_clear() {

}

//保存按钮
function click_save() {
    emit("hidden")
    item = {
        name: item_name.value,
        repeat: "是",
        cycle: "日",
        strength: "强",
        demand: "照片上传",
        details: "详情"
    }
    emit("add_item", item)
}

//取消按钮
function click_exit() {
    emit("hidden")
}

</script>

<template>
    <transition name="el-zoom-in-center">
        <div class="patrol_panning_pop">
            <div class="title"> 制定巡逻计划 </div>
            <div class="row row1">
                <div class="left">巡逻名称</div>
                <div class="right">
                    <input type="text" v-model="item_name" placeholder="请输入任务名">
                </div>
            </div>

            <div class="row row2">
                <div class="left">重复任务</div>
                <div class="right ">
                    <input type="radio" id="checkbox" name="checkbox1">
                    <span for="checkbox1">是</span>
                    <input type="radio" id="checkbox" name="checkbox1">
                    <span for="checkbox2">否</span>
                </div>
            </div>
            <div class="row row2">
                <div class="left">任务周期</div>
                <div class="right">
                    <input type="radio" id="checkbox" name="checkbox2">
                    <span for="checkbox">每日</span>
                    <input type="radio" id="checkbox" name="checkbox2">
                    <span for="checkbox">每周</span>
                    <input type="radio" id="checkbox" name="checkbox2">
                    <span for="checkbox">每月</span>
                    <input type="radio" id="checkbox" name="checkbox2">
                    <span for="checkbox">每季</span>
                    <input type="radio" id="checkbox" name="checkbox2">
                    <span for="checkbox">每年</span>
                </div>
            </div>
            <div class="row row3">
                <div class="left">巡逻线路</div>
                <div class="right">
                    <div>
                        <span @click="click_draw" class="click_change1" onselectstart="return false;">规划</span>
                        <span @click="click_clear" class="click_change1" onselectstart="return false;">清除</span>
                    </div>
                </div>
            </div>
            <div class="row row2">
                <div class="left">巡逻强度</div>
                <div class="right ">
                    <input type="radio" id="checkbox" name="checkbox3">
                    <span for="checkbox">高</span>
                    <input type="radio" id="checkbox" name="checkbox3">
                    <span for="checkbox">中</span>
                    <input type="radio" id="checkbox" name="checkbox3">
                    <span for="checkbox">低</span>
                </div>
            </div>
            <div class="row row2">
                <div class="left">巡逻要求</div>
                <div class="right ">
                    <input type="checkbox" id="checkbox" name="checkbox">
                    <span for="checkbox">位置打卡</span>
                    <input type="checkbox" id="checkbox" name="checkbox">
                    <span for="checkbox">照片上传</span>
                </div>
            </div>
            <div class="row  row4">
                <div class="left">巡逻重点</div>
                <div class="right ">
                    <input type="checkbox" id="checkbox" name="checkbox">
                    <span for="checkbox">监控摄像头</span>
                    <input type="checkbox" id="checkbox" name="checkbox">
                    <span for="checkbox">红外线探头</span>
                    <input type="checkbox" id="checkbox" name="checkbox">
                    <span for="checkbox">室外消防栓</span>
                    <input type="checkbox" id="checkbox" name="checkbox">
                    <span for="checkbox">室内消防栓</span>
                    <input type="checkbox" id="checkbox" name="checkbox">
                    <span for="checkbox">手动报警器</span>
                    <input type="checkbox" id="checkbox" name="checkbox">
                    <span for="checkbox">烟雾探测器</span>
                    <input type="checkbox" id="checkbox" name="checkbox">
                    <span for="checkbox">温感探测器</span>
                    <input type="checkbox" id="checkbox" name="checkbox">
                    <span for="checkbox">防火卷帘门</span>
                    <input type="checkbox" id="checkbox" name="checkbox">
                    <span for="checkbox">楼层显示器</span>
                    <input type="checkbox" id="checkbox" name="checkbox">
                    <span for="checkbox">不规范交通</span>
                    <input type="checkbox" id="checkbox" name="checkbox">
                    <span for="checkbox">车辆乱停放</span>
                </div>
            </div>
            <div class="bottem "></div>
            <div>
                <span @click="click_save" class="click_change2" onselectstart="return false;">保存</span>
                <span @click="click_exit" class="click_change2" onselectstart="return false;">取消</span>
            </div>
        </div>
    </transition>
</template>

<style scoped lang="less">
.patrol_panning_pop {
    display: flex;
    flex-direction: column;
    transform: translate(-50%, -50%);
    border: solid 2px #112341;
    background-color: #112341;
    width: 40.1vw;
    height: 65vh;

    .title {
        display: flex;
        width: 40vw;
        height: 5.5vh;
        background-color: #112547;
        border: solid 1px #90c9dfb4;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        color: #ffffff;
    }

    .row {
        width: 40vw;
        height: 5vh;
        background-color: #e5ecfa00;
        border: solid 0.5px #90c9dfb4;
        color: #ffffff;
        font-size: 18px;
        display: flex;
        flex-direction: row;
        line-height: 5vh;

        .left {
            width: 10vw;
            height: 5vh;
            padding-left: 2.5vw;

        }

        .right {
            height: 5vh;

            input[type="checkbox"] {
                width: 25px;
                height: 18px;
                margin-top: 8px;
            }

            span {
                margin-right: 24px;
            }
        }
    }

    .row1 {
        .right input[type="text"]::placeholder {
            color: #ffffff;
            /* 设置占位符文本的字体颜色，这里使用红色 (#FF0000) 作为示例 */
        }

        input {
            position: relative;
            width: 26vw;
            height: 3vh;
            font-size: 18px;
            color: white;
            background-color: #ffffff1f;
            border: #ffffff solid 1px;

        }
    }

    .row2 {
        .right {
            input {
                width: 1.2vw;
                margin-right: 12px;

            }

        }
    }

    .row3 {
        .right {
            .click_change1 {
                width: 3vw;
                height: 1.8vh;
                top: 0.6vh;
                background: rgba(38, 125, 255, 0.082);
                border: #ffffffc7 solid 1px;
                padding: 4px 8px;
                cursor: pointer;
                border-radius: 2px;

                &:hover {
                    background: rgba(38, 125, 255, 0.514);
                }
            }
        }
    }

    .row4 {

        height: 15vh;

        .left {
            margin-top: 45px;
        }

        .right {
            margin-left: 1vw;

            input {
                width: 1.2vw;
                margin-right: 10px;

            }
        }

    }

    .click_change2 {
        position: relative;
        top: 6vh;
        width: 5vw;
        height: 6vh;
        color: #ffffff;
        font-size: 18px;
        background: rgba(255, 255, 255, 0);
        border: #ffffffc7 solid 1px;
        padding: 8px 16px;
        cursor: pointer;
        border-radius: 3px;

        &:first-child {
            left: 14vw;
        }

        &:last-child {
            left: 20vw;
        }

        &:hover {
            background: rgba(38, 125, 255, 0.514);
        }
    }

}
</style>