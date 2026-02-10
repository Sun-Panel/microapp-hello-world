#!/usr/bin/env node

/**
 * Sun Panel 微应用创建工具
 * 使用方式: node create-app.js <app-name>
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import readline from 'readline';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 模板目录
const TEMPLATE_DIR = path.join(__dirname, 'sun-panel-microapp-template');

// 终端工具
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const question = (prompt) => {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
};

// 创建目录（递归）
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// 复制文件或目录
function copyRecursive(src, dest) {
  const stat = fs.statSync(src);

  if (stat.isDirectory()) {
    ensureDir(dest);
    const items = fs.readdirSync(src);
    items.forEach(item => {
      const srcPath = path.join(src, item);
      const destPath = path.join(dest, item);
      copyRecursive(srcPath, destPath);
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

// 替换模板变量
function replaceTemplate(content, variables) {
  let result = content;
  for (const [key, value] of Object.entries(variables)) {
    const regex = new RegExp(`{{${key}}}`, 'g');
    result = result.replace(regex, value);
  }
  return result;
}

// 主函数
async function main() {
  console.log('\n🚀 Sun Panel 微应用创建工具\n');

  // 获取应用名称
  const appName = process.argv[2];
  if (!appName) {
    console.error('❌ 请提供应用名称');
    console.log('   使用方式: node create-app.js <app-name>');
    console.log('   示例: node create-app.js my-microapp\n');
    process.exit(1);
  }

  // 检查目标目录是否存在
  const targetDir = path.join(__dirname, appName);
  if (fs.existsSync(targetDir)) {
    const answer = await question(`⚠️  目录 "${appName}" 已存在，是否继续？(y/N): `);
    if (answer.toLowerCase() !== 'y') {
      console.log('❌ 操作已取消\n');
      rl.close();
      process.exit(1);
    }
  }

  // 收集项目信息
  console.log('📝 请输入项目信息（直接回车使用默认值）：\n');

  const appId = await question(`应用 ID (默认: ${appName}): `) || appName;
  const appNameDisplay = await question('应用名称 (默认: 我的微应用): ') || '我的微应用';
  const appVersion = await question('版本号 (默认: 1.0.0): ') || '1.0.0';
  const appDesc = await question('应用描述 (默认: Sun Panel 微应用): ') || 'Sun Panel 微应用';

  // 准备模板变量
  const variables = {
    APP_NAME: appName,
    APP_ID: appId,
    APP_NAME_DISPLAY: appNameDisplay,
    APP_VERSION: appVersion,
    APP_DESCRIPTION: appDesc
  };

  console.log('\n📦 正在创建项目...');

  // 检查模板是否存在
  if (!fs.existsSync(TEMPLATE_DIR)) {
    console.error('❌ 模板目录不存在:', TEMPLATE_DIR);
    console.log('   请先运行 ./create-template.sh 创建模板\n');
    rl.close();
    process.exit(1);
  }

  // 创建项目目录
  ensureDir(targetDir);

  // 复制模板文件
  console.log('📁 复制模板文件...');
  copyRecursive(TEMPLATE_DIR, targetDir);

  // 处理需要替换变量的文件
  console.log('🔧 配置项目文件...');

  const filesToProcess = [
    path.join(targetDir, 'package.json'),
    path.join(targetDir, 'config', 'app.config.js'),
    path.join(targetDir, 'README.md')
  ];

  for (const filePath of filesToProcess) {
    if (fs.existsSync(filePath)) {
      let content = fs.readFileSync(filePath, 'utf-8');
      content = replaceTemplate(content, variables);
      fs.writeFileSync(filePath, content);
    }
  }

  console.log('\n✅ 项目创建完成！\n');

  // 显示后续步骤
  console.log('📂 项目位置:', targetDir);
  console.log('');
  console.log('🚀 下一步操作：');
  console.log('');
  console.log('  1. 进入项目目录：');
  console.log(`     cd ${appName}`);
  console.log('');
  console.log('  2. 安装依赖：');
  console.log('     npm install');
  console.log('');
  console.log('  3. 启动开发服务器：');
  console.log('     npm run dev');
  console.log('');
  console.log('  4. 打包项目：');
  console.log('     npm run pack');
  console.log('');
  console.log('📖 更多信息请查看 README.md\n');

  rl.close();
}

// 运行主函数
main().catch(error => {
  console.error('❌ 创建失败:', error.message);
  rl.close();
  process.exit(1);
});
