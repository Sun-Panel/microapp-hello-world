#!/usr/bin/env node

/**
 * 微应用模板更新脚本
 *
 * 用于将 microapp-hello-world 模板的最新代码同步到衍生项目
 * 支持跨平台：Windows、macOS、Linux
 *
 * 使用方法（在衍生项目根目录）：
 *   npm run update          交互模式：展示 diff，确认后更新
 *   npm run update:force    强制模式：直接覆盖
 *
 * 高级用法：
 *   node scripts/update-template.mjs --help    查看帮助
 *   node scripts/update-template.mjs --local   使用本地模板
 *   node scripts/update-template.mjs -f        强制覆盖
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync, cpSync, rmSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';
import { tmpdir } from 'os';
import { createInterface } from 'readline';

// ==================== 常量 ====================

const SCRIPT_DIR = new URL('.', import.meta.url).pathname;
const TEMPLATE_DIR = join(SCRIPT_DIR, '..');
const TEMPLATE_FILES_PATH = join(SCRIPT_DIR, 'template-files.json');

// ==================== 颜色输出 ====================

const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m',
  bold: '\x1b[1m',
};

function log(color, msg) {
  console.log(`${color}${msg}${colors.reset}`);
}

function logSuccess(msg) { log(colors.green, `  ✅ ${msg}`); }
function logError(msg)   { log(colors.red,   `  ❌ ${msg}`); }
function logInfo(msg)    { log(colors.cyan,  `  ℹ️  ${msg}`); }
function logWarning(msg) { log(colors.yellow, `  ⚠️  ${msg}`); }
function logStep(msg)    { log(colors.bold,  `\n🔧 ${msg}`); }

// ==================== 帮助信息 ====================

function showHelp() {
  const help = `
${colors.bold}微应用模板更新工具${colors.reset}
  将 microapp-hello-world 模板的构建代码同步到衍生项目

${colors.bold}用法:${colors.reset}
  npm run update            交互模式（展示 diff，确认后更新）
  npm run update:force      强制模式（直接覆盖）

  node scripts/update-template.mjs [选项]

${colors.bold}选项:${colors.reset}
  -h, --help        显示此帮助信息
  -f, --force       强制覆盖，跳过 diff 展示和确认提示
  --local           使用本地模板目录（不从 GitHub 拉取）

${colors.bold}示例:${colors.reset}
  ${colors.cyan}# 在衍生项目根目录执行${colors.reset}
  npm run update
  npm run update:force

  ${colors.cyan}# 从模板项目更新另一个项目（本地模式）${colors.reset}
  node scripts/update-template.mjs /path/to/derived-project --local --force

${colors.bold}同步的文件:${colors.reset}
  vite.config.js, build/build.js, build/pack.js,
  build/generators/*.js, eslint.config.js, package.json,
  jsconfig.json, scripts/update-template.mjs, scripts/template-files.json

${colors.bold}不会更新的文件:${colors.reset}
  src/**, config/**, app.json, public/**, locales/**, dist/**
`;
  console.log(help);
}

// ==================== 参数解析 ====================

function parseArgs() {
  const rawArgs = process.argv.slice(2);

  const flags = {
    help: false,
    force: false,
    local: false,
  };
  let targetDir = null;

  for (const arg of rawArgs) {
    switch (arg) {
      case '-h':
      case '--help':
        flags.help = true;
        break;
      case '-f':
      case '--force':
        flags.force = true;
        break;
      case '--local':
        flags.local = true;
        break;
      default:
        if (!arg.startsWith('-')) {
          targetDir = arg;
        }
        break;
    }
  }

  return {
    flags,
    targetDir: targetDir || process.cwd(),
  };
}

// ==================== 交互确认 ====================

function askConfirm(question) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(`${colors.yellow}  ❓ ${question} (y/N): ${colors.reset}`, (answer) => {
      rl.close();
      resolve(answer.trim().toLowerCase() === 'y');
    });
  });
}

// ==================== Diff 对比 ====================

function computeDiff(sourcePath, targetPath) {
  const sourceContent = readFileSync(sourcePath, 'utf-8').split('\n');
  const targetContent = existsSync(targetPath)
    ? readFileSync(targetPath, 'utf-8').split('\n')
    : [];

  const diffs = [];
  const maxLines = Math.max(sourceContent.length, targetContent.length);

  for (let i = 0; i < maxLines; i++) {
    const srcLine = sourceContent[i];
    const tgtLine = targetContent[i];

    if (srcLine === tgtLine) continue;

    if (tgtLine !== undefined) {
      diffs.push({ type: 'removed', line: i + 1, content: tgtLine });
    }
    if (srcLine !== undefined) {
      diffs.push({ type: 'added', line: i + 1, content: srcLine });
    }
  }

  return diffs;
}

function showDiff(filePath, diffs) {
  log(colors.bold, `  📄 ${filePath}`);
  for (const d of diffs) {
    const prefix = d.type === 'added' ? '+' : '-';
    const color = d.type === 'added' ? colors.green : colors.red;
    const lineNum = String(d.line).padStart(4);
    process.stdout.write(`${color}  │ ${prefix} ${lineNum} | ${d.content}${colors.reset}\n`);
  }
}

// ==================== 主函数 ====================

async function main() {
  const { flags, targetDir } = parseArgs();

  if (flags.help) {
    showHelp();
    process.exit(0);
  }

  // 读取文件清单
  if (!existsSync(TEMPLATE_FILES_PATH)) {
    logError('找不到 template-files.json 文件');
    process.exit(1);
  }

  let templateFiles;
  try {
    templateFiles = JSON.parse(readFileSync(TEMPLATE_FILES_PATH, 'utf-8'));
  } catch (error) {
    logError(`解析 template-files.json 失败: ${error.message}`);
    process.exit(1);
  }

  // 从配置中读取仓库信息
  const repoConfig = templateFiles.repo || {};
  const REPO_URL = repoConfig.url || 'https://github.com/Sun-Panel/microapp-hello-world.git';
  const REPO_BRANCH = repoConfig.branch || 'main';

  logInfo('微应用模板更新工具');
  logInfo(`更新模式: ${flags.local ? '本地模式' : 'GitHub 模式'}`);
  logInfo(`执行模式: ${flags.force ? '强制覆盖' : '交互模式（展示 diff）'}`);
  logInfo(`目标目录: ${targetDir}`);

  if (!existsSync(targetDir)) {
    logError(`目标目录不存在: ${targetDir}`);
    process.exit(1);
  }

  // ---- 第 1 步：获取模板源码 ----
  let sourceDir;
  let tempDir = null;

  if (flags.local) {
    logStep('1. 使用本地模板目录');
    sourceDir = TEMPLATE_DIR;
    logInfo(`本地模板: ${sourceDir}`);
  } else {
    logStep('1. 从 GitHub 拉取模板最新代码');

    try {
      execSync('git --version', { stdio: 'ignore' });
    } catch {
      logError('未找到 git 命令，请先安装 git');
      process.exit(1);
    }

    tempDir = join(tmpdir(), `microapp-template-update-${Date.now()}`);
    mkdirSync(tempDir, { recursive: true });

    logInfo(`仓库: ${REPO_URL}`);
    logInfo(`分支: ${REPO_BRANCH}`);

    try {
      logInfo('正在克隆仓库...');
      execSync(`git clone --depth 1 --branch ${REPO_BRANCH} ${REPO_URL} ${tempDir}`, {
        stdio: 'pipe',
      });

      const gitDir = join(tempDir, '.git');
      if (existsSync(gitDir)) {
        rmSync(gitDir, { recursive: true, force: true });
      }

      sourceDir = tempDir;
      logSuccess('成功拉取模板最新代码');
    } catch (cloneError) {
      logError(`克隆仓库失败: ${cloneError.message}`);
      logInfo('可能原因：网络连接问题 / 仓库不存在 / 无访问权限');
      process.exit(1);
    }
  }

  // ---- 第 2 步：逐文件对比，展示 diff ----
  const filesToSync = [];

  for (const fileInfo of templateFiles.files) {
    const sourcePath = join(sourceDir, fileInfo.path);
    const targetPath = join(targetDir, fileInfo.path);

    if (!existsSync(sourcePath)) {
      continue;
    }

    // package.json 使用合并策略，总是需要更新
    if (fileInfo.path === 'package.json' && fileInfo.mergeStrategy === 'shallow') {
      filesToSync.push({ fileInfo, sourcePath, targetPath, diffs: [] });
      continue;
    }

    // 计算 diff
    const diffs = computeDiff(sourcePath, targetPath);
    if (diffs.length > 0) {
      filesToSync.push({ fileInfo, sourcePath, targetPath, diffs });
    }
  }

  if (filesToSync.length === 0) {
    logStep('结果');
    logInfo('所有文件已是最新版本，无需更新');
    return;
  }

  // 非强制模式：展示 diff
  if (!flags.force) {
    logStep('2. 变更预览');

    const changedFiles = filesToSync.filter(f => f.diffs.length > 0);
    const newMerges = filesToSync.filter(f => f.diffs.length === 0);

    if (changedFiles.length > 0) {
      logInfo(`以下 ${changedFiles.length} 个文件有变更：\n`);
      for (const { fileInfo, diffs } of changedFiles) {
        showDiff(fileInfo.path, diffs);
        console.log();
      }
    }

    if (newMerges.length > 0) {
      logInfo(`以下 ${newMerges.length} 个文件将执行合并策略（保留项目特有配置）：`);
      for (const { fileInfo } of newMerges) {
        logInfo(`  - ${fileInfo.path}`);
      }
      console.log();
    }

    const confirmed = await askConfirm(
      `确认更新以上 ${filesToSync.length} 个文件？`
    );

    if (!confirmed) {
      logInfo('已取消更新');
      return;
    }
  } else {
    logStep('2. 强制更新');
    logInfo(`将更新 ${filesToSync.length} 个文件（跳过 diff 展示）`);
  }

  // ---- 第 3 步：执行更新 ----
  logStep('3. 执行更新');

  let updatedCount = 0;
  let errorCount = 0;

  for (const { fileInfo, sourcePath, targetPath } of filesToSync) {
    const targetDirPath = join(targetDir, fileInfo.path, '..');
    if (!existsSync(targetDirPath)) {
      mkdirSync(targetDirPath, { recursive: true });
    }

    // package.json 合并策略
    if (fileInfo.path === 'package.json' && fileInfo.mergeStrategy === 'shallow') {
      try {
        const sourceContent = JSON.parse(readFileSync(sourcePath, 'utf-8'));
        let targetContent = {};

        if (existsSync(targetPath)) {
          targetContent = JSON.parse(readFileSync(targetPath, 'utf-8'));
        }

        const preservedFields = fileInfo.skipFields || [];

        // 合并依赖
        if (sourceContent.devDependencies) {
          targetContent.devDependencies = {
            ...targetContent.devDependencies,
            ...sourceContent.devDependencies,
          };
        }
        if (sourceContent.dependencies) {
          targetContent.dependencies = {
            ...targetContent.dependencies,
            ...sourceContent.dependencies,
          };
        }

        // 合并 scripts（模板新增的脚本会添加进来，衍生项目自有的脚本保留）
        if (sourceContent.scripts) {
          targetContent.scripts = {
            ...targetContent.scripts,
            ...sourceContent.scripts,
          };
        }

        // 更新其他字段（跳过保留字段）
        for (const [key, value] of Object.entries(sourceContent)) {
          if (!preservedFields.includes(key)) {
            targetContent[key] = value;
          }
        }

        writeFileSync(targetPath, JSON.stringify(targetContent, null, 2), 'utf-8');
        logSuccess(`${fileInfo.path}（合并策略）`);
        updatedCount++;
      } catch (error) {
        logError(`${fileInfo.path} 更新失败: ${error.message}`);
        errorCount++;
      }
      continue;
    }

    // 普通文件直接覆盖
    try {
      cpSync(sourcePath, targetPath, { force: true });
      logSuccess(fileInfo.path);
      updatedCount++;
    } catch (error) {
      logError(`${fileInfo.path} 更新失败: ${error.message}`);
      errorCount++;
    }
  }

  // ---- 第 4 步：报告 ----
  logStep('4. 完成');

  logInfo(`成功: ${updatedCount} 个文件 | 失败: ${errorCount} 个文件`);

  if (errorCount > 0) {
    logWarning('部分文件更新失败，请检查错误信息');
  }

  if (updatedCount > 0) {
    logSuccess('模板更新完成！');
    logInfo('建议操作:');
    logInfo('  1. 运行 npm install 安装新依赖（如有）');
    logInfo('  2. 运行 npm run dev 测试功能');
  }

  // 清理临时目录
  if (tempDir && existsSync(tempDir)) {
    try {
      rmSync(tempDir, { recursive: true, force: true });
    } catch {
      // 忽略清理错误
    }
  }
}

// 运行
main().catch(error => {
  logError(`程序异常: ${error.message}`);
  process.exit(1);
});
