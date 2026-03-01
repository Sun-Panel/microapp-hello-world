# Sun-Panel 演示微应用 Hello World 项目

您可以将以本项目作为你的微应用开发模版，来快速开发你的微应用。或者你想要一个更完整的示例，请参考[微应用完整能力演示](https://github.com/Sun-Panel/All-In-One-demo)项目。

> **💡 提示**
> 
> 前期功能更新比较频繁请时刻关注微应用开发微信群里的最新动态，并保持使用该模板的最新版本并且 Sun-Panel 也要是最新版本！

开发请添加作者微信（95302870），备注：微应用，作者拉开发者群，微应用框架任何新动态，会统一公告。并更好的沟通，互相学习.

## 官方文档
请参考：https://doc.sun-panel.top/v2/zh_cn/micro_app_dev/

## 快速开始

本指南将帮助你在 5 分钟内跑通 Hello World 微应用。

前置要求需要安装 Node.js >= 18.20

### 步骤 1：克隆项目

从 GitHub 克隆项目模板：

```bash
git clone https://github.com/Sun-Panel/microapp-hello-world.git
cd microapp-hello-world
```


### 步骤 2：安装依赖 {#bundle_install}

```bash
npm install
```


### 步骤 3：启动开发服务器 {#start_dev_server}

```bash
npm run dev
```

启动成功后，会自动打开一个网页，按照提示复制入口文件地址，在 Sun-Panel 中导入，即预览微应用。


### 步骤 4：打包发布

```bash
npm run build   # 构建生产版本
npm run pack    # 打包组件包
```

打包产物位于 `packages/` 目录，生成 `.zip` 文件可直接上传到 Sun-Panel。


### 开发命令一览

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 生产模式构建 |
| `npm run pack` | 打包组件包（生产模式） |
| `npm run pack:dev` | 打包组件包（开发模式） |
| `npm run clean` | 清理构建产物 |