<template>
    <div id="spatial_analysis">
        <div>
            <new_accident_handling></new_accident_handling>
        </div>
    </div>
</template>

<script setup>
import new_accident_handling from './new_accident_handling/new_accident_handling.vue'
import { ref } from 'vue'



</script>

<style scoped lang="less">
#spatial_analysis {
    position: relative;
    width: 100vw;
    height: 93vh;
    background-color: #3d444f;
}

.buttons {
    position: absolute;
    top: 3vh;
    left: 44vw;

    button {}
}
</style>