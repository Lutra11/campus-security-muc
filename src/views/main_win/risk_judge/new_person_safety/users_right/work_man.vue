<script setup>
import { computed, ref } from 'vue'
import loading from '@/components/loading.vue'
const search = ref('')
const filterTableData = computed(() =>
    tableData.filter(
        (data) =>
            data.sex.toLowerCase().includes(search.value.toLowerCase()) ||
            data.date.toLowerCase().includes(search.value.toLowerCase()) ||
            data.post.toLowerCase().includes(search.value.toLowerCase()) ||
            data.department.toLowerCase().includes(search.value.toLowerCase()) ||
            data.name.toLowerCase().includes(search.value.toLowerCase()) ||
            data.state.toLowerCase().includes(search.value.toLowerCase())
    )
)

const cellStyle = ({ row, columnIndex }) => {
    if (row.sex != null && columnIndex === 0) {
        return { color: "white" };
    } else if (row.sex != null && columnIndex === 1) {
        return { color: "white" };
    } else if (row.college != null && columnIndex === 2) {
        return { color: "white" };
    } else if (row.major != null && columnIndex === 3) {
        return { color: "white" };
    } else if (row.major != null && columnIndex === 4) {
        return { color: "white" };
    } else if (row.major != null && columnIndex === 5) {
        return { color: "white" };
    }
}

const tableData = [
    {
        date: '2021210601',
        sex: '男',
        post: '清洁工',
        department: '后勤部',
        photo: require('@/assets/pic/worker/OIP-C (5).jpg'),
        name: "李华军",
        state: "在校"
    },
    {
        date: '2021210602',
        sex: '男',
        post: '清洁工',
        department: '后勤部',
        photo: require('@/assets/pic/worker/OIP-C (6).jpg'),
        name: "王鑫",
        state: "在校"
    },
    {
        date: '2021210603',
        sex: '女',
        post: '门卫',
        department: '后勤部',
        photo: require('@/assets/pic/worker/OIP-C (7).jpg'),
        name: "张莉",
        state: "在校"
    },
    {
        date: '2021210604',
        sex: '男',
        post: '门卫',
        department: '后勤部',
        photo: require('@/assets/pic/worker/OIP-C (9).jpg'),
        name: "谢风",
        state: "在校"
    },
    {
        date: '2021210605',
        sex: '男',
        post: '会计',
        department: '后勤部',
        photo: require('@/assets/pic/worker/OIP-C (12).jpg'),
        name: "华强",
        state: "在校"
    },
    {
        date: '2021210606',
        sex: '男',
        post: '清洁工',
        department: '后勤部',
        photo: require('@/assets/pic/worker/OIP-C (13).jpg'),
        name: "朱程",
        state: "在校"
    },
    {
        date: '2021210607',
        sex: '男',
        post: '技工',
        department: '后勤部',
        photo: require('@/assets/pic/worker/OIP-C (22).jpg'),
        name: "赵明",
        state: "在校"
    },
    {
        date: '2021210608',
        sex: '男',
        post: '会计',
        department: '后勤部',
        photo: require('@/assets/pic/worker/人员6.jpg'),
        name: "林雨",
        state: "在校"
    },
    {
        date: '2021210609',
        sex: '男',
        post: '清洁工',
        department: '后勤部',
        photo: require('@/assets/pic/worker/OIP-C (17).jpg'),
        name: "闫伟",
        state: "在校"
    },
    {
        date: '20212106010',
        sex: '男',
        post: '清洁工',
        department: '后勤部',
        photo: require('@/assets/pic/worker/OIP-C (23).jpg'),
        name: "潘明华",
        state: "在校"
    },
    {
        date: '2021210611',
        sex: '女',
        post: '会计',
        department: '后勤部',
        photo: require('@/assets/pic/worker/OIP-C.jpg'),
        name: "管文",
        state: "在校"
    },
    {
        date: '2021210612',
        sex: '男',
        post: '技工',
        department: '后勤部',
        photo: require('../img/人员10.jpg'),
        name: "叶轩",
        state: "在校"
    },




]
const tableHeaderStyle = {
    'background': 'sky blue',
    'background-color': 'transparent',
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

};

</script>

<template>
    <el-input v-model="search" size="small" placeholder="搜索" />
    <el-table :data="filterTableData" style="width:89vh" height="82vh" :header-cell-style='tableHeaderStyle'
        :cell-style="cellStyle" :row-style="{ height: '6vh' }" :row-class-name="tableRowClassName">
        <el-table-column label="工号" prop="date" width="70" align="center" />
        <el-table-column label="姓名" prop="name" width="70" align="center" />
        <el-table-column label="性别" prop="sex" width="40" align="center" />
        <el-table-column label="职务" prop="post" width="70" align="center" />
        <el-table-column label="所属" prop="department" width="70" align="center" />
        <el-table-column label="状态" prop="state" width="70" align="center" />
        <el-table-column label="图片">
            <template #default="scope">
                <el-image style="width: 50px; height: 62px" :src="scope.row.photo" alt="" :fit="fill"></el-image>
            </template>
        </el-table-column>
        <template v-slot:empty>
            <loading></loading>
        </template>
    </el-table>
</template>


<style scoped lang="less">
.el-table {
    --el-table-row-hover-bg-color: rgb(87, 85, 85);
}
</style>