const { defineConfig } = require('@vue/cli-service');
const path = require("path");
const resolve = (dir) => path.join(__dirname, ".", dir);
module.exports = defineConfig({
  transpileDependencies: true,
  // outputDir:"innovate-institute-frontend",
  // assetsDir: 'static',
  devServer: {
    
    port: 8146,
    client:{
      overlay: false,
    },
    https: false,
    open: true,
    proxy: {
      '/api':{
        // target:'http://10.1.19.246:32580/api',
        target:'http://10.1.19.246:32567/api',
        pathRewrite: {'^/api' : ''},
        ws:true,
        changeOrigin: true
      },
    },
    headers: {   ///子应用跨域
        'Access-Control-Allow-Origin': '*',
    }
  },
  chainWebpack: (config) => {
     
    config.resolve.alias
      .set("@", resolve("src"))
  }
})
