<template>
    <img src="./img/安保_标题分割线.png" style="position: absolute;left: 0.4vw;top: 23vh;z-index: 15;width: 19vw;height: auto;">
    <div class="mid_box">
        <span class="title_style">安保总览</span>
        <div
            style="position: absolute;z-index: 16;color: white;font-family: 'shuzi';text-shadow: 0 0 5px white,0 0 50px white;font-size: 1.8vw;">
            <img src="./img/保安_卡片.png" style="position: absolute;left: 0.4vw;top: -1vh;width: 19vw;height: auto;">
            <span style="position: absolute;left: 3.8vw;top: 1.2vh;">5</span>
            <span style="position: absolute;left: 13.5vw;top: 1.2vh;">1</span>
        </div>
        <div class="table">
            <el-table :data="tableData" style="width: 100%" height="100%" :header-cell-style='tableHeaderStyle'
                :row-style="{ height: '4vh' }" :row-class-name="tableRowClassName">
                <el-table-column prop="name" label="姓名" width="" />
                <el-table-column prop="duties" label="职务" width="" />
                <el-table-column prop="state" label="值班状态" />
                <el-table-column label="定位">
                    <template v-slot="scope">
                        <div class="highlight_event_btn" color="#3d62db" @click="positon(scope)">定位</div>
                    </template>
                </el-table-column>
            </el-table>
        </div>
    </div>
</template>
<script setup>
import { useRouter } from 'vue-router'
const router = useRouter() 
const tableData = [
    {
        name: '张国强',
        duties: '安保队长',
        state: '在线',
    },
    {
        name: '郑东河',
        duties: '安保人员',
        state: '在线',
    },
    {
        name: '王军',
        duties: '安保人员',
        state: '在线',
    },
    {
        name: '赵鑫',
        duties: '安保人员',
        state: '在线',
    },
    {
        name: '李中冰',
        duties: '安保人员',
        state: '离线',
    },
    {
        name: '王大海',
        duties: '安保人员',
        state: '在线',
    },
]

const tableHeaderStyle = {
    'background': 'sky blue',
    'background-color': '#00000000',
    color: 'white',
    fontSize: '1.6vh',
    fontWeight: '600',
}
const tableRowClassName = ({ row, rowIndex }) => {
    if (rowIndex % 2 == 0) {
        return "warn-row";
    } else {
        return "warning-row";
    }
}
function positon(scope){
    router.push({ path: '/home/personnel' })
}

</script>

<style scoped lang="less">
.mid_box {
    position: absolute;
    top: 29vh;
    width: 20vw;
    height: 29vh;
    background-color: rgba(250, 235, 215, 0);
    z-index: 16;
}

.people {
    height: 4vh;
}

.table {
    position: absolute;
    top: 5.5vh;
    left: 0.5vw;
    width: 19vw;
    height: 21vh;

    .highlight_event_btn {
        position: absolute;
        left: 0.2vw;
        top: 1vh;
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

.title_style {
    position: absolute;
    left: 2vw;
    top: -5.5vh;
    z-index: 16;
    font-family: 'albb';
    font-size: 1vw;
    color: white;
    font-weight: 600;
    letter-spacing: 1px;
    //text-shadow: 0 0 5px white,0 0 50px white;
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
    font-size: 1.5vh;
    font-weight: 800;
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
    height: 5vh;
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
</style>