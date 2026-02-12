/**
 * Vite 配置文件
 * 使用 @sun-panel/assist-microapp 提供的配置生成器
 */

import { defineConfig } from 'vite';
import { createViteConfigWithHooks } from '@sun-panel/assist-microapp/vite';
import path from 'path';

/**
 * 判断是否为开发环境
 */
const isDev = process.env.NODE_ENV === 'development';

/**
 * 构建前钩子 - 生成配置文件
 */
async function preBuildHook() {
  console.log('📋 生成配置文件...');
  const { spawn } = await import('child_process');
  await new Promise((resolve, reject) => {
    const buildProcess = spawn('node', ['build/build.js'], {
      cwd: process.cwd(),
      stdio: 'inherit'
    });
    buildProcess.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`构建脚本退出码: ${code}`));
      }
    });
  });
}

/**
 * Vite 配置
 * createViteConfigWithHooks 返回一个异步函数，需要用 defineConfig 包装
 */
export default defineConfig(
  createViteConfigWithHooks({
    preBuildHook,

    // 开发环境解析别名（指向源码）
    resolve: isDev ? {
      // alias: {
      //   '@sun-panel/micro-app': path.resolve(__dirname, '../sun-panel-micro-app/src'),
      // }
    } : {},

    // 用户自定义配置可以在这里覆盖默认配置
    server: {
      host: '0.0.0.0',
      port: 3000,
      open: true,
    }
  })
);

