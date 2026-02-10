用户要求针对 `microapp-hello-world` 项目，最后给出使用文档。

从项目结构来看，这是一个微应用示例项目。我需要先了解这个项目的结构和内容，然后生成使用文档。

让我先探索这个项目的结构：
1. 查看项目根目录结构
2. 查看关键配置文件（package.json, README 等）
3. 查看源代码结构
4. 理解项目的功能和用途
5. 生成详细的使用文档

用户给的 system prompt 是关于"可升级模板架构"的，但用户现在要的是针对 `microapp-hello-world` 项目的使用文档。我应该：
1. 先了解这个项目的实际情况
2. 生成符合项目实际情况的使用文档

让我开始探索项目结构。
我来帮你分析 `microapp-hello-world` 项目并生成使用文档。首先让我探索项目的结构和内容。
好的，我已经看到了这个项目的 README.md 文件，内容非常详细。但用户要求"最后给出使用文档"，这可能意味着用户想要一个更简洁、更易用的使用文档。让我再看看 USAGE.md 文件，可能已经有使用文档了。
好的，我已经看到了项目的配置文件和使用文档。现在让我再看看源代码部分，了解更多细节。
好的，现在我对这个项目有了全面的了解。让我再看看组件文件，了解具体的实现。
好的，现在我对这个项目有了全面的了解。让我创建一个简洁明了的使用文档，涵盖项目的主要功能、配置、开发和部署等方面。我需要：

1. 项目概述
2. 快速开始
3. 项目结构
4. 配置说明
5. 开发指南
6. 构建和打包
7. 集成使用
8. 常见问题

让我创建一个更简洁、更易读的使用文档。
基于对 `microapp-hello-world` 项目的全面分析，我为你生成一份完整的使用文档：

# microapp-hello-world 使用文档

## 📋 项目概述

`microapp-hello-world` 是一个基于 **Vite + Lit + Web Components** 的 Sun Panel 微应用开发演示项目，展示了如何开发、构建和打包 Sun Panel 微应用。

### 核心特性

- ✅ **组件化架构**：使用 Web Components + Lit 框架
- ✅ **多尺寸支持**：支持 1x1、1x2、2x1、2x2、2x4、1xfull 等多种卡片尺寸
- ✅ **配置化开发**：通过配置文件管理应用和组件信息
- ✅ **开发/生产分离**：自动区分开发环境和生产环境
- ✅ **一键打包**：自动化构建和打包流程
- ✅ **深色模式支持**：自动适配主题

---

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

### 3. 构建生产版本

```bash
npm run build
```

### 4. 打包组件包

```bash
npm run pack
```

---

## 📂 项目结构

```
microapp-hello-world/
├── config/                          # 配置文件目录
│   ├── app.config.js               # 应用主配置（应用信息、权限、数据节点等）
│   └── components.config.js        # 组件配置（页面和组件注册）
├── src/                            # 源码目录
│   ├── components/                 # 组件文件
│   │   ├── widget.js              # 小部件组件（卡片主体）
│   │   └── widgetConfig.js        # 配置页面组件
│   ├── utils/                      # 工具函数
│   │   └── assetPath.js           # 资源路径处理
│   └── main.js                     # 入口文件（打包成单个对象）
├── build/                          # 构建脚本目录
│   ├── generators/                 # 配置生成器
│   │   └── app-json.js            # 生成 app.json
│   ├── build.js                    # 构建脚本
│   └── pack.js                     # 打包脚本
├── public/                         # 静态资源（直接打包到根目录）
│   ├── logo.png                   # 应用图标
│   └── sun-panel-logo.png         # Sun Panel Logo
├── dist/                           # 构建输出目录
├── packages/                       # 打包输出目录（.zip 文件）
├── app.json                        # 自动生成的应用配置
├── package.json                    # 项目依赖配置
├── vite.config.js                  # Vite 配置
├── demo.html                      # 开发调试页面
├── demo-usage.html                 # 使用示例页面
└── README.md                       # 项目说明
```

---

## ⚙️ 配置说明

### 应用配置

`config/app.config.js` - 应用主配置文件：

```javascript
export default {
  // 应用基础信息
  author: 'hslr',                          // 作者标识
  microAppId: 'hslr-hello-world-jjjjk',    // 应用唯一标识
  version: '1.0.0',                        // 版本号
  entry: 'main.js',                        // 入口文件
  icon: 'logo.png',                        // 应用图标

  // 应用国际化信息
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
    // 'network',     // 网络权限
    // 'dataNode'     // 数据节点权限
  ],

  // 网络域名白名单
  networkDomains: [],

  // 数据节点配置
  dataNodes: {}
};
```

### 组件配置

`config/components.config.js` - 组件注册配置：

```javascript
export default {
  // 页面注册
  pages: {
    'hello-world-config': {
      component: HelloWorldConfig,        // 配置页面组件
      background: 'linear-gradient(...)',  // 背景颜色
      headerTextColor: '#1890ff'          // 头部文字颜色
    }
  },

  // 小部件（卡片）注册
  widgets: {
    'hello-world-widget': {
      component: HelloWorldWidget,           // 小部件组件
      configComponentName: 'hello-world-config', // 配置页面名称
      size: ['1x1', '1x2', '1xfull', '2x1', '2x2', '2x4'], // 支持的尺寸
      background: '',                        // 默认背景颜色
      isModifyBackground: false,            // 是否可修改背景色
    },
  },
};
```

---

## 🛠️ 开发指南

### 开发命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器（自动添加 -dev 后缀） |
| `npm run build` | 生产模式构建 |
| `npm run build:dev` | 开发模式构建 |
| `npm run pack` | 打包组件包（生产模式） |
| `npm run pack:dev` | 打包组件包（开发模式） |
| `npm run gen` | 生成配置文件 |
| `npm run gen:dev` | 开发模式生成配置文件 |
| `npm run demo` | 启动交互式示例 |
| `npm run clean` | 清理构建产物 |

### 小部件组件开发

继承自 `SunPanelWidgetElement`，实现不同尺寸的渲染方法：

```javascript
import { SunPanelWidgetElement } from '@sun-panel/micro-app';
import { html, css } from 'lit';

export class Widget extends SunPanelWidgetElement {
  static properties = {
    name: { type: String },
  };

  // 组件初始化
  onInitialized() {
    this.name = "World";
  }

  // 配置变化回调
  handleCustomTextChanged(newValue, oldValue) {
    this.name = newValue || "World";
  }

  // 小部件信息变化回调
  onWidgetInfoChanged(newWidgetInfo, oldWidgetInfo) {
    this.requestUpdate();
  }

  // 不同尺寸的渲染方法
  render1x1() {
    return html`<div>1x1 内容</div>`;
  }

  render1x2() {
    return html`<div>1x2 内容</div>`;
  }

  render2x1() {
    return html`<div>2x1 内容</div>`;
  }

  render2x2() {
    return html`<div>2x2 内容</div>`;
  }

  render2x4() {
    return html`<div>2x4 内容</div>`;
  }

  render1xfull() {
    return this.render2x4();
  }

  // 主渲染方法
  render() {
    return html`
      <div class="container">
        ${this.spCtx.gridSize === "1x1" ? this.render1x1() : ''}
        ${this.spCtx.gridSize === "1x2" ? this.render1x2() : ''}
        ${this.spCtx.gridSize === "2x1" ? this.render2x1() : ''}
        ${this.spCtx.gridSize === "2x2" ? this.render2x2() : ''}
        ${this.spCtx.gridSize === "2x4" ? this.render2x4() : ''}
        ${this.spCtx.gridSize === "1xfull" ? this.render1xfull() : ''}
      </div>
    `;
  }

  static styles = css`
    /* 组件样式 */
  `;
}
```

### 上下文数据

组件中可以通过 `this.spCtx` 访问上下文数据：

```javascript
// 获取网格尺寸
const gridSize = this.spCtx.gridSize;  // "1x1", "2x2", etc.

// 获取小部件配置
const config = this.spCtx.widgetInfo.config;

// 获取静态资源路径
const staticPath = this.spCtx.staticPath;

// 获取深色模式状态
const darkMode = this.spCtx.darkMode;

// 获取平台 API
const platformAPI = this.spCtx.platformAPI;
```

---

## 📦 构建和打包

### 构建流程

1. **生成配置文件**
   - 从 `config/app.config.js` 读取配置
   - 自动生成 `app.json` 文件
   - 开发模式自动添加 `-dev` 后缀

2. **Vite 构建**
   - 构建源码到 `dist/` 目录
   - 将 `public/` 目录下的文件直接打包到根目录

3. **打包成 .zip**
   - 将 `app.json`、`main.js` 和静态资源打包
   - 输出到 `packages/` 目录
   - 文件名格式：`{microAppId}-{version}{-dev}.zip`

### 打包产物示例

```
packages/
└── hslr-hello-world-jjjjk-dev-1.0.0.zip
    ├── app.json              # 应用配置
    ├── main.js               # 组件入口
    ├── logo.png             # 应用图标
    └── sun-panel-logo.png   # Sun Panel Logo
```

---

## 🔌 主平台集成

### 导入微应用包

```javascript
import MicroAppPackage from './main.js';

// 获取应用信息
const { appConfig, components } = MicroAppPackage;
console.log(appConfig.microAppId);  // "hslr-hello-world-jjjjk-dev"

// 获取组件
const { pages, widgets } = components;
const Widget = widgets['hello-world-widget'].component;
const Config = pages['hello-world-config'].component;
```

### 注册自定义元素

```javascript
// 生成标签名
function generateTagName(author, microId, type, name) {
  const cleanName = name.toLowerCase().replace(/[^a-z0-9]/g, '-');
  return `${author}-${microId}-${type}-${cleanName}`;
}

// 注册页面组件
for (const [name, config] of Object.entries(pages)) {
  const tagName = generateTagName(author, microAppId, 'page', name);
  customElements.define(tagName, config.component);
}

// 注册小部件组件
for (const [name, config] of Object.entries(widgets)) {
  const tagName = generateTagName(author, microAppId, 'widget', name);
  customElements.define(tagName, config.component);
}
```

### 在 HTML 中使用

```html
<!-- 直接使用标签名 -->
<hslr-hello-world-jjjjk-dev-widget-hello-world-widget></hslr-hello-world-jjjjk-dev-widget-hello-world-widget>

<!-- 动态创建 -->
<script>
  const widget = document.createElement('hslr-hello-world-jjjjk-dev-widget-hello-world-widget');
  document.body.appendChild(widget);
</script>
```

---

## 🎯 MicroAppPackage 结构

```javascript
{
  appConfig: {
    author: 'hslr',
    microAppId: 'hslr-hello-world-jjjjk-dev',  // 开发模式自动添加 -dev
    version: '1.0.0',
    entry: 'main.js',
    icon: 'logo.png',
    appInfo: { /* 国际化配置 */ },
    permissions: [/* 权限列表 */ ],
    networkDomains: [/* 域名白名单 */ ],
    dataNodes: { /* 数据节点配置 */ },
    dev: true
  },
  components: {
    pages: {
      'hello-world-config': {
        component: ConfigPage,
        background: 'linear-gradient(...)',
        headerTextColor: '#1890ff'
      }
    },
    widgets: {
      'hello-world-widget': {
        component: Widget,
        configComponentName: 'hello-world-config',
        size: ['1x1', '1x2', '2x1', '2x2', '2x4', '1xfull'],
        background: '',
        isModifyBackground: false
      }
    }
  }
}
```

---

## 💡 最佳实践

### 1. 组件命名规范

- **页面组件**：使用 `page` 前缀，如 `home-page`
- **小部件组件**：使用 `widget` 前缀，如 `weather-card`
- **配置页面**：与对应小部件关联，如 `weather-config`

### 2. 静态资源处理

将静态资源放入 `public/` 目录，构建时会自动打包到根目录：

```javascript
// 获取资源路径
import { getAssetPath } from '../utils/assetPath.js';

const logoUrl = getAssetPath('/sun-panel-logo.png', this.spCtx.staticPath);
```

### 3. 开发/生产环境区分

```javascript
const isDev = import.meta.env.DEV || import.meta.env.MODE === 'development';
const microAppId = isDev ? `${config.microAppId}-dev` : config.microAppId;
```

### 4. 深色模式适配

```javascript
render() {
  const bgColor = (this.spCtx && this.spCtx.darkMode) ? '#181818' : 'white';
  return html`
    <div style="background: ${bgColor}">
      <!-- 内容 -->
    </div>
  `;
}
```

---

## ❓ 常见问题

### Q: 如何判断是否为开发版本？

```javascript
const isDev = MicroAppPackage.appConfig.dev;
console.log(isDev);  // true 或 false
```

### Q: 标签名是如何生成的？

格式：`{author}-{microAppId}-{type}-{cleanName}`

例如：`hslr-hello-world-jjjjk-dev-widget-hello-world-widget`

开发模式会自动添加 `-dev` 后缀。

### Q: 如何动态传递数据给组件？

```javascript
const widget = document.createElement('hslr-hello-world-jjjjk-dev-widget-hello-world-widget');
// 通过属性传递（需要组件支持）
widget.data = { key: 'value' };
document.body.appendChild(widget);
```

### Q: 如何处理不同尺寸的渲染？

组件中实现对应的 `render{Size}()` 方法，主渲染方法中根据 `this.spCtx.gridSize` 动态调用。

### Q: 如何获取组件的所有配置？

```javascript
const config = MicroAppPackage.components.widgets['hello-world-widget'];
console.log(config.size);              // 支持的尺寸
console.log(config.configComponentName);  // 配置页面名
console.log(config.background);           // 背景配置
console.log(config.isModifyBackground);    // 是否可修改背景
```

---

## 📚 相关资源

- **交互式示例**：打开 `demo-usage.html` 查看完整示例
- **开发调试**：打开 `demo.html` 进行开发调试
- **API 文档**：参考 `@sun-panel/micro-app` SDK 文档
- **Lit 框架**：https://lit.dev/

---

## 📄 许可证

MIT