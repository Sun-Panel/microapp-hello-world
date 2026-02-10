# 可升级模板架构说明

本文档说明 `microapp-hello-world` 项目的可升级架构设计。

## 🏗️ 架构原则

### 核心原则（不可违反）

1. **模板仓库只用于创建项目** - 不承担升级职责
2. **所有可升级能力在 npm 包** - 通过依赖版本更新
3. **用户代码物理隔离** - npm 包不 import 用户代码
4. **不修改用户文件** - 升级只读不写
5. **升级只需一行命令** - `npm up @sun-panel/assist-microapp`

## 📦 项目拆分

### 1. 模板仓库（当前项目）

```
microapp-hello-world/              # 模板仓库
├── package.json                   # 极简，只依赖 assist npm 包
├── vite.config.js                 # 仅做配置组合（使用 npm 包）
├── config/                        # 应用配置（用户维护）
│   ├── app.config.js             # 应用主配置
│   └── components.config.js      # 组件配置
├── src/                          # 用户核心业务代码（永不覆盖）
│   ├── main.js                   # 入口文件
│   ├── components/               # 组件实现
│   └── utils/                    # 工具函数
└── build/                        # 构建脚本（用户项目特有）
    ├── build.js                  # 生成配置
    ├── pack.js                   # 打包脚本
    └── generators/               # 生成器
```

**职责：**
- 仅用于初始化项目
- 作为 npm 包的"接入壳"
- 保存用户核心代码
- 保存用户项目特有的构建脚本

**约束：**
- ❌ 不在模板中维护复杂逻辑
- ❌ 不在模板中维护完整配置
- ❌ 不承担升级逻辑

### 2. 辅助 npm 包

```
sun-panel-microapp-assist/        # 辅助 npm 包
├── package.json                  # npm 包配置
├── src/
│   ├── config/
│   │   ├── vite.js              # Vite 配置生成器
│   │   └── package.js           # package.json 检查工具
│   ├── cli/
│   │   └── index.js             # CLI 工具
│   └── index.js                 # 主入口
├── dist/                         # 构建输出
└── vite.config.js                # npm 包构建配置
```

**职责：**
- 提供可升级的构建配置
- 提供 CLI 工具（doctor、upgrade）
- 提供配置检查工具

**约束：**
- ✅ 导出函数式配置
- ✅ 允许用户 override
- ❌ 不输出完整配置文件
- ❌ 不 import 用户代码
- ❌ 不直接修改用户文件系统

## 🚀 使用方式

### 创建新项目

```bash
# 1. 复制模板仓库
git clone <template-repo> my-microapp
cd my-microapp

# 2. 安装依赖（包括辅助 npm 包）
npm install

# 3. 修改应用配置
# 编辑 config/app.config.js
# 编辑 config/components.config.js

# 4. 开始开发
npm run dev
```

### 升级辅助能力

```bash
# 一行命令升级
npm up @sun-panel/assist-microapp @sun-panel/micro-app vite
```

**升级效果：**
- ✅ 新能力生效
- ✅ 配置自动更新
- ❌ 不覆盖用户代码
- ❌ 不修改用户文件
- ❌ 不要求手动 merge

### 检查项目健康

```bash
# 检查项目配置
npm run doctor
# 或
npx microapp-assist doctor
```

## 📋 配置设计

### Vite 配置

模板仓库使用 npm 包提供的配置生成器：

```javascript
// vite.config.js
import { createViteConfigWithHooks } from '@sun-panel/assist-microapp/vite';

export default createViteConfigWithHooks({
  preBuildHook: async () => {
    // 构建前钩子
    await generateConfig();
  },

  // 用户自定义配置
  server: {
    port: 3000
  }
});
```

### package.json 处理

**严禁：**
- ❌ 覆盖用户 package.json
- ❌ 删除或修改已有依赖
- ❌ 自动写入 scripts

**允许：**
- ✅ 提供推荐依赖 diff（通过 CLI）
- ✅ 提示缺失字段（通过 doctor）
- ✅ 所有修改可预览（dry-run）

## 🔍 CLI 行为约束

```bash
# doctor 命令
npx microapp-assist doctor
# 只读用户代码
# 不做隐式修改
# 提供建议而非自动修复

# upgrade 命令
npx microapp-assist upgrade
# 只显示建议
# 使用 --dry-run 不执行
# 通过 npm up 实际升级
```

## ✅ 完成标准

只有当以下全部成立，任务才算完成：

- ✅ 模板只使用一次
- ✅ 所有升级来自 npm
- ✅ 升级只需一行命令
- ✅ 用户核心代码零侵入
- ✅ 架构可持续维护 ≥ 1 年

## 🎯 正确性对标

本架构等价于：
- create-vite + vite
- create-react-app + react-scripts
- vue-cli + @vue/cli-service
- nx + @nrwl/*

## ⚠️ 禁止的反模式

- ❌ fork 模板来升级
- ❌ git subtree / submodule
- ❌ postinstall 覆盖文件
- ❌ 在模板中维护完整配置
- ❌ npm 包 import 用户核心代码
- ❌ 自动 merge 用户文件

## 📚 相关文档

- [使用文档](README.md)
- [开发指南](dev.md)
- [辅助包文档](../sun-panel-microapp-assist/README.md)

## 💡 关键要点

1. **分离关注点** - 模板和 npm 包各司其职
2. **函数式设计** - 配置以函数形式导出，可组合
3. **只读原则** - 升级不修改用户文件
4. **版本驱动** - 通过 npm 版本号控制升级
5. **用户优先** - 用户代码永不覆盖
