<script setup>
import { computed, ref } from 'vue'
import loading from '@/components/loading.vue'
import Student_details_pop from './student_details_pop.vue'

//设置显示学生详情
const is_show_pop = ref(false)
//弹窗的索引
var pop_value = ref({})
function show_details(row) {
    is_show_pop.value = !is_show_pop.value
    pop_value.value = filterTableData.value[row.$index]
}

const search = ref('')
const filterTableData = computed(() =>
    tableData.filter(
        (data) =>
            data.sex.toLowerCase().includes(search.value.toLowerCase()) ||
            data.date.toLowerCase().includes(search.value.toLowerCase()) ||
            data.college.toLowerCase().includes(search.value.toLowerCase()) ||
            data.major.toLowerCase().includes(search.value.toLowerCase()) ||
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
        date: '2021210783',
        sex: '男',
        college: '食品学院',
        major: '食品安全',
        photo: require('../img/人员1.jpg'),
        name: "李国",
        state: "在校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅"
    },
    {
        date: '2020203212',
        sex: '男',
        college: '地信学院',
        major: '地信',
        photo: require('../img/人员10.jpg'),
        name: "张伟",
        state: "在校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅"
    },
    {
        date: '2023230076',
        sex: '男',
        college: '化工院',
        major: '生物制药',
        photo: require('../img/人员2.jpg'),
        name: "王佳",
        state: "在校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅"
    },
    {
        date: '2019190076',
        sex: '男',
        college: '金融学院',
        major: '金融管理',
        photo: require('../img/人员11.jpg'),
        name: "赵乐",
        state: "在校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅"
    },
    {
        date: '2021215436',
        sex: '男',
        college: '美术学院',
        major: '工业设计',
        photo: require('../img/人员3.jpg'),
        name: "黄一鸣",
        state: "在校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅"
    },
    {
        date: '2023230098',
        sex: '男',
        college: '地信学院',
        major: '地理科学',
        photo: require('../img/人员4.jpg'),
        name: "闫狄",
        state: "在校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅"
    },
    {
        date: '2022228721',
        sex: '男',
        college: '经管学院',
        major: '经济管理',
        photo: require('../img/人员5.jpg'),
        name: "赵毅",
        state: "在校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅"
    },
    {
        date: '2021219834',
        sex: '女',
        college: '土木学院',
        major: '土木工程',
        photo: require('../img/人员6.jpg'),
        name: "王宪",
        state: "在校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅"
    },
    {
        date: '2021215432',
        sex: '男',
        college: '土木学院',
        major: '土木工程',
        photo: require('../img/人员7.jpg'),
        name: "方元",
        state: "在校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅"
    },
    {
        date: '2018189832',
        sex: '男',
        college: '美术学院',
        major: '环境设计',
        photo: require('../img/人员8.jpg'),
        name: "孙畅",
        state: "在校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅"
    },
    {
        date: '2021214512',
        sex: '女',
        college: '机电学院',
        major: '机械工程',
        photo: require('../img/人员9.jpg'),
        name: "莫友",
        state: "在校",
        phone: "14523658595",
        Parent_phone: "14523658547",
        hometown: "安徽芜湖",
        address: "芜湖市镜湖区方村街道",
        teacher: "黄浅"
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
        <el-table-column label="学号" prop="date" width="110" align="center" />
        <el-table-column label="姓名" prop="name" width="90" align="center" />
        <el-table-column label="性别" prop="sex" width="60" align="center" />
        <el-table-column label="院系" prop="college" width="95" align="center" />
        <el-table-column label="专业" prop="major" width="100" align="center" />
        <el-table-column label="状态" prop="state" width="60" align="center" />
        <el-table-column label="图片" width="80">
            <template #default="scope">
                <el-image style="width: 50px; height: 62px" :src="scope.row.photo" alt="" :fit="fill"></el-image>
            </template>
        </el-table-column>
        <el-table-column label="学生详情">
            <template v-slot="scope">
                <button class="button" @click="show_details(scope)">
                    <div class="tickets">
                        <Tickets />
                    </div>详情
                </button>
            </template>
        </el-table-column>
        <template v-slot:empty>
            <loading></loading>
        </template>
    </el-table>
    <div class="Student_details">
        <Transition name="pop_trans">
            <Student_details_pop v-show="is_show_pop">
                <template v-slot:name>
                    {{ pop_value.name }}
                </template>
                <template v-slot:phone>
                    {{ pop_value.phone }}
                </template>
                <template v-slot:hometown>
                    {{ pop_value.hometown }}
                </template>
                <template v-slot:address>
                    {{ pop_value.address }}
                </template>
                <template v-slot:Parent_phone>
                    {{ pop_value.Parent_phone }}
                </template>
                <template v-slot:teacher>
                    {{ pop_value.teacher }}
                </template>
            </Student_details_pop>
        </Transition>
    </div>
</template>


<style scoped lang="less">
.el-table {
    --el-table-row-hover-bg-color: rgb(87, 85, 85);
}

.pop_trans {
    &-enter-active {
        transition: all 0.5s;
        transform: translateX(10%);
        opacity: 0.5;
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
        opacity: 0.5;
    }
}

.button {
    position: absolute;
    left: 0vw;
    top: 2vh;
    width: 3.5vw;
    height: 4vh;
    background-color: #0058aa81;
    color: aliceblue;
    text-align: right;
    font-size: 1em;
    cursor: pointer;
}
.button:hover{background-color: #00cee991;}
.tickets {
    position: absolute;
    top:0.7vh;
    width: 1.3vw;
}</style>