/**
 * 微应用配置文件
 * 应用基础配置
 */


export default {
  // =======================
  // 应用基础信息
  // =======================
  // 配置文件格式版本（'1.0' 或 '1.1'）
  // 1.0: appInfo 使用 locale-keyed 结构或已解析的扁平结构
  // 1.1: appInfo 使用 $t: 引用，翻译文件在 locales/ 目录
  appJsonVersion: '1.1',
  // 作者标识
  author: 'hslr',
  // 应用唯一标识（作者标识-应用标识）
  microAppId: 'hslr-hello-world',
  // 应用版本
  version: '1.1.0',
  // 入口文件
  entry: 'main.js',
  // 图标
  icon: 'logo.png',
  // 调试模式（正式发布请设置为false）
  debug: true,

  // 应用信息（使用 $t: 变量引用翻译）
  appInfo: {
    appName: '$t:APP_NAME',
    description: '$t:APP_DESCRIPTION',
    networkDescription: '$t:NETWORK_DESCRIPTION',
  },

  // 语言文件列表（appJsonVersion:1.1 新增）
  locales: [
    'locales/zh-CN.json',
    'locales/en-US.json',
  ],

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

  },
};