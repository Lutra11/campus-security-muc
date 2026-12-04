<template>
  <RouterView></RouterView>
</template>

<script setup>

</script>

<style>
* {
  margin: 0px;
  border: 0px;
  /* 取消双击选中文字 */
  -moz-user-select: none;
  /*火狐*/
  -webkit-user-select: none;
  /*webkit浏览器*/
  -ms-user-select: none;
  /*IE10*/
  -khtml-user-select: none;
  /*早期浏览器*/
  user-select: none;
}
</style>
