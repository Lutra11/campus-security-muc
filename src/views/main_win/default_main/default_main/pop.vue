<template>
    <div class="pop">
        <div class="modal-content">
            <span class="pop_infor2">近期事故</span>
            <div class="pop_infor">
                <span class="title">建筑信息:</span>
                <slot name="name"></slot>
            </div>

            <!--建筑信息-->
            <div class="list_box">
                <el-descriptions direction="vertical" :column="4" :size="small" border>

                    <el-descriptions-item label="头像" width="70px" align="center">
                        <el-avatar shape="square" :size="30" :src="headUrl" />
                    </el-descriptions-item>

                    <el-descriptions-item label="负责人" width="80px" align="center">
                        <slot name="director"></slot>
                    </el-descriptions-item>

                    <el-descriptions-item label="头像" width="70px" align="center">
                        <el-avatar shape="square" :size="30" :src="guardUrl" />
                    </el-descriptions-item>

                    <el-descriptions-item label="安保" width="80px" align="center">
                        <slot name="gurad"></slot>
                    </el-descriptions-item>

                    <el-descriptions-item width="80px" label="点击预览" align="center">
                        <slot name="picture">
                            <el-image v-if="updata_pic" style="width: 30px; height: 30px" :src="url" :zoom-rate="1.2"
                                :preview-src-list="srcList" :initial-index="4" fit="cover" />
                        </slot>
                    </el-descriptions-item>

                    <el-descriptions-item label="开放时间" width="110px">
                        <slot name="start_final"></slot>
                    </el-descriptions-item>

                    <el-descriptions-item label="建筑内部">
                        <button class="View_building_btn" @click="load_indoor()">{{ View_building_btn_text }}</button>
                    </el-descriptions-item>
                </el-descriptions>
            </div>

            <!--近期事件-->
            <div class="table">
                <el-table :data="tableData" style="width: 100%" height="100%" :header-cell-style='tableHeaderStyle'
                    :row-style="{ height: '3vh' }" :row-class-name="tableRowClassName">
                    <el-table-column prop="name" label="事件" width="" />
                    <el-table-column prop="duties" label="时间" width="" />
                    <el-table-column prop="postion" label="地点">
                    </el-table-column>
                </el-table>
            </div>
        </div>
        <img src="./img/下侧弹窗.png" style="position: absolute;top: 0;left: 0;width: 38vw;height: 22vh;">
        <img src="./img/右角关闭.png" class="close_showPop" @click="showPop">
        <img src="./img/下侧弹窗_标题分割线.png" style="position: absolute;top: 0vh;left: 0.5vw;width: 36.8vw;">

        <!-- <div class="load_indoor_class">
            <button @click="load_indoor('室内')">{{ isIndoor }}</button>
            <button @click="load_indoor('一楼')">一楼</button>
            <button @click="load_indoor('二楼')">二楼</button>
            <button @click="load_indoor('三楼')">三楼</button>
            <button @click="load_indoor('四楼')">四楼</button>
            <button @click="load_indoor('五楼')">五楼</button>
            <button @click="load_indoor('六楼')">六楼</button>
        </div> -->
    </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
// 调用defineEmits并定义要给父组件的方法，数组内可定义多个方法，此处不做演示，使用同理


//建筑路径

var url = ref('')
const srcList = [url.value]
var index = 1
//点击触发
var updata_pic = ref(true)
function switch_building_pic(pic_url) {
    index++
    if (index % 3 == 0) {
        tableData = tableData1
    } else if (index % 3 == 1) {
        tableData = tableData2
    } else {
        tableData = tableData3
    }

    url.value = pic_url
    srcList[0] = url.value
    updata_pic.value = false
    updata_pic.value = true

    guardUrl = guardUrls[index % 5]
    headUrl = headUrls[index % 5]
}

const guardUrls = [
    require('@/assets/pic/guard/OIP-C (14).jpg'),
    require('@/assets/pic/guard/OIP-C (20).jpg'),
    require('@/assets/pic/guard/OIP-C (21).jpg'),
    require('@/assets/pic/guard/OIP-C (11).jpg'),
    require('@/assets/pic/guard/OIP-C (6).jpg'),
]

const headUrls = [
    require('@/assets/pic/teacher/4.jpg'),
    require('@/assets/pic/teacher/5.jpg'),
    require('@/assets/pic/teacher/6.jpg'),
    require('@/assets/pic/teacher/7.jpg'),
    require('@/assets/pic/teacher/11.jpg'),
]


var guardUrl = guardUrls[index % 5]
//保安头像
var headUrl = headUrls[index % 5]



const tableData1 = [
    {
        name: '物品丢失',
        duties: '2023.9.17',
        postion: '405'
    },
    {
        name: '口角争执',
        duties: '2023.9.6',
        postion: '106'
    },
    {
        name: '人员跌倒',
        duties: '2023.9.24',
        postion: '511'
    },
    {
        name: '物品丢失',
        duties: '2023.9.8',
        postion: '602'
    },
    {
        name: '物品丢失',
        duties: '2023.9.27',
        postion: '312'
    },
]
var tableData = tableData1

const tableData2 = [
    {
        name: '口角争执',
        duties: '2023.9.6',
        postion: '106'
    },
    {
        name: '物品丢失',
        duties: '2023.9.17',
        postion: '405'
    },
    {
        name: '人员跌倒',
        duties: '2023.9.24',
        postion: '511'
    },
    {
        name: '物品丢失',
        duties: '2023.9.8',
        postion: '602'
    },
    {
        name: '物品丢失',
        duties: '2023.9.27',
        postion: '312'
    },
]

const tableData3 = [
    {
        name: '人员跌倒',
        duties: '2023.9.24',
        postion: '511'
    },
    {
        name: '物品丢失',
        duties: '2023.9.8',
        postion: '602'
    },
    {
        name: '物品丢失',
        duties: '2023.9.17',
        postion: '405'
    },
    {
        name: '口角争执',
        duties: '2023.9.6',
        postion: '106'
    },
    {
        name: '物品丢失',
        duties: '2023.9.27',
        postion: '312'
    },
]

const tableHeaderStyle = {
    'background': 'sky blue',
    'background-color': '#00000000',
    color: 'white',
    fontSize: '1.3vh',
    fontWeight: '600',
}
const tableRowClassName = ({ row, rowIndex }) => {
    if (rowIndex % 2 == 0) {
        return "warn-row";
    } else {
        return "warning-row";
    }
}
const View_building_btn_text = ref('点击查看')
const View_building_btn_text_defult = ref('点击查看')
const View_building_btn_text_change = ref('刷新')

// 引入defineEmits
const emits = defineEmits(['showPop', 'load_indoor'])

function showPop() {
    // 第一个参数为要传递的事件名，第二个参数为要传递的值
    if (isIndoor.value == "室内") {
        emits('showPop')
    }

}

var isShow = false
const isIndoor = ref("室内")
function load_indoor() {
    emits('load_indoor', isShow)
    isShow = !isShow
    View_building_btn_text.value = View_building_btn_text_change.value
    if (isIndoor.value == "室内") {
        isIndoor.value = "室外"
    } else if (isIndoor.value == "室外") {
        isIndoor.value = "室内"
    }

}

defineExpose({ switch_building_pic })
</script>

<style scoped lang="less">
.load_indoor_class {
    display: flex;
    flex-direction: column;
    position: absolute;
    left: -3vw;
    top: 0;

}

.pop {
    position: fixed;
    left: 30.8vw;
    bottom: 1.2vh;
    /* transform: translate(-100%, 0%); */
    width: 38vw;
    height: 22vh;
    background: rgba(245, 222, 179, 0);
    z-index: 15;
    // background-image: url(../img/pleftbox2mid.png);
    // background-size: 20vw 40vh;

    .modal-content {
        position: relative;
        width: 100%;
        height: 100%;
    }

    .pop_infor {
        position: absolute;
        width: 20vw;
        height: 5vh;
        top: 1.4vh;
        left: 2.5vw;
        font-size: 0.8vw;
        font-family: 'albb';
        font-weight: 600;
        color: rgb(255, 255, 255);
        z-index: 18;
    }

    .pop_infor2 {
        position: absolute;
        width: 20vw;
        height: 5vh;
        top: 1.4vh;
        left: 21.2vw;
        font-size: 0.8vw;
        font-family: 'albb';
        font-weight: 600;
        color: rgb(255, 255, 255);
        z-index: 18;
    }

    .pop_infor_people {
        position: absolute;
        top: 5vh;
        right: 0vw;
        width: 12vw;
        height: 7vh;
        background-color: rgba(4, 62, 109, 0.308);
        border-bottom: 0.4vh solid rgb(4, 62, 109);

        .img_people {
            position: absolute;
            width: 5vh;
            height: 5vh;
            left: 1vw;
            top: 1vh;
            background-image: url(../img/负责人.png);
            background-size: 5vh 5vh;
        }

        .title_people {
            margin-left: 8vh;
            line-height: 7vh;
            font-weight: 800;
            font-size: 1.7vh;
            color: rgb(172, 172, 172);
        }
    }

    .pop_infor_protect {
        position: absolute;
        top: 12vh;
        right: 0vw;
        width: 12vw;
        height: 7vh;
        background-color: rgba(4, 62, 109, 0.308);
        border-bottom: 0.4vh solid rgb(4, 62, 109);


        .img_protect {
            position: absolute;
            width: 5vh;
            height: 5vh;
            left: 1vw;
            top: 1vh;
            background-image: url(../img/保安.webp);
            background-size: 5vh 5vh;
        }

        .title_protect {
            margin-left: 8vh;
            line-height: 7vh;
            font-size: 1.7vh;
            color: rgb(172, 172, 172);
        }

    }


    .pop_infor_time {
        position: absolute;
        top: 19vh;
        right: 0vw;
        width: 12vw;
        height: 7vh;
        font-size: 1.7vh;
        background-color: rgba(4, 62, 109, 0.4);
        border-bottom: 0.4vh solid rgb(4, 62, 109);

        .img_time {
            position: absolute;
            width: 4vh;
            height: 4vh;
            left: 1vw;
            top: 1vh;
            background-size: 5vh 5vh;

        }

        .title_time {
            margin-left: 6.5vh;
            line-height: 7vh;
            font-weight: 700;
            font-size: 1.7vh;
            color: rgb(172, 172, 172);
        }
    }

    .pop_infor_notes {
        position: absolute;
        top: 27vh;
        left: 0.5vw;
        right: 0vw;
        width: 20vw;
        height: 8vh;

        .icon_notes {
            position: absolute;
            width: 1.5vw;
            height: 1.5vw;
            color: aliceblue !important;

        }

        .title_notes {
            margin-left: 1.8vw;
            font-size: 1.8vh;
            color: rgb(255, 255, 255);
        }

    }

    .pop_infor_picture {
        position: absolute;
        width: 8vw;
        height: 21.5vh;
        top: 5vh;
        left: 0.5vw;
        font-size: 1.6vh;
        background-image: url(../img/bg.jpg);
        background-size: 8vw 21.5vh;
    }


}

.table {
    position: absolute;
    top: 4.5vh;
    right: 0.75vw;
    width: 17.8vw;
    height: 16.5vh;
    z-index: 16;
}

.list_box {
    position: absolute;
    top: 4.5vh;
    left: 0.8vw;
    z-index: 25;

    .View_building_btn {
        border-radius: 3px;
        cursor: pointer;
        padding: 5px 8px;
        background: rgba(32, 113, 133, 0.596);
        color: white;
        font-family: 'ziku';

        &:hover {
            background: rgba(32, 113, 133, 0.801)
        }
    }
}

.close_showPop {
    position: absolute;
    top: 0;
    right: 0;
    opacity: 0.6;
    cursor: pointer;
    z-index: 20;
    transition: all 0.3s;

    &:hover {
        opacity: 0.8;
    }
}

/*最外层透明*/
:deep(.el-table),
:deep(.el-table__expanded-cell) {
    background-color: #00447469;
}

//行样式
:deep(.el-table th),
:deep(.el-table tr),
:deep(.el-table td) {
    background-color: transparent;
    border: none;
    height: 4vh;
    color: #ffffff;
    font-size: 1.2vh;
    // font-weight: 800;
    // font-family: Source Han Sans CN Normal, Source Han Sans CN Normal-Normal;
    font-weight: Normal;
}


//鼠标hover后行样式
.el-table {
    --el-table-row-hover-bg-color: #004374bb;
}

//修改表格头部高度
:deep(.el-table__header tr),
:deep(.el-table__header th) {
    padding: 0;
    height: 3vh;
    font-size: 2vh;
    background-color: #004474;
}

//每行的底线
:deep(table td) {
    border-bottom: none !important;
}

//奇数行颜色
:deep(.el-table .warning-row) {
    background-color: #004374bb;
}

//底部线
:deep(.el-table__inner-wrapper::before) {
    left: 0;
    bottom: 0;
    width: 100%;
    height: 0;
}

:deep(.el-descriptions__body ){
    background-color: #00447448;
    --el-descriptions-table-border: 1px solid #ffffff00;
    --el-descriptions-item-bordered-label-background: #004474;
}

:deep(.el-descriptions__content.el-descriptions__cell.is-bordered-content ){
    color: #ffffff;
}

:deep(.el-descriptions__label.el-descriptions__cell.is-bordered-label ){
    font-weight: 700;
    color: #ffffff;
    background: #004474;
}

:deep(.el-descriptions__body .el-descriptions__table.is-bordered .el-descriptions__cell ){
    padding: 5px 11px;
}

:deep(.el-descriptions__content.el-descriptions__cell.is-bordered-content ){
    color: #ffffff; //列表白色字
    font-family: 'albb';
    font-weight: 600;
}

:deep(.el-image-viewer__close ){
    top: 10%; //图片预览的关闭按钮
}
</style>
