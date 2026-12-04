const { defineConfig } = require('@vue/cli-service')
const path = require('path')

module.exports = defineConfig({
  publicPath: './',
  productionSourceMap: false,
  transpileDependencies: true,
  lintOnSave: false,
  configureWebpack: {
    resolve: {
      alias: {
        // src下的文件夹
        assets: "@/assets",
        components: "@/components",
        views: "@/views",
        // mapbox-gl → 中央民族大学丰台校区 three.js 卫星场景兼容层
        'mapbox-gl$': path.resolve(__dirname, 'src/three-map/compat/mapbox-gl.js'),
        '@mapbox/mapbox-gl-language$': path.resolve(__dirname, 'src/three-map/compat/mapbox-gl-language.js'),
      },
    },
  },
  devServer: {
    host: '0.0.0.0',
    port: 8088,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },

  },
})
