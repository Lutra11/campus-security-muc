<template>
    <div class="box">
      <div class="title">图例</div>
      <div style="position: absolute; left: 1.5vw">
        <div class="group_one">
          <span class="card"></span>
          <span class="card_text">电信管道</span>
        </div>
        <div class="group_two">
          <span class="card"></span>
          <span class="card_text">给水管道</span>
        </div>
        <div class="group_three">
          <span class="card"></span>
          <span class="card_text">排水管道</span>
        </div>
      </div>
    </div>
  </template>
  <script setup>
  </script>
  
  <style scoped lang="less">
  .box {
    position: absolute;
    bottom: 1vh;
    left: 89vw;
    width: 10vw;
    height: 20vh;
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
    .group_one {
      position: absolute;
      top: 5vh;
      width: 12vw;
      height: 4vh;
      background: rgba(245, 222, 179, 0);
      .card {
        position: absolute;
        left: 0.5vw;
        top: 1vh;
        width: 2vw;
        height: 1.5vh;
        background: #a2cf27;
        border-radius: 10px;
      }
      .card_text {
        position: absolute;
        left: 3vw;
        width: 4vw;
        font-family: "ziku";
        font-size: 1em;
        color: white;
        letter-spacing: 1px;
        text-align: center;
        line-height: 4vh;
      }
    }
    .group_two {
      position: absolute;
      top: 8.5vh;
      width: 12vw;
      height: 4vh;
      background: rgba(245, 222, 179, 0);
      .card {
        position: absolute;
        left: 0.5vw;
        top: 1vh;
        width: 2vw;
        height: 1.5vh;
        background: #4eb5c7;
        border-radius: 10px;
      }
      .card_text {
        position: absolute;
        left: 3vw;
        width: 4vw;
        font-family: "ziku";
        font-size: 1em;
        color: white;
        letter-spacing: 1px;
        text-align: center;
        line-height: 4vh;
      }
    }
    .group_three {
      position: absolute;
      top: 12vh;
      width: 12vw;
      height: 4vh;
      background: rgba(245, 222, 179, 0);
      .card {
        position: absolute;
        left: 0.5vw;
        top: 1vh;
        width: 2vw;
        height: 1.5vh;
        background: #d1d6e2;
        border-radius: 10px;
      }
      .card_text {
        position: absolute;
        left: 3vw;
        width: 4vw;
        font-family: "ziku";
        font-size: 1em;
        color: white;
        letter-spacing: 1px;
        text-align: center;
        line-height: 4vh;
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