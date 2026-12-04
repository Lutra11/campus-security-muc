<template>
  <div class="box">
    <div class="title">图例
      <br>
      舆情热度
    </div>
    <div class="rows">
      <div v-for="(level, index) in opinionColors.levels" :key="index" class="group">
        <span class="card" :style="{ background: level.color }"></span>
        <span class="card_text">{{ level.label }}</span>
        <el-color-picker v-model="level.color" size="small" class="picker" />
      </div>
    </div>
    <div class="reset_box">
      <span class="reset_btn" @click="reset">恢复默认配色</span>
    </div>
  </div>
</template>

<script setup>
import { opinionColors, resetOpinionColors } from './opinion_colors.js'

function reset() {
  resetOpinionColors()
}
</script>

<style scoped lang="less">
.box {
  position: absolute;
  bottom: 1vh;
  right: 21vw;
  width: 10vw;
  height: 26vh;
  background: rgba(9, 28, 63, 0.616);
  animation: animateName 2s forwards;

  .title {
    position: absolute;
    top: 0.5vh;
    width: 10vw;
    height: 3vh;
    background: rgba(255, 255, 255, 0);

    font-family: "ziku";
    font-size: 1.2em;
    color: white;
    letter-spacing: 3px;
    text-align: center;
    line-height: 3vh;
  }
}

.rows {
  position: absolute;
  left: 1.5vw;
  top: 4.2vh;

  .group {
    position: relative;
    width: 12vw;
    height: 4vh;

    .card {
      position: absolute;
      left: -0.9vw;
      top: 1vh;
      width: 2vw;
      height: 2vh;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.4);
      transition: background 0.3s;
    }

    .card_text {
      position: absolute;
      left: 1.6vw;
      width: 4vw;
      font-family: "ziku";
      font-size: 1em;
      color: white;
      letter-spacing: 1px;
      text-align: center;
      line-height: 4vh;
    }

    .picker {
      position: absolute;
      left: 5.6vw;
      top: 1vh;
    }
  }
}

.reset_box {
  position: absolute;
  bottom: 0.6vh;
  left: 0.5vw;
  width: 9vw;

  .reset_btn {
    display: block;
    width: 9vw;
    height: 3vh;
    background: rgba(23, 119, 197, 0.6);
    border-radius: 3px;
    cursor: pointer;

    color: white;
    font-family: "ziku";
    font-size: 0.9em;
    letter-spacing: 2px;
    text-align: center;
    line-height: 3vh;

    &:hover {
      background: rgba(23, 119, 197, 0.9);
    }
  }
}

@keyframes animateName {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
</style>
