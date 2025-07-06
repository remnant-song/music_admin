const { defineConfig } = require('@vue/cli-service')

const targetIP = 'http://192.168.34.208'

// 端口映射配置：路径 => 端口号
const proxyTable = {
  '/login': 8001,
  '/music': 8002,
  '/admin': 8003,
  '/singer': 8004,
  '/setting': 8005,
  '/msg': 8006,
  '/upload': 8007,
  '/songList': 8008,
  '/mylike': 8009,
}

// 构造 proxy 对象
const proxyConfig = {}
for (const [path, port] of Object.entries(proxyTable)) {
  proxyConfig[path] = {
    target: `${targetIP}:${port}`,
    changeOrigin: true,
  }

  // 特殊处理 /upload 的 pathRewrite
  if (path === '/upload') {
    proxyConfig[path].pathRewrite = { '^/upload': '/upload' }
  }
}

module.exports = defineConfig({
  lintOnSave: false,
  transpileDependencies: true,
  devServer: {
    host: '0.0.0.0',
    port: 9092,
    proxy: proxyConfig,
  },
})
