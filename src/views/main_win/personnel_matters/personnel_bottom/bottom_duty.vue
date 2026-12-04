<template>
    <div class="bottom_duty">
        <el-table :data="tableData" style="width: 100%" height="100%" :header-cell-style="tableHeaderStyle"
            :cell-style="cellStyle">
            <el-table-column label="照片" width="85">
                <template #default="scope">
                    <el-image style="width: 50px; height: 60px" :src="scope.row.pic" alt=""></el-image>
                </template>
            </el-table-column>
            <el-table-column prop="name" label="姓名" width="85" />
            <el-table-column prop="phone" label="电话" width="120" />
            <el-table-column label="值班状态" width="100">
                <template v-slot="scope">
                    <input v-model="scope.row.state" :disabled="scope.row.input_disable" />
                </template>
            </el-table-column>
            <el-table-column prop="site" label="值班位置" width="85">
                <template v-slot="scope">
                    <input v-model="scope.row.site" :disabled="scope.row.input_disable" />
                </template>
            </el-table-column>
            <el-table-column prop="time" label="值班时间" width="100">
                <template v-slot="scope">
                    <input v-model="scope.row.time" :disabled="scope.row.input_disable" />
                </template>
            </el-table-column>
            <el-table-column prop="gps" label="修改" width="85">
                <template v-slot="scope">
                    <button class="button2" color="#3d62db" @click="modify(scope.row)">
                        {{ tableData[scope.$index].input_text }}
                    </button>
                </template>
            </el-table-column>
            <!-- <el-table-column prop="gps" label="定位" width="85">
                <template v-slot="scope">
                    <button class="button2" color="#3d62db" @click="fly_to(scope.row)">定位</button>
                </template>
            </el-table-column> -->
            <template v-slot:empty>
                <loading></loading>
            </template>
        </el-table>
    </div>
</template>

<script setup>
//保安值班表
import loading from '@/components/loading.vue'
import { ref, reactive } from 'vue'

const tableData = [
    {
        name: "郑东河",
        state: "值班中",
        site: "后山区域",
        time: "7:00-19:00",
        pic: require('../img/人员1.jpg'),
        phone: "16576983487",
        input_disable: true,
        input_text: "修改"
    },
    {
        name: "郑东河",
        state: "值班中2",
        site: "后山区域",
        time: "7:00-19:00",
        pic: require('../img/人员1.jpg'),
        phone: "14526354875",
        input_disable: true,
        input_text: "修改"
    },
    {
        name: "郑东河",
        state: "值班中3",
        site: "后山区域",
        time: "7:00-19:00",
        pic: require('../img/人员1.jpg'),
        phone: "14526354875",
        input_disable: true,
        input_text: "修改"
    },
];

//定位到保安的点坐标
function fly_to(this_row) {
    console.log(this_row.state);
}

//对选中行修改为可编辑
const button_text = ref("修改")
function modify(this_row) {
    if (this_row.input_text == "修改") {
        this_row.input_text = "保存"
    } else if (this_row.input_text == "保存") {
        this_row.input_text = "修改"
    }
    this_row.input_disable = !this_row.input_disable
}

const tableHeaderStyle = {
    background: "sky blue",
    "background-color": "transparent",
    color: "white"
};

const cellStyle = ({ row, columnIndex }) => {
    if (row.name != null && columnIndex === 1) {
        return { color: "black" };
    } else if (row.phone != null && columnIndex === 2) {
        return { color: "black" };
    }
};
</script>

<style scoped lang="less">
.bottom_duty {
    position: fixed;
    left: 32vw;
    top: 69vh;
    width: 36vw;
    height: 30vh;
    background-color: rgba(94, 112, 139, 0.205);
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


input {
    color: #000000;
    width: 4vw;
    height: 3vh;
    background-color: #20f1a1;

    &:disabled {
        background-color: antiquewhite;
    }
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