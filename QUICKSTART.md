# 快速开始指南

本指南帮助你在 5 分钟内开始开发 Sun Panel 微应用。

## 📋 前置要求

- Node.js >= 18.0.0
- npm >= 9.0.0

## 🚀 5 分钟快速开始

### 1. 创建项目

```bash
# 复制模板仓库
git clone <repository-url> my-microapp
cd my-microapp

# 或者直接复制现有项目
cp -r microapp-hello-world my-microapp
cd my-microapp
```

### 2. 安装依赖

```bash
npm install
```

这会安装以下依赖：
- `@sun-panel/assist-microapp` - 辅助工具包
- `@sun-panel/micro-app` - 微应用 SDK
- `vite` - 构建工具
- `lit` - Web Components 框架

### 3. 修改应用配置

编辑 `config/app.config.js`：

```javascript
export default {
  author: 'your-name',                    // 修改作者名
  microAppId: 'your-name-hello-world',    // 修改应用ID
  version: '1.0.0',
  icon: 'logo.png',

  appInfo: {
    'zh-CN': {
      appName: '我的应用',
      description: '我的第一个微应用',
      networkDescription: '无需网络'
    }
  },

  permissions: [],                         // 根据需要添加权限
  networkDomains: [],                     // 根据需要添加域名
  dataNodes: {}                           // 根据需要添加数据节点
};
```

### 4. 开发组件

编辑 `src/components/widget.js`：

```javascript
import { SunPanelWidgetElement } from '@sun-panel/micro-app';
import { html, css } from 'lit';

export class Widget extends SunPanelWidgetElement {
  onInitialized() {
    console.log('组件初始化完成');
  }

  render() {
    return html`
      <div style="padding: 20px;">
        <h1>Hello World!</h1>
        <p>我的第一个微应用组件</p>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      height: 100%;
    }
  `;
}
```

### 5. 启动开发服务器

```bash
npm run dev
```

开发服务器会自动在浏览器中打开 `http://localhost:3000`

### 6. 构建和打包

```bash
# 构建生产版本
npm run build

# 打包组件包
npm run pack
```

打包后的文件会在 `packages/` 目录下：
```
packages/
└── your-name-hello-world-1.0.0.zip
```

### 7. 检查项目健康

```bash
npm run doctor
```

确保项目配置正确。

## 📚 下一步

- 查看 [ARCHITECTURE.md](ARCHITECTURE.md) 了解架构设计
- 查看 [README.md](README.md) 了解详细功能
- 查看 [USAGE.md](USAGE.md) 了解如何集成到主平台
- 查看 [dev.md](dev.md) 了解高级开发技巧

## 🔧 常用命令速查

```bash
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本
npm run pack         # 打包组件包
npm run doctor       # 检查项目健康
npm run upgrade      # 升级辅助能力
npm run clean        # 清理构建产物
```

## 💡 开发技巧

### 1. 使用开发别名

在开发模式下，项目会自动使用 `../sun-panel-micro-app/src` 作为别名，方便调试 SDK。

### 2. 热更新

修改代码后，浏览器会自动刷新。

### 3. 多尺寸支持

在组件中实现不同尺寸的渲染方法：

```javascript
render1x1() { return html`...`; }
render2x2() { return html`...`; }
render2x4() { return html`...`; }
```

### 4. 访问上下文

通过 `this.spCtx` 访问上下文数据：

```javascript
const gridSize = this.spCtx.gridSize;
const config = this.spCtx.widgetInfo.config;
const darkMode = this.spCtx.darkMode;
```

### 5. 静态资源

将静态资源放在 `public/` 目录，通过工具函数获取路径：

```javascript
import { getAssetPath } from '../utils/assetPath.js';

const logoUrl = getAssetPath('/logo.png', this.spCtx.staticPath);
```

## ❓ 遇到问题？

### 依赖安装失败

```bash
# 清除缓存重新安装
rm -rf node_modules package-lock.json
npm install
```

### 构建失败

```bash
# 清理构建产物重新构建
npm run clean
npm run build
```

### 检查配置

```bash
npm run doctor
```

## 📞 获取帮助

- 查看 [FAQ](#)（待完善）
- 查看示例代码：`demo.html` 和 `demo-usage.html`
- 查看 API 文档：`@sun-panel/micro-app` 包文档

---

祝你开发愉快！🎉
