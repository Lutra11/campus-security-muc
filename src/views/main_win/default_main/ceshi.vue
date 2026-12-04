<template>
  <div class="box">
    <div class="title">图例</div>
    <div style="position: absolute; left: 0.5vw; top: -1vh">
      <div class="group_one">
        <img src="./img/监控.png" class="card" />
        <span class="card_text">监控设施</span>
      </div>
      <div class="group_two">
        <img src="./img/传感器.png" class="card" />
        <span class="card_text">传感器</span>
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
  left: 65vw;
  width: 8vw;
  height: 15vh;
  background: rgba(9, 28, 63, 0.616);
  animation: animateName 2s forwards;
  .title {
    position: absolute;
    top: 0.5vh;
    width: 8vw;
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
      top: 0.5vh;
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
    top: 10vh;
    width: 12vw;
    height: 4vh;
    background: rgba(245, 222, 179, 0);
    .card {
      position: absolute;
      left: 0.9vw;
      top: 0.5vh;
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