<template>
    <div style="position: relative;">
        <div class="top_box">
            <span class="title_style">Top10 热度</span>
            <img src="./img/事件跟踪_标题分割线.png" style="position: absolute;left: 0;top: 1vh;width: 19vw;height: auto; ">
            <div class="bar_box">
                <div class="column one" @click="click_selected('新浪微博')" :class="{ selected: is_selecteds[0].value }">
                    新浪微博
                </div>
                <div class="column two" @click="click_selected('短视频')" :class="{ selected: is_selecteds[1].value }">
                    短视频
                </div>
                <div class="column three" @click="click_selected('bilibili')" :class="{ selected: is_selecteds[2].value }">
                    bilibili
                </div>
                <div class="column four" @click="click_selected('百度贴吧')" :class="{ selected: is_selecteds[3].value }">
                    百度贴吧
                </div>
                <div class="column five" @click="click_selected('今日校园')" :class="{ selected: is_selecteds[4].value }">
                    今日校园
                </div>
                <span class="car_top"></span>
            </div>
            <div class="care_box_bar">
                <div class="care_box_bar_column">用户</div>
                <div class="care_box_bar_column">内容</div>
                <div class="care_box_bar_column">热度</div>
                <div class="care_box_bar_column">类型</div>
            </div>
            <div class="care_box">
                <vue3-seamless-scroll :list="list" class="scroll" :hover="true" :step="0.2">
                    <div v-for="(item, index) in list" :key="index">
                        <span class="care">
                            <div class="care_column">{{ item.name }}</div>
                            <div class="care_column">{{ item.comments }}</div>
                            <div class="care_column">{{ item.hot }}</div>
                            <div class="care_column">{{ item.note }}</div>
                        </span>
                    </div>
                </vue3-seamless-scroll>
            </div>

        </div>
    </div>
</template>



<script>
import { onMounted, ref, reactive, defineComponent, toRefs } from 'vue'
import { Vue3SeamlessScroll } from "vue3-seamless-scroll";

export default defineComponent({
    name: "App",
    components: {
        Vue3SeamlessScroll
    },
    setup() {
        var shuzu = ['新浪微博', '短视频', 'bilibili', '百度贴吧', '今日校园']
        var is_selecteds = []

        const state = reactive({
            list: [
                {
                    name: "滁州学院",
                    comments: "关于临时开通校园直达车站公交专线的通知",
                    hot: '1501',
                    note: '推文',
                },
                {
                    name: "黑白幺幺",
                    comments: "请问校外学生可以进来吗，我亲妹妹下周想来我们学校看看，需要申请实名",
                    hot: '822',
                    note: '推文',
                },
                {
                    name: "JaseyChen",
                    comments: "寻人！！招人！！六号晚上发传单55一栋，男女都可以",
                    hot: '662',
                    note: '推文',
                },
                {
                    name: "玛咖699",
                    comments: "新生军训挥洒汗水，朝气蓬勃，身姿挺拔。军训时间虽然短暂，但其留下的精神财富是无限的，这将是青春画卷中最浓墨重彩的一笔",
                    hot: '562',
                    note: '推文',
                },
            ],
            list_weibo: [
                {
                    name: "不爱上早八",
                    comments: "他用实际行动诠释了“教书育人”的深刻内涵。他就是数学与金融学院的教师黄述亮",
                    hot: '530',
                    note: '推文',
                },
                {
                    name: "timi",
                    comments: "滁州市政府承办的第九届中国农民歌会在滁州市奥体中心唱响",
                    hot: '972',
                    note: '推文',
                },
                {
                    name: "每日更新",
                    comments: "1931年9月18日，九一八事变爆发。92年后的今天，警钟依然长鸣。今天发条微博，",
                    hot: '622',
                    note: '推文',
                },
                {
                    name: "爱心社",
                    comments: "女生想找个女生饭搭子，平时可以一起出去玩玩啥的，偶尔周末一起逛逛吃点好的海洋西湖帮忙拍照啥的",
                    hot: '562',
                    note: '推文',
                },
            ],
            list_bilibili: [
                {
                    name: "实践小分队",
                    comments: "滁州学院学子三下乡：深入基层宣传防诈知识，助推老人实现美好生活",
                    hot: '423',
                    note: '推文',
                },
                {
                    name: "星空",
                    comments: "滁州学院新生迎新晚会在会峰校区隆重举行,祝新生茁壮成长，青春无悔",
                    hot: '772',
                    note: '推文',
                },
                {
                    name: "滁州学院",
                    comments: "中秋，国庆将至，为方便大家出行，市公交公司开通校园直达车站公交专线",
                    hot: '872',
                    note: '推文',
                },
                {
                    name: "Sakura",
                    comments: "最受欢迎好老师黄述亮：粉笔无言写春秋",
                    hot: '662',
                    note: '推文',
                },
                {
                    name: "SU",
                    comments: "9月学生宿舍新增洗衣机及洗鞋机，节约了学生在课余时间换洗衣物耗费的时间",
                    hot: '712',
                    note: '推文',
                },
                {

                    name: "小然",
                    comments: "主题是“网络安全为人民，网络安全靠人民” 快来和小然一起学习网络安全知识吧",
                    hot: '562',
                    note: '推文',
                },
            ],
            list_douying: [
                {
                    name: "一只猫",
                    comments: "滁州学院超话#最受学生欢迎的好老师#【孙超：托举学生梦想的教师】",
                    hot: '820',
                    note: '推文',
                },
                {
                    name: "小李",
                    comments: "滁州学院喊你一起过中秋，学校为在校学生发放中秋月饼以及中秋节餐劵",
                    hot: '830',
                    note: '推文',
                },
                {
                    name: "金秋",
                    comments: "又是一年开学季，9月9日，我校2023级新同学，满怀着憧憬与向往，洋溢着灿烂的笑容，到校开启人生新征程。",
                    hot: '632',
                    note: '推文',
                },
                {
                    name: "小然",
                    comments: "中秋、国庆假期将至，小然提醒你注意新型诈骗，假期一票难求，收到航班取消信息时，注意核对个人及航班信息 ​​​",
                    hot: '817',
                    note: '推文',
                },
                {
                    name: "易班微社区",
                    comments: "欢迎大家来到蔚园这个大家庭，小毅希望大家能够在这里找到自己的人生目标，丰富视野。开学季也是招新季，让小易带大家了解一下易班工作站吧",
                    hot: '568',
                    note: '推文',
                },
            ],
            list_xiaoyuan: [
                {
                    name: "九月",
                    comments: "学校食堂新增了电梯，明天去尝试一下",
                    hot: '820',
                    note: '推文',
                },
                {
                    name: "三角龙",
                    comments: "宿舍走廊和厕所抽烟的人有点多，烟味不易散开",
                    hot: '722',
                    note: '推文',
                },
                {
                    name: "千叶",
                    comments: " 为促进学生锻炼身体，拥有健康的体魄，新学期滁州学院学生阳光长跑活动开始啦 ​​​",
                    hot: '925',
                    note: '推文',
                },
                {
                    name: "掌上蔚园",
                    comments: " 各位老师、同学们：为提升服务效能，更好回应师生诉求，及时发布师生关切问题， 学校暑期对“蔚园心声”平台进行了全新升级，具体使用方法如下：蔚园心声 升级啦！！！ ​​​",
                    hot: '672',
                    note: '推文',
                },
                {
                    name: "小莫",
                    comments: " 祝贺，杭州亚运会乒乓球男团决赛中中国队获胜，成功取得八连冠 ​​​",
                    hot: '691',
                    note: '推文',
                },
            ],
            list_tieba: [
                {
                    name: "某不知名同学",
                    comments: "学校个别寝室在午饭和晚上会不断发出噪音，已经干扰了其他学生的正常作息",
                    hot: '439',
                    note: '推文',
                },
                {
                    name: "扬帆起航",
                    comments: "近日交通事故频发，小然提醒你骑车时注意安全，校园内骑行速度不宜快，骑车也须专注，不要查看手机",
                    hot: '742',
                    note: '推文',
                },
                {
                    name: "天涯",
                    comments: " 近日滁州薛之谦演唱会即将开始，建议出行时避开体育场周围以避免车辆、行人拥堵 ​​​",
                    hot: '681',
                    note: '推文',
                },
                {
                    name: "野草",
                    comments: " 祝贺，杭州亚运会乒乓球项目首金，国乒夺得亚运会女团五连冠 ​​​",
                    hot: '566',
                    note: '推文',
                },
                {
                    name: "游人",
                    comments: "第三十九个教师节即将到来之际，教育部发布2023年全国教书育人楷模名单，12位老师入选。他们是楷模，也是我们身边可亲可敬的老师。和小然一起走近他们的故事—",
                    hot: '822',
                    note: '推文',
                },
            ]
        })

        for (let i = 0; i < shuzu.length; i++) {
            is_selecteds.push(ref(false))
        }

        is_selecteds[0].value = true

        function click_selected(e) {
            for (let i = 0; i < shuzu.length; i++) {
                if (shuzu[i] == e) {
                    is_selecteds[i].value = true
                } else {
                    is_selecteds[i].value = false
                }
            }

            if (e == '新浪微博') {
                state.list = state.list_weibo
            }
            else if (e == '短视频') {
                state.list = state.list_douying
            }
            else if (e == 'bilibili') {
                state.list = state.list_bilibili
            }
            else if (e == '百度贴吧') {
                state.list = state.list_tieba
            }
            else if (e == '今日校园') {
                state.list = state.list_xiaoyuan
            }
        }

        return {
            is_selecteds,
            click_selected,
            ...toRefs(state)

        }

    }

})



</script>

<style scoped lang="less">
.top_box {
    position: absolute;
    top: 28vh;
    left: 0.5vw;
    width: 19vw;
    height: 32vh;
    background: rgba(255, 255, 255, 0);
    z-index: 16;
}

.title_style {
    position: absolute;
    left: 1.8vw;
    top: 1.6vh;
    z-index: 18;
    font-family: 'albb';
    font-size: 1.1em;
    color: rgb(255, 255, 255);
    font-weight: 600;
    letter-spacing: 1px;
}

.bar_box {
    position: absolute;
    left: 0;
    top: 5.5vh;
    width: 19vw;
    height: 4vh;
    background: rgba(255, 192, 203, 0);
    display: flex;
    line-height: 4vh;
    text-align: center;
    color: white;
    font-size: 0.9em;
    // font-weight: 500;
    font-family: 'ziku';
    letter-spacing: 0.8px;
    cursor: pointer;

    .column {
        flex: 5;
        transition: 0.3s;

        &:hover {
            color: rgb(65, 233, 255);
            scale: 1.05;
        }

        &.selected {
            color: rgb(65, 233, 255);
            scale: 1.05;
        }
    }

}

.car_top {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 19vw;
    height: 0.3vh;
    background-color: rgb(17, 197, 243);
}


.care_box_bar {
    position: absolute;
    top: 9.6vh;
    left: 0;
    width: 19vw;
    height: 3vh;
    background: rgba(255, 255, 255, 0.144);
    z-index: 20;
    display: flex;
    line-height: 3vh;
    font-size: 0.8em;
    font-family: 'ziku';
    // font-weight: 700;
    color: white;

    .care_box_bar_column {
        flex: 4;

        &:nth-child(1) {
            flex: 2;
            margin: 0 3px 0 3px;

        }

        &:nth-child(2) {
            flex: 10;
            margin: 0 3px 0 3px;
        }

        &:nth-child(3) {
            flex: 2;
            text-align: center;
        }

        &:nth-child(4) {
            flex: 2;
            text-align: center;
        }
    }
}

.care_box {
    position: absolute;
    top: 12.5vh;
    left: 0;
    width: 19vw;
    height: 20vh;
    background: rgba(255, 255, 255, 0);

}

.scroll {
    width: 19vw;
    height: 20vh;
    overflow: hidden;
    overflow: auto;
    overflow-y: scroll;
}

.care {
    // position: absolute;
    width: 19vw;
    height: auto;
    background: rgba(245, 222, 179, 0);
    display: flex;
    color: white;
    font-size: 0.8em;
    font-family: 'albb';
    font-weight: 600;
    margin-bottom: 10px;

    .care_column {
        flex: 4;

        &:nth-child(1) {
            flex: 2;
        }

        &:nth-child(2) {
            flex: 10;
            margin: 0 3px 2px 3px;

        }

        &:nth-child(3) {
            flex: 2;
            text-align: center;
            font-family: 'ziku';
            font-size: 1.2em;
            color: rgb(255, 80, 80);
        }

        &:nth-child(4) {
            flex: 2;
            text-align: center;
        }
    }
}

/*定义滚动条的高宽*/
::-webkit-scrollbar {
    width: 6px;
    height: 1px;
}

/*CSS的坐标系，左上角为(0,0),往右往下为增加，往上往左为减少*/
/*显示滚动条上方的渐增按钮*/
::-webkit-scrollbar-button:start:decrement,
/*显示滚动条上方的渐减按钮*/
::-webkit-scrollbar-button:end:increment {
    display: none;
}

/*隐藏滚动条上方的渐增按钮*/
::-webkit-scrollbar-button:vertical:start:increment,
::-webkit-scrollbar-button:vertical:end:decrement {
    display: none;
}

/* 垂直滚动条的第三层轨道的上段 */
::-webkit-scrollbar-track-piece:vertical:start {
    background: rgba(145, 145, 145, 0.555);
    background-repeat: no-repeat, repeat-y;
}

/* 垂直滚动条的第三层轨道的下段 */
::-webkit-scrollbar-track-piece:vertical:end {
    background: rgba(145, 145, 145, 0.555);
    background-repeat: no-repeat, repeat-y;
    background-position: bottom left, 0 0;
}

/* 垂直滚动条的滑动块 */
::-webkit-scrollbar-thumb:vertical {
    min-height: 40px;
    height: auto;
    max-height: 60px;
    overflow: hidden;
    border-radius: 3px;
    background-size: top 100%;
    background-color: rgba(240, 248, 255, 0.76);
}
</style>