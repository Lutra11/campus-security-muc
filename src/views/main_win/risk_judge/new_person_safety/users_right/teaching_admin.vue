<script setup>
import { computed, ref } from 'vue'
import loading from '@/components/loading.vue'
const search = ref('')
const filterTableData = computed(() =>
    tableData.filter(
        (data) =>
            data.sex.toLowerCase().includes(search.value.toLowerCase()) ||
            data.date.toLowerCase().includes(search.value.toLowerCase()) ||
            data.college.toLowerCase().includes(search.value.toLowerCase()) ||
            data.post.toLowerCase().includes(search.value.toLowerCase()) ||
            data.name.toLowerCase().includes(search.value.toLowerCase()) ||
            data.professional.toLowerCase().includes(search.value.toLowerCase()) ||
            data.office.toLowerCase().includes(search.value.toLowerCase())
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
        date: '199116',
        name: "李国峰",
        sex: '男',
        college: '食品学院',
        post: '讲师',
        professional: '教授',
        office: '食品楼511',
        state: '在校',
        photo: require('@/assets/pic/teacher/4.jpg')
    },
    {
        date: '198156',
        name: "王阳",
        sex: '男',
        college: '土木工程',
        post: '讲师',
        professional: '副教授',
        office: '土木楼401',
        state: '在校',
        photo: require('@/assets/pic/teacher/5.jpg')
    },
    {
        date: '2021210775',
        name: "孙俊",
        sex: '男',
        college: '计算机院',
        post: '讲师',
        professional: '教授',
        office: '机电楼413',
        state: '在校',
        photo: require('@/assets/pic/teacher/6.jpg')
    },
    {
        date: '2021210778',
        name: "王蕾",
        sex: '女',
        college: '化工院',
        post: '讲师',
        professional: '副教授',
        office: '化工楼321',
        state: '在校',
        photo: require('@/assets/pic/teacher/OIP-C (16).jpg')
    },
    {
        date: '2021210752',
        name: "张凯",
        sex: '男',
        college: '美术学院',
        post: '讲师',
        professional: '教授',
        office: '美术楼401',
        state: '在校',
        photo: require('@/assets/pic/teacher/7.jpg')
    },
    {
        date: '2021210759',
        name: "汪明",
        sex: '男',
        college: '经管学院',
        post: '讲师',
        professional: '教授',
        office: '经管楼404',
        state: '在校',
        photo: require('@/assets/pic/teacher/11.jpg')
    },
    {
        date: '2021210760',
        name: "陆安",
        sex: '男',
        college: '土木工程',
        post: '讲师',
        professional: '副教授',
        office: '土木楼423',
        state: '在校',
        photo: require('@/assets/pic/teacher/12.jpg')
    },
    {
        date: '2021210749',
        name: "林宇",
        sex: '男',
        college: '食品学院',
        post: '讲师',
        professional: '教授',
        office: '生物楼306',
        state: '在校',
        photo: require('@/assets/pic/teacher/13.jpg')
    },
    {
        date: '2021210747',
        name: "胡娜",
        sex: '女',
        college: '美术学院',
        post: '辅导员',
        professional: '教授',
        office: '美术楼108',
        state: '在校',
        photo: require('@/assets/pic/teacher/14.jpg')
    },
    {
        date: '2021210751',
        name: "杭舟",
        sex: '男',
        college: '食品学院',
        post: '讲师',
        professional: '副教授',
        office: '生物楼307',
        state: '在校',
        photo: require('@/assets/pic/teacher/下载 (2).jpg')
    },
    {
        date: '2021210755',
        name: "许静安",
        sex: '男',
        college: '土木工程',
        post: '讲师',
        professional: '副教授',
        office: '土木楼406',
        state: '在校',
        photo: require('@/assets/pic/teacher/OIP-C (3).jpg')
    },
    {
        date: '2021210764',
        name: "袁学程",
        sex: '男',
        college: '地信',
        post: '讲师',
        professional: '副教授',
        office: '地信楼411',
        state: '在校',
        photo: require('@/assets/pic/teacher/OIP-C (15).jpg')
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
        :cell-style="cellStyle" :row-style="{ height: '7vh' }" :row-class-name="tableRowClassName">
        <el-table-column label="工号" prop="date" width="75" align="center" />
        <el-table-column label="姓名" prop="name" width="70" align="center" />
        <el-table-column label="性别" prop="sex" width="40" align="center" />
        <!-- <el-table-column label="职务" prop="post" width="67" align="center" /> -->
        <el-table-column label="职称" prop="professional" width="70" align="center" />
        <el-table-column label="办公室" prop="office" width="70" align="center" />
        <el-table-column label="院系" prop="college" width="85" align="center" />
        <el-table-column label="状态" prop="state" width="40 " align="center" />
        <el-table-column label="照片">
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