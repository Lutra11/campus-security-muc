<script>
export default {
	name: 'test',
	data() {
		return {
			video_arr: [
				//上半监控
				{
					//上半第一页
					"page1": {
						//第一页上半第一个视频
						"box1": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text1",
							"title": "监控名称：逸夫楼"
						},
						//第一页上半第二个视频
						"box2": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "2检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text2",
							"title": "监控名称：逸夫楼"
						},

						"box3": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "3检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text3",
							"title": "监控名称：逸夫楼"
						}
					},
					//上半第二页
					"page2": {
						"box1": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text1",
							"title": "监控名称：逸夫楼"
						},
						"box2": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text2",
							"title": "监控名称：逸夫楼"
						},

						"box3": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text3",
							"title": "监控名称：逸夫楼"
						}
					},
					"page3": {
						"box1": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text1",
							"title": "监控名称：逸夫楼"
						},
						"box2": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text2",
							"title": "监控名称：逸夫楼"
						},

						"box3": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text3",
							"title": "监控名称：逸夫楼"
						}
					},
				},
				//下半监控
				{
					"page1": {
						"box1": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无  监控IP:196.128.12.4",
							"test_class": "text1",
							"title": "监控名称：逸夫楼"
						},
						"box2": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无  监控IP:196.128.12.4",
							"test_class": "text2",
							"title": "监控名称：逸夫楼"
						},

						"box3": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text3",
							"title": "监控名称：逸夫楼"
						}
					},
					"page2": {
						"box1": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text1",
							"title": "监控名称：逸夫楼"
						},
						"box2": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text2",
							"title": "监控名称：逸夫楼"
						},

						"box3": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text3",
							"title": "监控名称：逸夫楼"
						}
					},
					"page3": {
						"box1": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text1",
							"title": "监控名称：逸夫楼"
						},
						"box2": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text2",
							"title": "监控名称：逸夫楼"
						},

						"box3": {
							"src": require('./img/山上食堂前.mp4'),
							"text": "检测到危险:无 监控IP:196.128.12.4",
							"test_class": "text3",
							"title": "监控名称：逸夫楼"
						}
					},
				},
			]
		};
	}
}

</script>

<template>
	<div class="east_room">
		<div class="top">
			<!--整个滚动栏，三页-->
			<el-carousel indicator-position="none" style="height:16vw;" interval="100000">
				<!--一页滚动栏-->
				<el-carousel-item v-for="(page, page_key) in video_arr[0]">
					<!--page遍历page1 2 3对象，page_key是page1 2 3 字符串-->
					<div v-for="(box, box_key) in page" :class="box_key">
						<!--box遍历box1 2 3 对象，box_key是box1 2 3 的字符串-->
						<video class="vedio" :src="box.src" muted controls preload="none"></video>
						<!--监控状态-->
						<div :class="box.test_class">{{ box.text }}</div>
						<!--监控名称-->
						<div class="title">{{ box.title }}</div>
					</div>
				</el-carousel-item>
			</el-carousel>
		</div>

		<div class="bottom">
			<el-carousel indicator-position="none" style="height:16vw;" interval="100000">
				<el-carousel-item v-for="(page, key) in video_arr[1]">
					<div v-for="(box, key) in page" :class="key">
						<video class="vedio" :src="box.src" muted controls preload="none"></video>
						<div :class="box.test_class">{{ box.text }}</div>
						<div class="title">{{ box.title }}</div>
					</div>
				</el-carousel-item>
			</el-carousel>
		</div>
	</div>
</template>


<style scoped lang="less">
.east_room {
	position: absolute;
	top: 6vh;
	width: 70vw;
	height: 33vw;
	background-image: url(../img/监控框.png);
	background-size: 70vw 33vw;
}

.top {
	position: relative;
	height: 16vw;
	width: 70vw;
	border-bottom: 0.4vh solid #325f99;
}

.bottom {
	position: relative;
	height: 16vw;
	width: 70vw;
}

.title {
	position: absolute;
	width: 22vw;
	height: 2vw;
	top: 0.5vw;
	color: #ffffff;
	text-align: center;
	font-size: 1.1em;
}

.box1,
.box2,
.box3 {
	position: absolute;
	width: 22vw;
	height: 16vw;

}

.box1 {
	left: 1vw;

	.text1 {
		position: absolute;
		width: 22vw;
		height: 3vw;
		top: 14vw;
		font-size: 1.9vh;
		color: #ffffff;
	}
}

.box2 {
	left: 24vw;

	.text2 {
		position: absolute;
		width: 22vw;
		height: 3vw;
		top: 14vw;
		font-size: 1.9vh;
		color: #ffffff;
	}
}

.box3 {
	right: 1vw;

	.text3 {
		position: absolute;
		width: 22vw;
		height: 3vw;
		top: 14vw;
		font-size: 1.9vh;
		color: #ffffff;
	}
}

video {
	position: absolute;
	top: 2vw;
	width: 22vw;
	height: 12vw;
}
</style>