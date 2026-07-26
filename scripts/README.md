# 微应用模板更新工具

用于将 `microapp-hello-world` 模板的构建代码同步到衍生项目。

## 使用方式

### 在衍生项目根目录执行

```bash
npm run update              # 交互模式：展示 diff，确认后更新
npm run update:force        # 强制模式：直接覆盖
npm run update:help         # 显示帮助信息
npm run update:local        # 本地模式：使用本地模板
npm run update:local:force  # 本地模式 + 强制覆盖
```

### 高级参数传递

如果需要传递其他参数（如自定义目标目录），使用 `--` 分隔符：

```bash
npm run update -- /path/to/project           # 更新指定目录
npm run update -- /path/to/project --force   # 更新指定目录（强制）
npm run update -- -h                         # 显示帮助
```

**注意**: npm run 默认会拦截 `-h` 等参数，必须使用 `--` 分隔符才能传递给脚本。

### 直接调用脚本

```bash
node scripts/update-template.mjs [目标目录] [选项]
```

## 参数说明

| 参数 | 说明 |
|------|------|
| `-h`, `--help` | 显示帮助信息 |
| `-f`, `--force` | 强制覆盖，跳过 diff 展示和确认提示 |
| `--local` | 使用本地模板目录（不从 GitHub 拉取） |
| 目标目录 | 要更新的衍生项目目录（默认：当前目录） |

## 同步的文件

- `vite.config.js` - Vite 构建配置
- `build/build.js` - 构建脚本
- `build/pack.js` - 打包脚本
- `build/generators/app-json.js` - app.json 生成器
- `build/generators/locales-generator.js` - 多语言生成器
- `eslint.config.js` - ESLint 配置
- `package.json` - 智能合并（保留项目特有配置）
- `jsconfig.json` - JavaScript 配置
- `scripts/update-template.mjs` - 更新脚本自身
- `scripts/template-files.json` - 文件清单配置

## 不会更新的文件

- `src/**` - 业务代码
- `config/**` - 项目配置
- `app.json` - 小程序配置
- `public/**` - 静态资源
- `locales/**` - 多语言文件
- `dist/**` - 构建产物

## 工作流程

1. **获取模板源码**
   - GitHub 模式：从远程仓库拉取最新代码
   - 本地模式：直接使用本地模板目录

2. **对比文件差异**
   - 计算每个文件的 diff
   - 非强制模式下展示变更预览

3. **执行更新**
   - 普通文件：直接覆盖
   - `package.json`：智能合并（保留项目特有字段）

4. **清理临时文件**
   - GitHub 模式下自动清理临时克隆的仓库

## 首次使用

从模板创建衍生项目后，脚本会自动同步到衍生项目。如果脚本不存在，需要手动添加：

```bash
# 在衍生项目中添加更新脚本
node -e "
const fs = require('fs');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
pkg.scripts = pkg.scripts || {};
pkg.scripts.update = 'node scripts/update-template.mjs';
pkg.scripts['update:force'] = 'node scripts/update-template.mjs --force';
pkg.scripts['update:help'] = 'node scripts/update-template.mjs --help';
pkg.scripts['update:local'] = 'node scripts/update-template.mjs --local';
pkg.scripts['update:local:force'] = 'node scripts/update-template.mjs --local --force';
fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2));
"
```

## 注意事项

1. **网络要求**: GitHub 模式需要网络连接
2. **Git 依赖**: GitHub 模式需要安装 git
3. **权限问题**: 确保有写入权限
4. **备份建议**: 首次使用建议备份重要文件
5. **npm 参数传递**: 使用 `npm run update -- -h` 而不是 `npm run update -h`

## 故障排除

### 问题：npm run update -h 显示 npm 帮助

**原因**: npm 默认会拦截 `-h` 参数

**解决**: 使用 `npm run update -- -h` 或 `npm run update:help`

### 问题：克隆仓库失败

**可能原因**:
- 网络连接问题
- 仓库不存在或无访问权限
- Git 未安装

**解决**:
- 检查网络连接
- 确认仓库地址正确
- 安装 Git: `brew install git` (macOS) 或 `apt install git` (Linux)

### 问题：权限不足

**解决**:
- 确保对目标目录有写入权限
- 使用管理员权限运行（不推荐）

## 示例

### 更新当前项目

```bash
cd my-microapp
npm run update
```

### 强制更新

```bash
cd my-microapp
npm run update:force
```

### 更新指定目录

```bash
cd template-project
node scripts/update-template.mjs ../derived-project --force
```

### 查看帮助

```bash
npm run update:help
```