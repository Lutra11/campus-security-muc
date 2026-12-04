<script setup>
import { ref, onMounted, } from 'vue'
import axios from 'axios'
import { useStore } from 'vuex'
import loading from '@/components/loading.vue'

const store = useStore()
const tableData = ref([])

const time = ref('')
const unit = ref('')
const name = ref('')
const place = ref('')
const describe = ref('')

//备案表、宿舍晚打卡、
function getData() {
    axios({
        method: 'get',
        url: store.state.host + '/records_table',
    }).then(function (response) {
        tableData.value = response.data
    })
}

function AddItem() {
    axios({
        method: 'post',
        url: store.state.host + '/records_table/add',
        data: {
            "unit": unit.value,
            "time": time.value,
            "name": name.value,
            "place": place.value,
            "describe": describe.value,
            "id": "",
        }
    }).then(function (response) {
        console.log(response.data);
        getData()
        time.value = ""
        unit.value = ""
        name.value = ""
        place.value = ""
        describe.value = ""
    })
}

function deleteRow(index) {
    var id = tableData.value[index].id.toString()

    axios({
        method: 'get',
        url: store.state.host + '/records_table/del/' + id,
    }).then(function (response) {
        getData()
    })
}

onMounted(() => {
    getData()
})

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
</script>

<template>
    <div class="title">安全备案表</div>
    <div class="table">
        <el-table :data="tableData" height="750" :header-cell-style='tableHeaderStyle'
            :row-style="{ height: '6vh' }"  :row-class-name="tableRowClassName">
            <el-table-column prop="time" label="时间" width="80" align="center" />
            <el-table-column prop="unit" label="单位" width="70" align="center" />
            <el-table-column prop="name" label="申请人" width="80" align="center" />
            <el-table-column prop="place" label="地点" width="90" align="center" />
            <el-table-column prop="describe" label="简述" width="80" align="center" />
            <el-table-column >
                <template #default="scope">
                    <button class="button" link type="primary" size="small" @click.prevent="deleteRow(scope.$index)">
                        <div class="delete">
                            <DeleteFilled />
                        </div>删除
                    </button>
                </template>
            </el-table-column>
            <template v-slot:empty>
                    <loading></loading>
                </template>
        </el-table>
    </div>

    <div class="bottom">
        <button class="button_add" style="width: 3vw" @click="AddItem">增加</button>
        <input v-model="time" placeholder="时间">
        <input v-model="unit" placeholder="单位">
        <input v-model="name" placeholder="申请人">
        <input v-model="place" placeholder="地点">
        <input v-model="describe" placeholder="描述">
    </div>
</template>

<style scoped lang="less">
.bottom {
    position: absolute;
    width: 27vw;
    height: 5vh;
    top: 84vh;
}

input {
    width: 3.8vw;
    height: 1.3vw;
    margin-left: 0.5vw;
    background-color: #00000000;
    border: 0.2vh solid #5dd1e6;
    color: aliceblue;
}

input::placeholder {
    color: #afafaf;
}

.button_add {
    position: absolute;
    right: 0.2vw;
}

.button_add:hover {
    background-color: #64bfff;
    ;
}

.button {
    position: absolute;
    top: 1.5vh;
    right: 1vw;
    width: 3.5vw;
    height: 3.5vh;
    font-size: 1.1em;
    color: aliceblue;
    background-color: #005d9f;
    text-align: right;
    border-radius: 10%;
}

.button:hover {
    background-color: #64bfff;
}

.delete {
    position: absolute;
    top: 0.5vh;
    width: 1.2vw;
    height: 1.2vw;
    //   background-color: #005d9f;
}


button {
    background-color: #0583b44e;
    color: #ffffff;
    font-size: 1.5vh;
    cursor: pointer;
    border-radius: 3px;
    transition: all 0.3s;
}



.title {
    width: 26.6vw;
    height: 4.6vh;
    margin-left: 0.2vw;
    margin-top: 0.4vh;
    font-size: 2.3vh;
    text-align: center;
    color: aliceblue;
    line-height: 5vh;
    background-color: #102f68;

}

.table {
    width: 27vw;
    height: 82vh;
}

/*最外层透明*/
:deep(.el-table),
:deep(.el-table__expanded-cell) {
    background-color: transparent;
}

//行样式
:deep( .el-table th),
:deep( .el-table tr),
:deep(.el-table td) {
    background-color: transparent;
    border: none;
    height: 4vh;
    color: #ffffff;
    font-size: 1.5vh;
    font-weight: 800;
    font-family: Source Han Sans CN Normal, Source Han Sans CN Normal-Normal;
    font-weight: Normal;
}


//鼠标hover后行样式
.el-table {
    --el-table-row-hover-bg-color: rgb(87, 85, 85);
}

//修改表格头部高度
:deep(.el-table__header tr),
:deep(.el-table__header th) {
    padding: 0;
    height: 5vh;
    font-size: 2vh;
    background-color: #005d9f70;
}

//每行的底线
:deep(table td) {
    border-bottom: none !important;
}

//奇数行颜色
:deep(.el-table .warning-row) {
    background-color: #8787991a;
}

//底部线
:deep(.el-table__inner-wrapper::before) {
    left: 0;
    bottom: 0;
    width: 100%;
    height: 0;
}
</style>