<template>
    <div id="spatial_top">
        <el-table :data="tableData" height="40vh" :header-cell-style='tableHeaderStyle' :cell-style="cellStyle"
            :row-style="{ height: '5vh' }" style="width: 25vw;">
            <el-table-column prop="site" label="各区域" width="180" style="font-size: 15px" />
            <el-table-column prop="Number" label="现有保安人数" width="180" />
            <el-table-column label="查看" width="90">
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
</template>

<script setup>
import { ref } from 'vue'
const cellStyle = ({ row, columnIndex }) => {

    if (row.Number != null && columnIndex === 1) {
        return {
            'color': "white", 'font-size': '20px'
        };
    } else if (row.site != null && columnIndex === 0) {
        return { 'color': "white", 'font-size': '18px' };
    }
}
const tableData = [
    {
        site: "学校前大门",
        Number: 3,
    },
    {
        site: "学校后大门",
        Number: 2,
    },
    {
        site: "东区教学楼区域",
        Number: 2,
    },
    {
        site: "西区教学楼区域",
        Number: 2,
    },
    {
        site: "东区宿舍区域",
        Number: 1,
    },
    {
        site: "西区宿舍区域",
        Number: 2,
    },
    {
        site: "后山林区",
        Number: 1,
    },
    {
        site: "公共湖面",
        Number: 1,
    },
]
const tableHeaderStyle = {
    'background': 'sky blue',
    'background-color': 'transparent',
    color: "white"
}
</script>

<style lang="less" scoped>
#setting {
    position: absolute;
    bottom: 2vh;
    left: 1vw;
}

#spatial_top {
    position: absolute;
    top: 5vh
}

.button {
    position: absolute;
    top: 1vh;
    right: 1.5vw;
    width: 3.2vw;
    height: 3.2vh;
    color: aliceblue;
    background-color: #234acc;
    text-align: right;
    border-radius: 10%;
}

.view {
    position: absolute;
    width: 1vw;
    height: 1vw;
}

.button:hover {
    background-color: #002499;
    cursor: pointer;

}

input {
    width: 5vw;
    height: 2vh;
    background-color: transparent;
    border: 2PX solid;
    border-color: rgb(119, 145, 230);
}

// button {
//     background-color: transparent;
//     color: white;
//     font-size: 1.05em;
// }

// button:hover {
//     color: #5ee4ff;
// }

// h2 {
//     font-size: 1.5em;
// }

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
}</style> 