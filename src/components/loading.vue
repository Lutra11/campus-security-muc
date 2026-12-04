<template>
    <div class="loading"></div>
</template>

<style scoped>
.loading {
    display: block;
    position: relative;
    left: 50%;
    top: 50%;
    width: 6px;
    height: 10px;

    animation: rectangle infinite 1s ease-in-out -0.2s;

    background-color: #4152eb;
}

.loading:before,
.loading:after {
    position: absolute;
    width: 6px;
    height: 10px;
    content: "";
    background-color: #4152eb;
}

.loading:before {
    left: -14px;

    animation: rectangle infinite 1s ease-in-out -0.4s;
}

.loading:after {
    right: -14px;

    animation: rectangle infinite 1s ease-in-out;
}

@keyframes rectangle {

    0%,
    80%,
    100% {
        height: 20px;
        box-shadow: 0 0 #4152eb;
    }

    40% {
        height: 30px;
        box-shadow: 0 -20px #4152eb;
    }
}
</style>