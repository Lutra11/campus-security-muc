<template>
  <div>
    <div id="consumeMessage">
      <vue-seamless-scroll :data="infos" class="seamless-warp" :class-option="defaultOption">
        <div class="ul-scoll">
          <div v-for="(item, index) in infos" :key="index" class="list">
            <div class="user_list">
              <div class="list_text">
                <div class="location">&nbsp;&nbsp;位置:{{ item.location }}</div>
                <div class="class">&nbsp;&nbsp;类别:{{ item.class }}</div>
                <div class="facility">&nbsp;&nbsp;损坏原因:{{ item.facility }}</div>
                <div class="name">&nbsp;&nbsp;负责人:{{ item.name }}</div>
                <div class="date">&nbsp;&nbsp;时间: {{ item.date }}</div>
              </div>
              <div class="situation">
                <div class="highlight_event_btn">
                  {{ item.state }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </vue-seamless-scroll>
    </div>

  </div>
</template>
    
<script>
// import axios from 'axios'
export default {
  data() {
    return {
      step: 0.3,
      infos: [
        {
          "location": "逸夫三号楼",
          "class": "电网管道",
          "facility": "管道堵塞",
          "name": "于杰",
          "date": "2023年10月8日",
          "state": "已处理"
        },
        {
          "location": "土木楼",
          "class": "给水管道",
          "facility": "管道爆管",
          "name": "黄鹤",
          "date": "2023年9月23日",
          "state": "已处理"
        },
        {
          "location": "地信楼",
          "class": "电网管道",
          "facility": "管道破损",
          "name": "王大海",
          "date": "2023年9月28日",
          "state": "已处理"
        },
        {
          "location": "男生公寓",
          "class": "排水管道",
          "facility": "管道堵塞",
          "name": "赵鑫",
          "date": "2023年10月2日",
          "state": "未处理"
        },
        {
          "location": "9#学生宿舍",
          "class": "给水管道",
          "facility": "管道爆管",
          "name": "李中冰",
          "date": "2023年9月21日",
          "state": "已处理"
        },
      ],
    }
  },
  mounted() {
    // var that = this
    // axios({
    //     method: 'get',
    //     url: 'http://127.0.0.1:3000/json/ceshi.json',
    // }).then(function (response) {
    //     that.infos = response.data
    //     console.log(that.infos)

    // })

  },
  computed: {
    defaultOption() {
      return {
        step: this.step, // 数值越大速度滚动越快
        limitMoveNum: 2, // 开始无缝滚动的数据量 this.dataList.length
        hoverStop: true, // 是否开启鼠标悬停stop
        direction: 1, // 0向下 1向上 2向左 3向右
        openWatch: true, // 开启数据实时监控刷新dom
        singleHeight: 0, // 单步运动停止的高度(默认值0是无缝不停止的滚动) direction => 0/1
        singleWidth: 0, // 单步运动停止的宽度(默认值0是无缝不停止的滚动) direction => 2/3
        waitTime: 1000, // 单步运动停止的时间(默认值1000ms)
      };
    },
  },

}
</script>
  
<style scoped lang="less">
#consumeMessage {
  position: absolute;
  width: 19vw;
  height: 23.5vh;
}

.seamless-warp {
  width: 19vw;
  height: 23.5vh;
  overflow: hidden;
}

.list_text {
  float: left;
  color: rgb(255, 255, 255);
  font-size: 1.2vh;
  font-family: 'albb';
  font-weight: 500;
  margin-left: 0.5vw;
  margin-top: 1vh;
  background: rgb(6, 78, 134);
}

.location,
.class,
.facility,
.name,
.date {
  width: 11vw;
  height: 2.5vh;
  line-height: 2.5vh;
  opacity: 0.8;
}

.situation {
  width: 7vw;
  height: 12.5vh;
  margin-top: 1vh;
  margin-right: 0.5vw;
  float: left;
  color: rgb(22, 209, 78);
  font-family: 'albb';
  font-weight: 600;
  font-size: 1.5vh;
  text-align: center;
  line-height: 12.5vh;
  background: rgb(6, 78, 134);
  opacity: 0.8;

}

.highlight_event_btn {
  position: relative;
  left: 2vw;
  top: 4.6vh;
  width: 3vw;
  height: 3vh;
  background: rgba(23, 119, 197, 0.7);
  border-radius: 3px;
  cursor: pointer;
  z-index: 20;

  color: rgb(22, 209, 78);
  font-family: 'ziku';
  font-size: 0.8em;
  letter-spacing: 1px;
  line-height: 3vh;
  text-align: center;

  &:hover {
    background: rgba(23, 119, 197, 0.9);
  }
    
  }
</style>