<template>
    <div id="box">
        <index></index>
        <router-view v-slot="{ Component }">
            <component :is="Component" />
        </router-view>

        <!-- <router-view v-slot="{ Component }">
            <keep-alive>
                <component :is="Component" />
            </keep-alive>
        </router-view> -->
    </div>
</template>

<script setup >
import index from '@/views/index_bar/index_bar.vue'

</script>

<style scoped lang="less">
#box {
    background-color: #3d444f;
}
</style> 