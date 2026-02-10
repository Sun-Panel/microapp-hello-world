#!/bin/bash

# 创建模板脚手架脚本
# 用于快速创建新的 Sun Panel 微应用

set -e

# 配置
TEMPLATE_DIR="sun-panel-microapp-template"
TEMPLATE_REPO_URL="https://github.com/your-username/sun-panel-microapp-template.git"

echo "🚀 创建 Sun Panel 微应用模板..."

# 检查是否已存在模板目录
if [ -d "$TEMPLATE_DIR" ]; then
    echo "⚠️  模板目录已存在: $TEMPLATE_DIR"
    read -p "是否删除并重新创建? (y/N) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        rm -rf "$TEMPLATE_DIR"
    else
        echo "❌ 取消操作"
        exit 1
    fi
fi

# 创建模板目录结构
mkdir -p "$TEMPLATE_DIR"
cd "$TEMPLATE_DIR"

# 复制当前项目的核心文件
echo "📁 复制项目文件..."
cp -r ../build ./
cp -r ../config ./
cp -r ../public ./
cp -r ../src ./
cp ../package.json.template ./
cp ../vite.config.js.template ./
cp ../.gitignore ./

# 创建 README
echo "📄 创建 README..."
cat > README.md << 'EOF'
# Sun Panel 微应用模板

## 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 开发模式
```bash
npm run dev
```

### 3. 打包
```bash
npm run build    # 构建到 dist
npm run pack     # 打包成 zip
```

## 项目结构

```
├── build/          # 构建脚本
│   ├── pack.js     # 打包脚本
│   └── build.js    # 配置生成脚本
├── config/         # 配置文件
│   ├── app.config.js
│   └── components.config.js
├── public/         # 静态资源
│   ├── logo.png
│   └── weather/
├── src/            # 源代码
│   ├── main.js      # 入口文件
│   └── components/ # 组件
├── vite.config.js  # Vite 配置
└── package.json    # 项目配置
```

## 开发指南

### 创建页面组件
在 `src/components/` 中创建新文件，例如 `myPage.js`：
```javascript
import { SunPanelPageElement } from '@sun-panel/micro-app';

class MyPage extends SunPanelPageElement {
  render() {
    return html`<div>我的页面</div>`;
  }
}

export { MyPage };
```

然后在 `config/components.config.js` 中注册。

### 创建小部件组件
继承 `SunPanelCardElement` 类，在 `render()` 中返回模板。

## 更多信息

参考 [Sun Panel 微应用开发文档](https://docs.example.com)
EOF

# 创建使用说明
echo "📚 创建使用说明..."
cat > USAGE.md << 'EOF'
# 如何使用此模板

## 方式 1：直接复制（推荐用于本地开发）

1. 复制整个 `sun-panel-microapp-template` 文件夹
2. 重命名为你的项目名
3. 修改 `package.json` 中的项目信息
4. 安装依赖并开始开发

## 方式 2：使用 git（推荐用于版本控制）

1. 推送模板到 Git 仓库
2. 其他开发者使用：
```bash
git clone <your-repo-url>
cd <project-name>
npm install
```

## 方式 3：使用 degit（推荐）

```bash
npm install -g degit
degit <your-username>/sun-panel-microapp-template my-app
cd my-app
npm install
```

## 自定义配置

### 修改项目信息
编辑 `config/app.config.js`：
```javascript
export default {
  microAppId: 'your-app-id',
  name: '你的应用名称',
  version: '1.0.0',
  // ...
};
```

### 修改组件
编辑 `src/components/` 中的组件文件，然后在 `config/components.config.js` 中注册。

## 打包和部署

```bash
# 构建
npm run build

# 打包成 zip
npm run pack

# 打包后的文件位于 packages/ 目录
# 上传到 Sun Panel 平台即可
```
EOF

# 创建 package.json 模板
echo "📦 创建 package.json 模板..."
cat > package.json.template << 'EOF'
{
  "name": "{{APP_NAME}}",
  "version": "{{APP_VERSION}}",
  "description": "{{APP_DESCRIPTION}}",
  "type": "module",
  "scripts": {
    "dev": "NODE_ENV=development vite",
    "build": "vite build",
    "build:dev": "NODE_ENV=development vite build",
    "pack": "node build/pack.js",
    "pack:dev": "NODE_ENV=development node build/pack.js --dev",
    "gen": "node build/build.js",
    "gen:dev": "NODE_ENV=development node build/build.js --dev",
    "preview": "vite preview"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "adm-zip": "^0.5.10",
    "cross-env": "^7.0.3"
  },
  "dependencies": {
    "@sun-panel/micro-app": "^1.0.2",
    "lit": "^3.3.2",
    "lit-html": "^3.3.2"
  }
}
EOF

# 创建 vite.config.js 模板
echo "⚙️  创建 vite.config.js 模板..."
cat > vite.config.js.template << 'EOF'
import { defineConfig } from 'vite';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

const isDev = process.env.NODE_ENV === 'development';

export default defineConfig(async () => {
  // 构建前生成配置文件
  console.log('\n📋 生成配置文件...');

  try {
    await execAsync('node build/build.js');
    console.log('✅ 配置文件生成完成\n');
  } catch (error) {
    console.error('❌ 配置文件生成失败:', error.message);
  }

  return {
    root: '.',
    publicDir: 'public',
    server: {
      host: '0.0.0.0',
      port: 3000,
      open: true,
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      minify: 'esbuild',
      sourcemap: isDev,
      lib: {
        // 入口文件
        entry: path.resolve(__dirname, 'src/main.js'),
        name: 'MicroApp',
        formats: ['es'],
        fileName: (format) => 'main.js'
      },
      rollupOptions: {
        output: {
          assetFileNames: 'assets/[name].[hash][extname]',
          chunkFileNames: 'assets/[name].[hash].js',
          manualChunks: {
            'lit-vendor': ['lit', 'lit-html', 'lit-element', '@sun-panel/micro-app']
          }
        }
      }
    },
    resolve: {
      alias: isDev ? {
        '@sun-panel/micro-app': path.resolve(__dirname, '../sun-panel-micro-app/src'),
      } : {}
    },
    optimizeDeps: {
      exclude: []
    }
  };
});
EOF

# 创建 .gitignore
echo "🚫 创建 .gitignore..."
cat > .gitignore << 'EOF'
# 依赖
node_modules/

# 构建产物
dist/
packages/
app.json

# 日志
*.log
npm-debug.log*

# 编辑器
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# 临时文件
.build/
.cache/
EOF

echo ""
echo "✅ 模板创建完成！"
echo ""
echo "📂 模板目录: $TEMPLATE_DIR"
echo ""
echo "📝 下一步操作："
echo "   1. 将模板文件夹重命名为你的项目名"
echo "   2. 修改 package.json 中的项目信息"
echo "   3. 安装依赖: npm install"
echo "   4. 开始开发: npm run dev"
echo ""
echo "🚀 或者，你可以推送此模板到 Git 仓库，然后使用 degit 快速创建项目："
echo "   npm install -g degit"
echo "   degit <your-username>/sun-panel-microapp-template my-app"
echo ""
