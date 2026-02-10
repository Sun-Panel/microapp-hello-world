# Sun Panel 微应用脚手架

## 快速创建新项目

### 步骤 1：首次使用，创建模板
```bash
chmod +x create-template.sh
./create-template.sh
```

### 步骤 2：创建新项目（可重复使用）
```bash
node create-app.js my-new-app
```

### 步骤 3：进入项目并开发
```bash
cd my-new-app
npm install
npm run dev
```

## 脚手架说明

### create-template.sh
- 功能：从当前项目提取模板文件
- 使用频率：只需运行一次
- 输出：`sun-panel-microapp-template/` 目录

### create-app.js
- 功能：基于模板创建新项目
- 使用频率：每次创建新项目时
- 交互式：自动收集项目信息（名称、版本等）

## 模板包含内容

✅ 完整的 Vite 配置（库模式）
✅ 打包脚本（自动包含所有依赖）
✅ 组件模板（页面、小部件、配置）
✅ README 和使用文档
✅ .gitignore 配置

## 开发流程

```bash
# 1. 创建项目
node create-app.js my-app

# 2. 开发
cd my-app
npm run dev

# 3. 打包
npm run pack
```

## 模板结构

```
sun-panel-microapp-template/
├── build/              # 构建脚本（已配置好）
├── config/             # 配置文件
│   ├── app.config.js
│   └── components.config.js
├── public/             # 静态资源
├── src/                # 源代码
│   ├── main.js         # 入口文件
│   └── components/     # 组件示例
├── vite.config.js      # Vite 配置（已优化）
├── package.json        # 包配置
└── README.md           # 项目文档
```

## 为什么需要脚手架？

| 问题 | 没有脚手架 | 有脚手架 |
|------|-----------|---------|
| **创建时间** | 30+ 分钟 | 30 秒 |
| **配置错误** | 容易出错 | 自动配置 |
| **依赖管理** | 手动添加 | 自动包含 |
| **打包配置** | 复杂 | 一键完成 |

## 高级用法

### 发布到 NPM

```bash
# 1. 发布模板
cd sun-panel-microapp-template
npm publish

# 2. 全局安装
npm install -g sun-panel-microapp-template

# 3. 任何地方创建项目
create-sun-panel-app my-new-app
```

### 使用 Git 模板

```bash
# 1. 推送模板到 GitHub
git init
git add .
git commit -m "Initial template"
git remote add origin <your-repo>
git push

# 2. 使用 degit 创建项目
npm install -g degit
degit <username>/sun-panel-microapp-template my-app
```

## 自定义模板

修改 `sun-panel-microapp-template/` 中的文件，所有新创建的项目都会使用最新版本。

## 故障排查

### Q: create-template.sh 提示权限错误
```bash
chmod +x create-template.sh
```

### Q: create-app.js 提示模板不存在
```bash
# 先运行 create-template.sh
./create-template.sh
```

### Q: npm install 失败
```bash
# 删除 node_modules 重新安装
rm -rf node_modules package-lock.json
npm install
```

## 更多信息

- Vite 库模式文档: https://vitejs.dev/guide/build.html#library-mode
- Lit 官方文档: https://lit.dev/docs/
