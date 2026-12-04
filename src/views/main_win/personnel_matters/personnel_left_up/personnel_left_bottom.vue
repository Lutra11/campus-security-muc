<template>
    <div class="left_bottom_box">
        <div class="title">保安巡逻地点</div>
        <div class="table">
            <el-table :data="tableData" height="100%" :header-cell-style='tableHeaderStyle' :cell-style="cellStyle"
                :row-style="{ height: '6vh' }" style="width: 25vw;">
                <el-table-column prop="site" label="类型" width="150" style="font-size: 15px" />
                <el-table-column prop="Number" label="名称" width="200" />
                <el-table-column label="定位" width="">
                    <template v-slot="scope">
                        <button class="button" color="#3d62db" @click="">
                            <div class="view">
                                <View />
                            </div>查看
                        </button>
                    </template>
                </el-table-column>
            </el-table>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
const cellStyle = ({ row, columnIndex }) => {

    if (row.Number != null && columnIndex === 1) {
        return {
            'color': "white", 'font-size': '17px'
        };
    } else if (row.site != null && columnIndex === 0) {
        return { 'color': "white", 'font-size': '18px' };
    }
}
const tableData = [
    {
        site: "区域",
        Number: '会峰湖区域',
    },
    {
        site: "地点",
        Number: '图书馆门前',
    },
    {
        site: "路线",
        Number: '规划最优路线',
    },
    {
        site: "区域",
        Number: '蔚然湖区域',
    },
    {
        site: "地点",
        Number: '男生宿舍四栋',
    },
    {
        site: "地点",
        Number: '逸夫三号楼',
    },
    {
        site: "区域",
        Number: '山下篮球场区域',
    },
    {
        site: "地点",
        Number: '体育馆一楼',
    },
]
const tableHeaderStyle = {
    'background': 'sky blue',
    'background-color': 'transparent',
    color: 'white',
    height: '4vh',
    fontSize: '1.8vh',
    fontweight: '800',
}
</script>


<style lang="less" scoped>
.left_bottom_box {
    position: relative;
    width: 24vw;
    height: 52vh;
    background-image: url(../img/表格长框.png);
    background-size: 24vw 52vh;
    background-repeat: no-repeat;
}

.title {
    position: absolute;
    width: 24vw;
    height: 5vh;
    font-size: 2vh;
    color: white;
    left: 8vw;
    top: 1vh;
}

.table {
    position: absolute;
    top: 5vh;
    width: 24vw;
    height: 47vh;

    .button {
        position: absolute;
        top: 1vh;
        right: 2vw;
        width: 3.2vw;
        height: 3.2vh;
        color: #fff;
        background-color: #194a8a;
        text-align: right;
        border-radius: 10%;
    }


    .button:hover {
        background-color: #00306e;
        cursor: pointer;
    }

    .view {
        position: absolute;
        width: 1vw;
        height: 1vw;
    }
}

:deep(.el-table),
:deep(.el-table__expanded-cell) {
    background-color: transparent;
}

/* 表格内背景颜色 */
:deep(.el-table th),
:deep(.el-table tr),
:deep(.el-table td) {
    background-color: transparent;
}

//修改表格头部高度
:deep(.el-table__header tr),
:deep(.el-table__header th) {
    padding: 0;
    height: 5vh;
    border-bottom: 0.1vh solid #fff;
}


// :deep(table th),
:deep(table td) {
    // border-bottom: 0.2vh solid #ffffff !important;
    border-bottom: none !important;
}

:deep(.el-table__inner-wrapper::before) {
    left: 0;
    bottom: 0;
    width: 100%;
}

.el-table {
    --el-table-row-hover-bg-color: rgb(87, 85, 85);
}
</style>