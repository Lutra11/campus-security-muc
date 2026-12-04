<!-- eslint-disable vue/multi-word-component-names -->
<template>
    <div class="pop">
        <div class="modal-content" @click.stop>
            <div class="pop_infor1">
                <slot name="img"></slot>
                <span class="title1"></span>
            </div>
            <div class="pop_infor2">
                <div class="img2"></div>
                <span class="title">&nbsp;&nbsp;地&nbsp;&nbsp;&nbsp;&nbsp;点&nbsp;&nbsp;&nbsp;: </span>
                <slot name="site"></slot>
            </div>
            <div class="pop_infor3">
                <div class="img3"></div>
                <span class="title">&nbsp;&nbsp;问&nbsp;&nbsp;&nbsp;&nbsp;题&nbsp;&nbsp;&nbsp;: </span>
                <slot name="question"></slot>
            </div>
            <div class="pop_infor4">
                <div class="img4"></div>
                <span class="title">上报时间&nbsp;: </span>
                <slot name="time"></slot>
            </div>
            <div class="pop_infor5">
                <div class="img5"></div>
                <span class="title">处理状态&nbsp;: </span>
                <slot name="state"></slot>
            </div>
            <div class="pop_infor6">
                <div class="img6"></div>
                <span class="title">分派人员&nbsp;: </span>
                <span>{{ worker_name }}</span>
            </div>
            <button class="button_operate" @click="dispatch">操作详情</button>
        </div>
        <button class="button_mistake" @click="showPop">&times;</button>
        <Transition name="dispatch_trans">
            <div class="dispatch" v-show="isShow">
                <el-table :data="tableData" style="width: 100%" height="100%" :header-cell-style="{
                    color: '#fff',
                    background: '#0a3370',
                    fontWeight: '700',
                    fontSize: '2vh'
                }" :row-class-name="tableRowClassName">
                    <el-table-column prop="name" label="姓名" />
                    <el-table-column prop="skill" label="技能" />
                    <el-table-column prop="state" label="状态" />
                    <el-table-column label="操作">
                        <template v-slot="scope">
                            <button class="button" @click="operate(scope.row.name)">
                                <div class="view">
                                    <View />
                                </div>操作
                            </button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </Transition>

    </div>
</template>

<script setup>
import { ref } from 'vue';
const emit = defineEmits(['showPop'])
var isShow = ref(false)
var worker_name = ref("暂无")
function operate(name) {
    console.log(name);
    worker_name.value = name
}


function showPop() {
    emit('showPop');
}

function dispatch() {
    isShow.value = !isShow.value
}

const tableData = [
    {
        name: "王伟健",
        skill: "电工",
        state: "空闲",
        operate: ""
    },
    {
        name: "邵前",
        skill: "木工",
        state: "忙碌",
        operate: ""
    },
    {
        name: "吴班图",
        skill: "水管",
        state: "请假",
        operate: ""
    },
    {
        name: "林下平",
        skill: "机械",
        state: "空闲",
        operate: ""
    },

];

const tableRowClassName = ({ rowIndex }) => {
    if (rowIndex % 2 == 0) {
        return "warn-row";
    } else {
        return "warning-row";
    }
};

</script>

<style scoped lang="less">
.pop {
    position: fixed;
    top: 30%;
    left: 41vw;
    background-color: rgba(63, 87, 117, 0.507);
    width: 18vw;
    height: 48vh;
    background-image: url('../img/弹窗背景图.png');
    background-repeat: no-repeat;
    background-size: 18vw 48vh;

    .modal-content {
        padding: 1rem;
        border-radius: 4px;
        position: relative;
        width: 85%;
        height: 90%;
    }

    .dispatch {
        position: absolute;
        left: -27vw;
        top: 10vh;
        bottom: 10%;
        width: 25vw;
        height: 25vh;
        background-color: rgba(231, 191, 191, 0.205);
    }
}

.pop_infor1 {
    position: absolute;
    top: 0.3vh;
    left: 0.3vh;
}

.title1 {
    position: relative;
    left: 8vw;
    top: -12.5vh;
    font-size: 2vh;
    writing-mode: vertical-rl;
    color: #62c3f0;
    margin-left: 8vw;
    cursor: pointer;
}

.title {
    color: #00f7ff;
    left: 2vh;
    font-weight: bold;
}

.pop_infor2 {
    position: absolute;
    height: 1.5vw;
    width: 12.2vw;
    left: 3.2vw;
    top: 20vh;
    font-size: 0.9vw;
    color: #ffffff;
    border: #89cff046 1px solid;
    border-radius: 5px;
    background-color: #0066ff79;

    .img2 {
        position: absolute;
        width: 2vw;
        height: 1.9vw;
        background-image: url(../img/didian.png);
        background-repeat: no-repeat;
        background-size: 1.6vw 1.6vw;
        left: -1.7vw;
    }
}

.dispatch_trans {
    &-enter-active {
        transition: all 0.5s;
        transform: translateX(10%);
        opacity: 0;
    }

    &-enter-to {
        transform: translateX(0%);
        opacity: 1;
    }

    &-leave-active {
        transition: all 0.5s;
    }


    &-leave-to {
        transform: translateX(10%);
        opacity: 0;
    }
}

.pop_infor3 {
    position: absolute;
    height: 1.5vw;
    width: 12.2vw;
    left: 3.2vw;
    top: 25vh;
    font-size: 0.9vw;
    color: #ffffff;
    border: #89cff046 1px solid;
    border-radius: 5px;
    background-color: #0066ff79;
}

.img3 {
    position: absolute;
    width: 2vw;
    height: 1.9vw;
    background-image: url(../img/wenhao.png);
    background-repeat: no-repeat;
    background-size: 1.4vw 1.4vw;
    left: -1.7vw;
}

.pop_infor4 {
    position: absolute;
    height: 1.5vw;
    width: 12.2vw;
    left: 3.2vw;
    top: 30vh;
    font-size: 0.9vw;
    color: #ffffff;
    border: #89cff046 1px solid;
    border-radius: 5px;
    background-color: #0066ff79;
}

.img4 {
    position: absolute;
    width: 2vw;
    height: 1.9vw;
    background-image: url(../img/shijian.png);
    background-repeat: no-repeat;
    background-size: 1.3vw 1.3vw;
    left: -1.7vw;
}

.pop_infor5 {
    position: absolute;
    height: 1.5vw;
    width: 12.2vw;
    left: 3.2vw;
    top: 35vh;
    font-size: 0.9vw;
    color: #ffffff;
    border: #89cff046 1px solid;
    border-radius: 5px;
    background-color: #0066ff79;
}

.img5 {
    position: absolute;
    width: 2vw;
    height: 1.9vw;
    background-image: url(../img/shebeizhuangtai.png);
    background-repeat: no-repeat;
    background-size: 1.3vw 1.3vw;
    left: -1.7vw;
}

.pop_infor6 {
    position: absolute;
    height: 1.5vw;
    width: 12.2vw;
    left: 3.2vw;
    top: 40vh;
    font-size: 0.9vw;
    color: #ffffff;
    border: #89cff046 1px solid;
    border-radius: 5px;
    background-color: #0066ff79;
}

.img6 {
    position: absolute;
    width: 2vw;
    height: 1.9vw;
    background-image: url(../img/renyuan.png);
    background-repeat: no-repeat;
    background-size: 1.2vw 1.2vw;
    left: -1.7vw;
}

.button_operate {
    position: absolute;
    top: 44vh;
    left: 43%;
    height: 1.5vw;
    width: 4vw;
    font-size: 0.8vw;
    color: #2e2929;
    border: #0e5172 px solid;
    border-radius: 5px;
    background-color: #67a1c2;
    cursor: pointer;
}

.button_operate:hover {
    background-color: #5ea9ff;
    color: #ffffff;
}

.button_mistake {
    position: absolute;
    right: 2vw;
    top: 0;
    left: 95.5%;
    height: 2vh;
    width: 3vh;
    font-size: 2em;
    transform: translateX(-50%);
    background-color: #dfdfdf00;
    color: #000000;
}

.button_mistake:hover {
    color: #ffffff;
    cursor: pointer;
}



/*最外层透明*/
:deep(.el-table),
:deep(.el-table__expanded-cell) {
    background-color: transparent;
}

:deep(.el-table th),
:deep(.el-table tr),
:deep(.el-table td) {
    background-color: transparent;
    border: none;
    height: 4vh;
    color: #ffffff;
    font-size: 1.6vh;
    font-family: Source Han Sans CN Normal, Source Han Sans CN Normal-Normal;
    font-weight: Normal;
}

.el-table {
    --el-table-row-hover-bg-color: rgba(161, 153, 153, 0.219);
}

:deep(.el-table__inner-wrapper::before) {
    left: 0;
    bottom: 0;
    width: 100%;
    height: 0;
    z-index: 3;
}
</style>
