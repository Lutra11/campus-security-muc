<template>
    <div class="box">
      <div class="title">图例</div>
      <div style="position: absolute; left: 0.5vw;top:-1vh">
        <div class="group_one">
          <img src="./img/监控.png" class="card">
          <span class="card_text">监控设施</span>
        </div>
        <div class="group_two">
          <img src="./img/消防栓.png" class="card">
          <span class="card_text">消防栓</span>
        </div>
        <div class="group_three">
          <img src="./img/配电房.png" class="card">
          <span class="card_text">配电房</span>
        </div>
        <div class="group_four">
          <img src="./img/电梯.png" class="card">
          <span class="card_text">电梯</span>
        </div>
      </div>
      <div style="position: absolute; left: 8vw;top:-1vh">
        <div class="group_one_second">
          <img src="./img/异常监控.png" class="card">
          <span class="card_text">异常监控</span>
        </div>
        <div class="group_two_second">
          <img src="./img/异常消防栓.png" class="card">
          <span class="card_text">异常消防栓</span>
        </div>
        <div class="group_three_second">
          <img src="./img/异常配电房.png" class="card">
          <span class="card_text">异常配电房</span>
        </div>
        <div class="group_four_second">
          <img src="./img/异常电梯.png" class="card">
          <span class="card_text">异常电梯</span>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  </script>
  
  <style scoped lang="less">
  .box {
    position: absolute;
    bottom: 1.5vh;
    left: 63vw;
    width: 16vw;
    height: 22vh;
    background: rgba(9, 28, 63, 0.616);
    animation: animateName 2s forwards;
    .title {
      position: absolute;
      top: 0.5vh;
      width: 16vw;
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
        top:0.5vh;
        width: 2vw;
        height: auto;

        border-radius: 10px;
      }
      .card_text {
        position: absolute;
        left: 2.5vw;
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
      top: 9vh;
      width: 12vw;
      height: 4vh;
      background: rgba(245, 222, 179, 0);
      .card {
        position: absolute;
        left: 0.9vw;
        top:0.5vh;
        width: 1.2vw;
        height: auto;

        border-radius: 10px;
      }
      .card_text {
        position: absolute;
        left: 2.5vw;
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
      top: 13.5vh;
      width: 12vw;
      height: 4vh;
      background: rgba(245, 222, 179, 0);
      .card {
        position: absolute;
        left: 0.9vw;
        top:0.5vh;
        width: 1.2vw;
        height: auto;

        border-radius: 10px;
      }
      .card_text {
        position: absolute;
        left: 2.5vw;
        width: 4vw;
        font-family: "ziku";
        font-size: 1em;
        color: white;
        letter-spacing: 1px;
        text-align: center;
        line-height: 4vh;
      }
    }
    .group_four {
      position: absolute;
      top: 17.5vh;
      width: 12vw;
      height: 4vh;
      background: rgba(245, 222, 179, 0);
      .card {
        position: absolute;
        left: 0.9vw;
        top:0.5vh;
        width: 1.2vw;
        height: auto;

        border-radius: 10px;
      }
      .card_text {
        position: absolute;
        left: 2.5vw;
        width: 4vw;
        font-family: "ziku";
        font-size: 1em;
        color: white;
        letter-spacing: 1px;
        text-align: center;
        line-height: 4vh;
      }
    }
    .group_one_second {
      position: absolute;
      top: 5vh;
      width: 12vw;
      height: 4vh;
      background: rgba(245, 222, 179, 0);
      .card {
        position: absolute;
        left: 0.95vw;
        top:0.5vh;
        width: 1.1vw;
        height: auto;

        border-radius: 10px;
      }
      .card_text {
        position: absolute;
        left: 2.5vw;
        width: 5vw;
        font-family: "ziku";
        font-size: 1em;
        color: white;
        letter-spacing: 1px;
        text-align: center;
        line-height: 4vh;
      }
    }
    .group_two_second {
      position: absolute;
      top: 9vh;
      width: 12vw;
      height: 4vh;
      background: rgba(245, 222, 179, 0);
      .card {
        position: absolute;
        left: 0.9vw;
        top:0.5vh;
        width: 1.2vw;
        height: auto;

        border-radius: 10px;
      }
      .card_text {
        position: absolute;
        left: 2.5vw;
        width: 5vw;
        font-family: "ziku";
        font-size: 1em;
        color: white;
        letter-spacing: 1px;
        text-align: center;
        line-height: 4vh;
      }
    }
    .group_three_second {
      position: absolute;
      top: 13.5vh;
      width: 12vw;
      height: 4vh;
      background: rgba(245, 222, 179, 0);
      .card {
        position: absolute;
        left: 0.9vw;
        top:0.5vh;
        width: 1.2vw;
        height: auto;

        border-radius: 10px;
      }
      .card_text {
        position: absolute;
        left: 2.5vw;
        width: 5vw;
        font-family: "ziku";
        font-size: 1em;
        color: white;
        letter-spacing: 1px;
        text-align: center;
        line-height: 4vh;
      }
    }
    .group_four_second {
      position: absolute;
      top: 17.5vh;
      width: 12vw;
      height: 4vh;
      background: rgba(245, 222, 179, 0);
      .card {
        position: absolute;
        left: 0.9vw;
        top:0.5vh;
        width: 1.2vw;
        height: auto;

        border-radius: 10px;
      }
      .card_text {
        position: absolute;
        left: 2.5vw;
        width: 5vw;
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