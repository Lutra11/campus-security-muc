<script>
export default {
    emits: ['showPop','close_pop'],
    methods: {
        showPop() {
            this.$emit('showPop');
        },
        close_pop(){
            this.$emit('close_pop');
        }
    },
};
</script>

<template>
    <transition name="el-fade-in-linear">
        <div>
            <div class="pop" @click="showPop">
                <div class="title"> 添加天气预警 </div>


                <div class="row row1">
                    <div class="left">预警名称</div>
                    <div class="right">
                        <input type="text" placeholder="请输入">
                    </div>
                </div>

                <div class="row row1">
                    <div class="left">监控目标</div>
                    <div class="right">
                        <input type="text" placeholder="请输入">
                    </div>
                </div>

                <div class="row row3">
                    <div class="left">预警规则</div>
                    <div class="right ">
                        <input type="checkbox" id="checkbox" name="checkbox1">
                        <span for="checkbox">暴雨预警</span>
                        <input type="checkbox" id="checkbox" name="checkbox1">
                        <span for="checkbox">雷电预警</span>
                        <input type="checkbox" id="checkbox" name="checkbox1">
                        <span for="checkbox">高温预警</span>
                        <input type="checkbox" id="checkbox" name="checkbox1">
                        <span for="checkbox">大风预警</span>
                        <input type="checkbox" id="checkbox" name="checkbox1">
                        <span for="checkbox">降雪预警</span>
                        <input type="checkbox" id="checkbox" name="checkbox1">
                        <span for="checkbox">冰雹预警</span>
                    </div>
                </div>

                <div class="row row4">
                    <div class="left">时间范围</div>
                    <div class="right">
                        <input type="checkbox" id="checkbox" name="checkbox2">
                        <span for="checkbox"> 周一</span>
                        <input type="checkbox" id="checkbox" name="checkbox2">
                        <span for="checkbox"> 周二</span>
                        <input type="checkbox" id="checkbox" name="checkbox2">
                        <span for="checkbox"> 周三</span>
                        <input type="checkbox" id="checkbox" name="checkbox2">
                        <span for="checkbox">周四</span>
                        <input type="checkbox" id="checkbox" name="checkbox2">
                        <span for="checkbox"> 周五</span>
                        <input type="checkbox" id="checkbox" name="checkbox2">
                        <span for="checkbox">周六</span>
                        <input type="checkbox" id="checkbox" name="checkbox2">
                        <span for="checkbox"> 周日</span>
                    </div>
                </div>

                <div class="row row1">
                    <div class="left">负责人员</div>
                    <div class="right">
                        <input type="text" placeholder="请输入">
                    </div>
                </div>

                <div class="bottem "></div>
                <div>
                    <span @click="close_pop()" class="click_change2" onselectstart="return false;">保存</span>
                    <span @click="close_pop()" class="click_change2" onselectstart="return false;">取消</span>
                </div>
            </div>
        </div>
    </transition>
</template>

<style scoped lang="less">
.pop {
    position: fixed;
    top: 40%;
    left: 50%;
    transform: translate(-50%, -50%);
    border: 2px solid rgba(43, 135, 158, 0.7);
    background: rgba(27, 44, 73, 0.8);
    width: 32vw;
    height: 47vh;
    font-family: "ziku";
}

.title {
    display: flex;
    width: 32vw;
    height: 5vh;
    border: 1px solid rgba(61, 181, 236, 0.651);
    align-items: center;
    justify-content: center;
    font-size: 20px;
    color: #ffffff;
    background: rgba(27, 44, 73, 0.933);
}

.row {
    width: 32vw;
    height: 4.5vh;
    border: solid 0.5px rgba(144, 201, 223, 0.705);
    color: #ffffff;
    font-size: 16px;
    display: flex;
    flex-direction: row;
    line-height: 4.5vh;

    .left {
        width: 10vw;
        text-align: center;
    }

    .right {
        left: 11vw;
        width: 21vw;
        height: 4.5vh;
    }
}

.row1 {
    .right input[type="text"]::placeholder {
        color: #ffffffd7;
        /* 设置占位符文本的字体颜色 */
    }

    input {

        width: 18vw;
        height: 2.5vh;
        font-size: 16px;
        color: white;
        background-color: #ffffff1f;
        border: #ffffffc0 solid 1.5px;

    }
}

//修改预警规则
.row3 {
    width: 32vw;
    height: 9vh;

    .left {
        line-height: 9vh;
    }

    .right {
        span {
            margin-right: 2.1vw;
        }

        input {
            margin-right: 0.5vw;
        }
    }
}

//
.row4 {

    width: 32vw;
    height: 9vh;

    .left {
        line-height: 9vh;
    }

    .right {
        span {
            margin-right: 2vw;
        }

        input {
            margin-right: 0.5vw;
        }
    }
}

.click_change2 {
    position: relative;
    display: inline-block;
    top: 2.5vh;
    width: 4vw;
    height: 3vh;
    color: #ffffff;
    font-size: 18px;
    background: rgba(255, 255, 255, 0);
    border: #ffffffc7 solid 1px;
    padding: 4px 8px;
    cursor: pointer;
    border-radius: 3px;
    text-align: center;
    line-height: 3vh;

    &:first-child {
        left: 7vw;
    }

    &:last-child {
        left: 14vw;
    }

    &:hover {
        background: rgba(38, 125, 255, 0.514);
    }
}



.modal-content {
    background: rgb(218, 183, 183);
    border-radius: 4px;
    position: relative;
    width: 30vw;
    height: 4vh;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
    transition: opacity 1s;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
    opacity: 0;
}
</style>