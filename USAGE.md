# main.js 数据获取和使用指南

本指南展示如何获取和使用 `main.js` 导出的数据。

## 📦 MicroAppPackage 结构

```javascript
{
  appInfo: {
    microAppId: "hslr-test-dev",    // 微应用唯一标识
    version: "1.0.0",               // 版本号
    author: "sun",                  // 作者标识
    dev: true                       // 是否开发模式
  },
  components: {
    pages: {
      "home-page": {
        component: HomePage,         // 组件类
        background: ""              // 背景配置
      },
      "card-config": {
        component: CardConfig,
        background: ""
      }
    },
    widgets: {
      "weather-card": {
        component: WeatherCard,            // 组件类
        configComponentName: "card-config", // 配置页面名
        size: ["1x1"],                    // 支持的尺寸
        background: "",                   // 背景配置
        isModifyBackground: false          // 是否可修改背景
      }
    }
  }
}
```

## 🚀 快速开始

### 1. 导入 main.js

```javascript
import MicroAppPackage from './src/main.js';
```

### 2. 获取应用信息

```javascript
const { appInfo } = MicroAppPackage;
console.log(appInfo.microAppId);  // "hslr-test-dev"
console.log(appInfo.version);     // "1.0.0"
console.log(appInfo.author);      // "sun"
console.log(appInfo.dev);         // true
```

### 3. 获取页面组件

```javascript
const { pages } = MicroAppPackage.components;

// 获取单个组件
const HomePage = pages['home-page'].component;
const CardConfig = pages['card-config'].component;

// 遍历所有页面
for (const [name, config] of Object.entries(pages)) {
  console.log(name, config.component);
}
```

### 4. 获取小部件组件

```javascript
const { widgets } = MicroAppPackage.components;

// 获取单个组件
const WeatherCard = widgets['weather-card'].component;

// 获取组件配置
const config = widgets['weather-card'];
console.log(config.size);                   // ["1x1"]
console.log(config.configComponentName);     // "card-config"
console.log(config.isModifyBackground);      // false
```

## 🏷️ 注册自定义元素

### 方法1：统一注册（推荐）

```javascript
import MicroAppPackage from './src/main.js';

function registerComponents(microAppPackage) {
  const { appInfo, components } = microAppPackage;
  const { author, microAppId } = appInfo;

  // 生成标签名
  function generateTagName(type, name) {
    const cleanName = name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    return `${author}-${microAppId}-${type}-${cleanName}`;
  }

  // 注册页面组件
  for (const [name, config] of Object.entries(components.pages)) {
    const tagName = generateTagName('page', name);
    customElements.define(tagName, config.component);
  }

  // 注册小部件组件
  for (const [name, config] of Object.entries(components.widgets)) {
    const tagName = generateTagName('widget', name);
    customElements.define(tagName, config.component);
  }
}

// 执行注册
registerComponents(MicroAppPackage);
```

### 方法2：手动注册

```javascript
import MicroAppPackage from './src/main.js';

const { pages, widgets } = MicroAppPackage.components;

// 直接注册
customElements.define('sun-hslr-test-dev-page-home-page', pages['home-page'].component);
customElements.define('sun-hslr-test-dev-widget-weather-card', widgets['weather-card'].component);
```

## 💻 在 HTML 中使用组件

### 方式1：直接使用标签名

```html
<sun-hslr-test-dev-widget-weather-card></sun-hslr-test-dev-widget-weather-card>
```

### 方式2：动态创建

```javascript
const widget = document.createElement('sun-hslr-test-dev-widget-weather-card');
document.body.appendChild(widget);
```

### 方式3：Vue 中使用

```vue
<template>
  <component :is="tagName" ref="widgetRef" />
</template>

<script setup>
import { ref } from 'vue';

const tagName = ref('sun-hslr-test-dev-widget-weather-card');
const widgetRef = ref(null);
</script>
```

### 方式4：React 中使用

```jsx
function Widget() {
  const [WidgetComponent, setWidgetComponent] = useState(null);

  useEffect(() => {
    // 注册组件
    const tagName = 'sun-hslr-test-dev-widget-weather-card';
    const CustomElement = customElements.get(tagName);
    
    if (CustomElement) {
      // 创建包装组件
      const Component = ({ children }) => {
        const ref = useRef(null);
        useEffect(() => {
          if (ref.current) {
            // 处理子元素
            ref.current.innerHTML = '';
            children?.forEach(child => {
              ref.current.appendChild(child);
            });
          }
        }, [children]);
        
        return createElement(tagName, { ref });
      };
      
      setWidgetComponent(() => Component);
    }
  }, []);

  if (!WidgetComponent) return null;
  
  return <WidgetComponent />;
}
```

## 🔍 工具函数

### 获取标签名（不注册）

```javascript
function getTagName(microAppPackage, type, componentName) {
  const { appInfo } = microAppPackage;
  const { author, microAppId } = appInfo;
  
  const cleanName = componentName.toLowerCase().replace(/[^a-z0-9]/g, '-');
  return `${author}-${microAppId}-${type}-${cleanName}`;
}

// 使用
const tagName = getTagName(MicroAppPackage, 'widget', 'weather-card');
console.log(tagName);  // "sun-hslr-test-dev-widget-weather-card"
```

### 查找组件配置

```javascript
function findComponent(microAppPackage, type, componentName) {
  const { components } = microAppPackage;
  return components[type][componentName];
}

// 使用
const config = findComponent(MicroAppPackage, 'widgets', 'weather-card');
console.log(config.component, config.size);
```

## 📋 完整示例

### 主应用加载流程

```javascript
import MicroAppPackage from './main.js';

async function loadMicroApp(microAppPackage) {
  // 1. 获取应用信息
  const { appInfo, components } = microAppPackage;
  console.log(`加载微应用: ${appInfo.microAppId}`);

  // 2. 注册组件
  const registeredTags = {};
  
  for (const [name, config] of Object.entries(components.pages)) {
    const tagName = generateTagName(appInfo, 'page', name);
    customElements.define(tagName, config.component);
    registeredTags[`page:${name}`] = tagName;
  }
  
  for (const [name, config] of Object.entries(components.widgets)) {
    const tagName = generateTagName(appInfo, 'widget', name);
    customElements.define(tagName, config.component);
    registeredTags[`widget:${name}`] = tagName;
  }

  console.log(`已注册 ${Object.keys(registeredTags).length} 个组件`);

  // 3. 使用组件
  const weatherCard = document.createElement(registeredTags['widget:weather-card']);
  document.getElementById('app').appendChild(weatherCard);

  return registeredTags;
}

// 执行加载
loadMicroApp(MicroAppPackage);
```

## 📝 注意事项

1. **组件名保持原样**：`main.js` 导出的组件名不做任何修改（如 `home-page`）
2. **标签名由主应用生成**：主应用根据 `microAppId`、`author` 等信息生成标签名
3. **开发/生产版本区分**：`microAppId` 在开发模式下会自动添加 `-dev` 后缀
4. **避免重复注册**：使用 `customElements.get()` 检查是否已注册
5. **组件类是构造函数**：可以直接使用 `new Component()` 创建实例

## 📚 相关文档

- **交互式示例**: 打开 `demo-usage.html` 查看完整的交互式示例
- **脚本示例**: 参考 `src/demo-usage.js` 查看纯 JavaScript 示例
- **微应用开发**: 参考 `README.md` 了解如何开发微应用

## 🆘 常见问题

### Q: 如何判断是否为开发版本？
```javascript
const isDev = MicroAppPackage.appInfo.dev;
console.log(isDev);  // true 或 false
```

### Q: 如何获取组件的所有配置？
```javascript
const config = MicroAppPackage.components.widgets['weather-card'];
console.log(config.size, config.background, config.isModifyBackground);
```

### Q: 如何动态卸载组件？
```javascript
// 自定义元素一旦注册就无法卸载
// 只能移除 DOM 中的实例
const element = document.querySelector('sun-hslr-test-dev-widget-weather-card');
element?.remove();
```

### Q: 如何传递数据给组件？
```javascript
const widget = document.createElement('sun-hslr-test-dev-widget-weather-card');
widget.data = { key: 'value' };  // 假设组件支持 data 属性
document.body.appendChild(widget);
```
