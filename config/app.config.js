/**
 * 微应用配置文件
 * 应用基础配置
 */

export default {
  // =======================
  // 应用基础信息
  // =======================
  // 作者标识
  author: 'hslr',
  // 应用唯一标识（作者标识-应用标识）
  microAppId: 'hslr-hello-world',
  // 应用版本
  version: '1.0.0',
  // 入口文件
  entry: 'main.js',
  // 图标
  icon: 'logo.png',
  // 调试模式（正式发布请设置为false）
  debug: false,

  // 应用信息 国际化配置
  appInfo: {
    'zh-CN': {
      appName: 'Hello World',
      description: 'Sun-Panel 演示微应用',
      networkDescription: '无需链接任何三方网站'
    },
    'en-US': {
      appName: 'Hello World',
      description: 'Micro App Hello World',
      networkDescription: 'For demonstration purposes'
    }
  },

  // 权限配置
  permissions: [
    // 'network',
    // 'dataNode'
  ],

  // 网络域名白名单
  networkDomains: [

  ],

  // 数据节点配置
  dataNodes: {
    
  }
};
