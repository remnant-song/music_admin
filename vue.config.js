const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  lintOnSave: false,
  transpileDependencies: true,
  devServer: {
    host: "0.0.0.0",
    port: 9092,
    proxy: {
      '/login': {
        target: 'http://192.168.2.11:8001',
        changeOrigin: true,
      },
      '/music': {
        target: 'http://192.168.2.11:8002',
        changeOrigin: true,
      },
      '/admin': {
        target: 'http://192.168.2.11:8003',
        changeOrigin: true,
      },
      '/singer': {
        target: 'http://192.168.2.11:8004',
        changeOrigin: true,
      },
      '/setting': {
        target: 'http://192.168.2.11:8005',
        changeOrigin: true,
      },
      '/msg': {
        target: 'http://192.168.2.11:8006',
        changeOrigin: true,
      },
      '/upload': {
        target: 'http://192.168.2.11:8007',
        changeOrigin: true,
        pathRewrite: {'^/upload': '/upload'}
      },
      '/songList': {
        target: 'http://192.168.2.11:8008',
        changeOrigin: true,
      },
      '/mylike': {
        target: 'http://192.168.2.11:8009',
        changeOrigin: true,
      },
    },
  },
})
