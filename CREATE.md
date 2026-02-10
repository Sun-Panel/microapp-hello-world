# 📦 创建新项目

## 方法一：使用 CLI 工具（推荐）✨

如果你已经安装了 `@sun-panel/assist-microapp`，可以直接使用 CLI 创建项目：

### 1. 创建项目

```bash
# 使用默认模板
npx microapp-assist create my-microapp

# 或者指定自定义模板路径
npx microapp-assist create my-microapp -t /path/to/template

# 指定目标目录
npx microapp-assist create my-microapp -d /projects
```

### 2. 进入项目目录

```bash
cd my-microapp
```

### 3. 安装依赖

```bash
npm install
```

### 4. 启动开发服务器

```bash
npm run dev
```

### CLI 工具参数

| 参数 | 说明 | 默认值 |
|------|------|---------|
| `project-name` | 项目名称（必需） | - |
| `-t, --template <path>` | 模板路径 | `../microapp-hello-world` |
| `-d, --dest <path>` | 目标目录 | 当前目录 |

---

## 方法二：手动复制模板

如果 CLI 工具不可用，可以手动复制模板：

### 1. 复制模板

```bash
# 复制模板仓库
cp -r microapp-hello-world my-microapp
cd my-microapp
```

### 2. 修改项目配置

编辑 `config/app.config.js`：

```javascript
export default {
  author: 'your-name',                    // 修改作者名
  microAppId: 'your-name-hello-world',    // 修改应用ID
  version: '1.0.0',
  // ...
};
```

编辑 `config/components.config.js`：

```javascript
export default {
  pages: {
    // 修改页面组件配置
  },
  widgets: {
    // 修改小部件配置
  }
};
```

### 3. 初始化 Git 仓库（可选）

```bash
git init
git add .
git commit -m "Initial commit"
```

### 4. 安装依赖并启动

```bash
npm install
npm run dev
```

---

## 📁 项目结构

创建后的项目结构：

```
my-microapp/
├── config/                   # 应用配置
│   ├── app.config.js        # 应用主配置
│   └── components.config.js # 组件配置
├── src/                      # 源码目录（用户核心代码）
│   ├── main.js             # 入口文件
│   ├── components/          # 组件实现
│   └── utils/              # 工具函数
├── build/                   # 构建脚本
├── public/                  # 静态资源
├── ARCHITECTURE.md           # 架构说明
├── QUICKSTART.md            # 快速开始
├── README.md               # 项目文档
├── USAGE.md                # 使用说明
├── package.json            # 依赖配置
└── vite.config.js          # Vite 配置
```

---

## ✅ 验证项目

创建项目后，可以运行以下命令验证：

```bash
# 检查项目健康
npm run doctor

# 构建项目
npm run build

# 打包组件
npm run pack
```

---

## 🚀 下一步

创建项目后，查看：

- 📖 [快速开始指南](QUICKSTART.md) - 5分钟上手
- 🏗️ [架构说明](ARCHITECTURE.md) - 了解架构设计
- 📘 [使用文档](USAGE.md) - 集成到主平台
- 📖 [完整文档](README.md) - 项目功能说明

---

## 💡 提示

1. **项目命名**：使用小写字母和连字符，如 `my-awesome-app`
2. **作者标识**：建议使用 GitHub 用户名或个人标识
3. **应用 ID**：格式为 `{author}-{app-name}`，全局唯一
4. **Git 初始化**：建议尽早初始化 Git 仓库

---

## ❓ 常见问题

### Q: CLI 工具找不到怎么办？

```bash
# 使用全局安装
npm install -g @sun-panel/assist-microapp

# 或使用 npx
npx microapp-assist create my-app
```

### Q: 模板路径不存在怎么办？

```bash
# 使用绝对路径指定模板
npx microapp-assist create my-app -t /absolute/path/to/template
```

### Q: 创建项目后如何重命名？

手动修改 `config/app.config.js` 中的 `author` 和 `microAppId` 字段即可。

---

## 🎯 推荐工作流

```bash
# 1. 创建项目
npx microapp-assist create my-app

# 2. 进入项目
cd my-app

# 3. 检查健康
npm run doctor

# 4. 开发
npm run dev

# 5. 构建测试
npm run build

# 6. 打包发布
npm run pack

# 7. 持续升级
npm run upgrade
```
