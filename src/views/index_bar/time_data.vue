<template>
    <span class="times">{{ time }}</span>
</template>

<script>

export default {
    data() {
        return {
            time: "2023年01月31日12:00",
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
            let hh = new Date().getHours();
            let mf =
                new Date().getMinutes() < 10
                    ? "0" + new Date().getMinutes()
                    : new Date().getMinutes();
            let ss =
                new Date().getSeconds() < 10
                    ? "0" + new Date().getSeconds()
                    : new Date().getSeconds();
            this.time =
                yy + "年 " + mm + "月" + dd + "日 " + hh + ":" + mf + ":" + ss;
        }
    }
};

</script>

<style lang="less" scoped>
.times {
    font-size: 0.8em;
    color: rgb(56, 26, 26);
}
</style>
