<template>
    <span class="times1">{{ time }}</span>
</template>

<script>

export default {
    data() {
        return {
            time: "",
            timer: null
        };
    },
    mounted() {
        this.currentTime();
    },
    beforeUnmount() {
        clearInterval(this.timer);
    },
    methods: {
        //   时间
        currentTime() {
            this.getTime();
            this.timer = setInterval(this.getTime, 1000);
        },
        getTime() {
            let yy = new Date().getFullYear();
            let mm = new Date().getMonth() + 1;
            let dd = new Date().getDate();
            this.time =
                yy + "年 " + mm + "月" + dd + "日 ";
        }
    }
};

</script>

<style lang="less" scoped>
.times1{
    font-size: 1.2em;
    color: rgb(255, 255, 255);
}
</style>
