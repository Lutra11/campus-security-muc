<template>
    <div id="spatial_top" :class="{ open: isOpen }">
        <div class="title">巡逻地点保安人数</div>
        <div class="table">
            <el-table :data="tableData" height="100%" :header-cell-style='tableHeaderStyle' :cell-style="cellStyle"
                :row-style="{ height: '6vh' }" style="width: 25vw;">
                <el-table-column prop="site" label="各区域" width="180" style="font-size: 15px" />
                <el-table-column prop="Number" label="现有保安人数" width="170" />
                <el-table-column label="查看" width="">
                    <template v-slot="scope">
                        <button class="button" color="#3d62db" @click="">
                            <div class="view">
                                <View />
                            </div>查看
                        </button>
                    </template>
                </el-table-column>
                <template v-slot:empty>
                    <loading></loading>
                </template>
            </el-table>
        </div>
    </div>
    <div class="mode">
        <button @click="toggleDrawer">工具栏</button>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import loading from '@/components/loading.vue'
const isOpen = ref(false);

function toggleDrawer() {
    isOpen.value = !isOpen.value;
}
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
    color: 'white',
    fontSize:'1.8vh',
    fontweight:'800'
}
</script>

<style lang="less" scoped>
#spatial_top {
    position: fixed;
    width: 24vw;
    height: 34vh;
    top: 10vh;
    background-image: url(../img/表格框.png);
    background-size: 24vw 34vh;
    transition: all 0.5s ease-in-out;
}

.title {
    text-align: center;
    line-height: 250%;
    color: aliceblue;
    font-size: 1.3em;
}

.table {
    width: 24vw;
    height: 29vh;
}

#setting {
    position: absolute;
    bottom: 2vh;
    left: 1vw;
}

.open {
    transform: translateX(100%);
    opacity: 0.8;
}

.mode {
    position: relative;
    top: 10vh;
    left: -3vw;
}

.button {
    position: absolute;
    top: 1vh;
    right: 2vw;
    width: 3.2vw;
    height: 3.2vh;
    color: aliceblue;
    background-color: #194a8a;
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

//修改表格头部高度
:deep(.el-table__header tr),
  :deep(.el-table__header th) {
    padding: 0;
    height: 5vh;}


// :deep(table th),
:deep(table td) {
    border-bottom: none !important;
}
:deep(.el-table__inner-wrapper::before) {
    left: 0;
    bottom: 0;
    width: 100%;
    height: 0;
}
.el-table {
    --el-table-row-hover-bg-color: rgb(87, 85, 85);
}</style> 