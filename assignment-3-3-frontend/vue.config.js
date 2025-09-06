const { defineConfig } = require('@vue/cli-service')
const fs = require('fs')
const path = require('path')

module.exports = defineConfig({
  transpileDependencies: [],
  css: {
    loaderOptions: {
      sass: {
        implementation: require('sass')
      }
    }
  },
  devServer: {
    port: 8080,
    host: '0.0.0.0',
    allowedHosts: 'all',
    https: fs.existsSync(path.join(__dirname, 'privkey.pem')) && fs.existsSync(path.join(__dirname, 'fullchain.pem'))
      ? {
          key: fs.readFileSync(path.join(__dirname, 'privkey.pem')),
          cert: fs.readFileSync(path.join(__dirname, 'fullchain.pem'))
        }
      : false,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        secure: false,
        logLevel: 'debug'
      }
    }
  },
  chainWebpack: config => {
    config.module
      .rule('vue')
      .uses
      .delete('cache-loader')
  }
})
