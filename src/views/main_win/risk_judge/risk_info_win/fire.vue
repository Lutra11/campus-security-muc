<script setup>
import { ref, reactive } from 'vue'
function switch_region(region) {
    if (region == "东区") {
        tableData.value = tableData_east
        console.log(tableData);
    } else if ("西区") {
        tableData.value = tableData_west
    }
}
//消防栓编号、位置、检修时间、损坏状态
const tableData_east = [
    {
        id: "X10245",
        site: "东门",
        time: "7月15日",
        state: "正常使用",
        data:[118.3114,32.2786]
    },
    {
        id: "X10246",
        site: "土木楼门前",
        time: "7月15日",
        state: "正常使用",
        data:[118.3104 ,32.2790]
    },
    {
        id: "X10247",
        site: "图书馆门前",
        time: "7月15日",
        state: "损坏",
        data:[118.3093 ,32.2782]
    },
    {
        id: "X10248",
        site: "电气楼拐角",
        time: "7月15日",
        state: "正常使用",
        data:[118.3102 ,32.2777]
    },
    {
        id: "X10249",
        site: "17—18号楼拐角",
        time: "7月15日",
        state: "损坏",
        data:[118.3102 ,32.2777]
    },
    {
        id: "X10250",
        site: "1-3号楼旁",
        time: "7月15日",
        state: "正常使用",
        data:[118.3076 ,32.2763]
    },
    {
        id: "X10251",
        site: "食堂旁",
        time: "7月15日",
        state: "正常使用",
        data:[118.3064 ,32.2770]
    },
    {
        id: "X10252",
        site: "1号楼后方",
        time: "7月15日",
        state: "正常使用",
        data:[118.3074 ,32.2767]
    },
    {
        id: "X10253",
        site: "6号楼旁",
        time: "7月15日",
        state: "正常使用",
        data:[118.3056 ,32.2757]
    }
];

const tableData_west = [{
    id: "Y10345",
    site: "山上食堂旁",
    time: "7月9日",
    state: "损坏",
    data:[118.3028907, 32.275341]
},
{
    id: "Y10346",
    site: "东南二门",
    time: "7月9日",
    state: "正常使用",
    data:[118.3025163, 32.2730856]
},
{
    id: "Y10347",
    site: "会峰湖",
    time: "7月9日",
    state: "损坏",
    data:[118.2995773, 32.2739878]
},
{
    id: "Y10348",
    site: "9-10号楼旁",
    time: "7月9日",
    state: "正常使用",
    data:[118.3036, 32.2769]
},
{
    id: "Y10349",
    site: "14号楼旁",
    time: "7月9日",
    state: "损坏",
    data:[118.3012, 32.2775]
},
{
    id: "Y10350",
    site: "11-12号楼旁",
    time: "7月9日",
    state: "正常使用",
    data:[118.3014 ,32.2761]
},
{
    id: "Y10351",
    site: "逸夫4号楼旁",
    time: "7月9日",
    state: "正常使用",
    data:[118.3012 ,32.2741]
},
{
    id: "Y10352",
    site: "行政楼旁",
    time: "7月9日",
    state: "正常使用",
    data:[118.3009, 32.2720]
},
{
    id: "Y10353",
    site: "工程学院旁",
    time: "7月9日",
    state: "正常使用",
    data:[118.3008 ,32.2708]
}]
const emit=defineEmits(["showPop_child"])
function showPop(data){
    emit("showPop_child",data)
}
var tableData = ref(tableData_east)

const tableHeaderStyle = {
    background: "sky blue",
    "background-color": "transparent",
    color: "white"
};

const cellStyle = ({ row, columnIndex }) => {
    if (row.id != null && columnIndex === 0) {
        return { color: "white" };
    } else if (row.site != null && columnIndex === 1) {
        return { color: "white" };
    } else if (row.time != null && columnIndex === 2) {
        return { color: "white" };
    } else if (row.state != null && columnIndex === 3) {
        return { color: "white" };
    }
};
</script>

<template>
    <div class="fire">
        <el-table :data="tableData" style="width: 100%" height="100%" :header-cell-style="tableHeaderStyle"
            :cell-style="cellStyle">
            <el-table-column prop="id" label="编号" width="85" align="center"/>
            <el-table-column prop="site" label="位置" width="150" align="center"/>
            <el-table-column prop="time" label="检修时间" width="120" align="center"/>
            <el-table-column prop="state" label="状态" width="120" align="center"/>
            <el-table-column label="查看" width="100" align="center">
                <template v-slot="scope">
                    <button class="button" color="#626aef" @click="showPop(scope.row.data)">
                        <div class="view">
                            <View />
                        </div>查看
                    </button>
                </template>
            </el-table-column>
        </el-table>
        <div class="buttons">
            <button @click="switch_region('东区')" class="btn1">东区</button>
            <button @click="switch_region('西区')" class="btn2">西区</button>
        </div>
    </div>
</template>

<style scoped lang="less">
.fire {
    position: fixed;
    width: 30vw;
    height: 20vh;
    background-color: rgba(0, 255, 255, 0.158);
    left: 35vw;
    top: 79vh;
    .button {
        position: absolute;
        top: 0.5vh;
        right: 1vw;
        width: 3vw;
        height: 3vh;
        background-color: #7cebff;
        text-align: right;
        border-radius: 10%;

        .view {
            position: absolute;
            width: 0.9vw;
            height: 0.9vw;
        }
    }
    .btn1{
        position:absolute;
        left: -2vw;
        top: 0vh;
        background-color: #7cebff;
        border-radius: 10%;
    }
    .btn2{
        position:absolute;
        left: -2vw;
        top: 2vh;
        background-color: #7cebff;
        border-radius: 10%;
    }
}


/*最外层透明*/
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

.el-table {
    --el-table-row-hover-bg-color: rgb(87, 85, 85);
}

:deep(.el-table__inner-wrapper::before) {
    left: 0;
    bottom: 0;
    width: 100%;
    height: 0;
    z-index: 3;
}
</style>