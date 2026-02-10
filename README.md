# HSLR Hello World - 微应用开发演示

这是一个基于 **Vite + Lit + Web Components** 的微应用演示项目，展示了如何开发、构建和打包 Sun Panel 微应用。

## ✨ 特性

- ✅ **组件化架构** - 使用 Web Components + Lit 框架
- ✅ **多尺寸支持** - 支持 1x1、1x2、2x1、2x2、2x4、1xfull 等多种卡片尺寸
- ✅ **配置化开发** - 通过配置文件管理应用和组件信息
- ✅ **开发/生产分离** - 自动区分开发环境和生产环境
- ✅ **一键打包** - 自动化构建和打包流程
- ✅ **深色模式支持** - 自动适配主题
- ✅ **可升级架构** - 通过 npm 包升级，不覆盖用户代码
- ✅ **一键创建项目** - 使用 CLI 工具快速创建新项目 ✨

## 🏗️ 架构说明

本项目采用**可升级模板架构**，包含两个部分：

1. **模板仓库（本项目）** - 用于创建项目，包含用户核心代码
2. **辅助 npm 包** - 提供可升级的构建配置和 CLI 工具

详细架构说明请查看：[ARCHITECTURE.md](ARCHITECTURE.md)

```
microapp-hello-world/
├── config/                       # 配置文件目录
│   ├── app.config.js            # 应用主配置（包含应用信息、权限、数据节点等）
│   └── components.config.js     # 组件配置（包含组件对象和配置，浏览器环境使用）
├── src/                         # 源码文件目录（用户核心代码）
│   ├── components/              # 组件文件目录
│   │   ├── widget.js           # 小部件组件（卡片主体）
│   │   └── widgetConfig.js     # 配置页面组件
│   ├── utils/                   # 工具函数
│   │   └── assetPath.js        # 资源路径处理
│   └── main.js                 # 入口文件（打包成单个对象供主平台使用）
├── build/                       # 构建脚本目录（用户项目特有）
│   ├── generators/             # 配置生成器
│   │   └── app-json.js         # 生成 app.json 文件
│   ├── build.js                # 构建脚本（生成配置文件）
│   └── pack.js                 # 打包脚本（生成 .zip 组件包）
├── public/                      # 静态资源目录（直接打包到根目录）
│   ├── logo.png                # 应用图标
│   └── sun-panel-logo.png      # Sun Panel Logo
├── dist/                        # 构建输出目录
├── packages/                    # 打包输出目录（.zip 组件包）
├── app.json                     # 自动生成的应用配置文件
├── vite.config.js               # Vite 配置（使用辅助 npm 包）
├── package.json                 # 项目依赖配置（依赖辅助 npm 包）
├── ARCHITECTURE.md              # 架构说明文档
└── README.md                    # 项目说明文档
```

## 🚀 快速开始

### 创建新项目

#### 方法一：使用 CLI 工具（推荐）✨

```bash
# 创建新项目
npx microapp-assist create my-microapp

# 进入项目
cd my-microapp

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

详细说明：[CREATE.md](CREATE.md)

#### 方法二：手动复制

如果你已经有模板仓库，可以直接复制：

```bash
# 复制模板
cp -r microapp-hello-world my-microapp
cd my-microapp

# 安装依赖
npm install

# 修改配置
# 编辑 config/app.config.js
# 编辑 config/components.config.js

# 启动开发
npm run dev
```

### 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 生产模式构建 |
| `npm run pack` | 打包组件包（生产模式） |
| `npm run pack:dev` | 打包组件包（开发模式） |
| `npm run gen` | 生成配置文件 |
| `npm run gen:dev` | 开发模式生成配置文件 |
| `npm run preview` | 预览构建结果 |
| `npm run demo` | 启动交互式示例 |
| `npm run clean` | 清理构建产物 |
| `npm run doctor` | 检查项目健康状态 |
| `npm run upgrade` | 升级辅助能力 |

### 配置文件

#### app.config.js
应用主配置文件，包含：
- 作者标识（用于标签名）
- 应用唯一标识 microId（用于标签名和包名）
- 版本号
- 入口文件
- 权限配置
- 数据节点配置
- 网络域名白名单
- 国际化配置

#### components.config.js
组件配置文件，类似于 Vue 路由配置：
- `pages`: 页面组件注册（name 值全局不可重复）
- `widgets`: 小部件组件注册

### 标签名命名规则

标签名自动生成，格式为：`作者名-microId-组件类型-组件标签名`

例如：
- 页面：`sun-hslr-test-page-homepage`
- 小部件：`sun-hslr-test-widget-weather-card`

**注意事项：**
- 开发模式自动添加 `-dev` 后缀，避免与正式环境冲突
- 特殊符号会自动转换为连字符 `-`

### 组件类型

#### 页面组件（Page）
继承自 `SunPanelPageElement`
- 用于全屏页面展示
- 示例：主页面、配置页面

#### 小部件组件（Widget）
继承自 `SunPanelCardElement`
- 用于卡片展示
- 支持多种尺寸（1x1, 2x1, 2x2 等）
- 可关联配置页面

## 🛠️ 开发说明

```bash
# 安装依赖
npm install

# 开发模式（自动添加 -dev 后缀）
npm run dev

# 生产模式构建
npm run build

# 开发模式构建
npm run build:dev

# 打包（生产模式）
npm run pack

# 打包（开发模式）
npm run pack:dev

# 预览构建结果
npm run preview

# 清理构建产物
npm run clean
```

## 📦 构建流程

### 1. 生成配置文件
- 从 `config/app.config.js` 读取配置
- 自动生成 `app.json` 文件
- 开发模式自动添加 `-dev` 后缀

### 2. Vite 构建
- 使用 `@sun-panel/assist-microapp` 提供的配置
- 构建源码到 `dist/` 目录
- 将 `public/` 目录下的文件直接打包到根目录

### 3. 打包成 .zip
- 将 `app.json`、`main.js` 和静态资源打包
- 输出到 `packages/` 目录
- 文件名格式：`{microId}-{version}{-dev}.zip`

## 组件开发示例

### 页面组件

```javascript
import { SunPanelPageElement } from '@sun-panel/micro-app';
import { html } from 'lit';

class MyPage extends SunPanelPageElement {
  onInitialized() {
    console.log('[MyPage] Initialized');
  }

  render() {
    return html`
      <div class="container">
        <h1>我的页面</h1>
      </div>
    `;
  }
}

export { MyPage };
```

### 小部件组件

```javascript
import { SunPanelCardElement } from '@sun-panel/micro-app';
import { html, css } from 'lit';

class MyCard extends SunPanelCardElement {
  static properties = {
    count: { type: Number }
  };

  onInitialized() {
    console.log('[MyCard] Initialized');
    this.count = 0;
  }

  render() {
    return html`
      <div class="container">
        <div class="count">${this.count}</div>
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

export { MyCard };
```

## 主平台集成

微应用打包后，以单个对象的形式供主平台使用：

```javascript
import MicroAppPackage from './main.js';

// 获取组件（注意：每个组件对象包含 component 字段和其他配置）
const HomePage = MicroAppPackage.pages.homePage.component;
const CardConfig = MicroAppPackage.pages['card-config'].component;
const WeatherCard = MicroAppPackage.widgets['weather-card'].component;

// 或者通过遍历的方式自动注册所有组件
function registerComponents(appConfig, microAppPackage) {
  const { author, microId } = appConfig;
  const isDev = process.env.NODE_ENV === 'development';

  // 注册页面组件
  for (const [name, pageConfig] of Object.entries(microAppPackage.pages)) {
    const tagName = generateTagName(author, microId, 'page', name, isDev);
    customElements.define(tagName, pageConfig.component);
  }

  // 注册小部件组件
  for (const [name, widgetConfig] of Object.entries(microAppPackage.widgets)) {
    const tagName = generateTagName(author, microId, 'widget', name, isDev);
    customElements.define(tagName, widgetConfig.component);
  }
}

// 手动注册组件
customElements.define('sun-hslr-test-page-homepage', HomePage);
customElements.define('sun-hslr-test-page-card-config', CardConfig);
customElements.define('sun-hslr-test-widget-weather-card', WeatherCard);
```

### MicroAppPackage 结构

```javascript
{
  appInfo: {
    microAppId: 'hslr-test',      // 微应用唯一标识
    version: '1.0.0',             // 版本号
    author: 'sun'                 // 作者标识
  },
  pages: {
    homePage: {
      component: HomePage,      // 组件类
      background: ''            // 背景配置
    },
    'card-config': {
      component: CardConfig,
      background: ''
    }
  },
  widgets: {
    'weather-card': {
      component: WeatherCard,          // 组件类
      configComponent: 'card-config', // 配置页面
      size: ['1x1'],                  // 支持的尺寸
      background: '',                  // 背景配置
      isModifyBackground: false       // 是否可修改背景
    }
  },
  config: componentsConfig  // 原始配置
}
```

## 重要说明

1. **配置文件分离**：`app.config.js` 和 `components.config.js` 分离，便于管理
2. **自动生成标签名**：标签名根据配置自动生成，无需手动指定
3. **dev 模式区分**：开发模式自动添加 `-dev` 后缀，避免冲突
4. **静态资源处理**：`public/` 目录下的文件直接打包到根目录
5. **Lit 框架集成**：使用 Lit 框架特性进行组件开发
6. **打包成单个对象**：所有组件打包成 `MicroAppPackage` 对象，方便主平台引用
7. **配置来源统一**：`appInfo` 字段从 `app.config.js` 读取，确保一致性

## 依赖说明

- `vite`: 构建工具
- `lit`: Web Components 框架
- `@sun-panel/micro-app`: Sun Panel 微应用 SDK
- `adm-zip`: ZIP 打包工具
- `cross-env`: 跨平台环境变量设置

## 许可证

MIT
