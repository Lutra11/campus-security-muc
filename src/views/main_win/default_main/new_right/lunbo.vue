<template>
  <div>
    <div id="consumeMessage">
      <vue-seamless-scroll
        :data="infos"
        class="seamless-warp"
        :class-option="defaultOption"
      >
        <div class="ul-scoll">
          <div v-for="(item, index) in infos" :key="index" class="list">
            <div class="user_list">
              <div class="list_text">
                <div class="location">&nbsp;&nbsp;位置:{{ item.location }}</div>
                <div class="class">&nbsp;&nbsp;类别:{{ item.class }}</div>
                <div class="facility">&nbsp;&nbsp;设备:{{ item.facility }}</div>
                <div class="name">&nbsp;&nbsp;负责人:{{ item.name }}</div>
                <div class="date">&nbsp;&nbsp;时间: {{ item.date }}</div>
              </div>
              <div class="situation">
                <div class="highlight_event_btn" ref="list_text_dom">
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
export default {
  data() {
    return {
      step: 1,
      infos: [
        {
          location: "逸夫三号楼",
          class: "公共报警",
          facility: "灭火器",
          name: "闫杰",
          date: "2023年8月18日",
          state: "已处理",
        },
        {
          location: "土木楼",
          class: "公共报警",
          facility: "烟雾报警器",
          name: "黄敏",
          date: "2023年8月23日",
          state: "已处理",
        },
        {
          location: "地信楼",
          class: "公共报警",
          facility: "充电桩",
          name: "赵杰",
          date: "2023年8月28日",
          state: "未处理",
        },
        {
          location: "男生公寓",
          class: "私人报警",
          facility: "寝室空调",
          name: "于磊",
          date: "2023年9月1日",
          state: "未处理",
        },
      ],
    };
  },
  methods: {
    is_state() {
      for (let i = 0; i < this.$refs.list_text_dom.length; i++) {
        if (this.$refs.list_text_dom[i].innerHTML == "未处理") {
          this.$refs.list_text_dom[i].style.color = "red";
        }
      }
    },
  },
  mounted() {
    this.is_state();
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
};
</script>

<style scoped lang="less">
#consumeMessage {
  position: absolute;
  width: 20vw;
  height: 24vh;
  bottom: 2.5vh;
  z-index: 18;
}

.seamless-warp {
  width: 20vw;
  height: 24vh;
  overflow: hidden;
}

.list_text {
  float: left;
  color: rgb(255, 255, 255);
  font-size: 1.2vh;
  font-family: "albb";
  font-weight: 500;
}

.location {
  margin-top: 1vh;
}

.location,
.class,
.facility,
.name,
.date {
  width: 11.5vw;
  margin-left: 0.5vw;
  height: 2.5vh;
  line-height: 2.5vh;
  background: rgb(6, 78, 134);
  opacity: 0.8;
}

.situation {
  width: 7.5vw;
  height: 12.5vh;
  margin-top: 1vh;
  margin-right: 0.5vw;
  float: left;

  font-family: "albb";
  font-weight: 600;
  font-size: 1.5vh;
  text-align: center;
  line-height: 12.5vh;
  background: rgb(6, 78, 134);
  opacity: 0.8;

  .highlight_event_btn {
    position: relative;
    left: 3vw;
    top: 4.6vh;
    width: 3vw;
    height: 3vh;
    background: rgba(23, 119, 197, 0.7);
    border-radius: 3px;
    cursor: pointer;
    z-index: 20;

    color: rgb(22, 209, 78);
    font-family: "ziku";
    font-size: 0.8em;
    letter-spacing: 1px;
    line-height: 3vh;
    text-align: center;

    &:hover {
      background: rgba(23, 119, 197, 0.9);
    }
  }
}
</style>