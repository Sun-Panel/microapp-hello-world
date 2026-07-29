/**
 * Vite 配置文件
 */

import { defineConfig } from 'vite';
import eslintPlugin from 'vite-plugin-eslint';
import { resolve } from 'path';
import { existsSync } from 'fs';

/**
 * 判断是否为开发环境
 */
const isDev = process.env.NODE_ENV === 'development';

/**
 * locales JSON 代理插件
 * 开发模式下，将 /locales/xx.json 请求代理到 locales/xx.js 源文件
 * 这样浏览器可以直接访问 JSON 语言文件
 */
function localesJsonProxy() {
  return {
    name: 'locales-json-proxy',
    configureServer(server) {
      server.middlewares.use('/locales', async (req, res, next) => {
        const url = req.url;
        // 只拦截 .json 请求
        if (!url || !url.endsWith('.json')) {
          return next();
        }

        // 从 URL 提取语言代码，如 /locales/zh-CN.json -> zh-CN
        const locale = url.replace(/^\//, '').replace('.json', '');
        const jsPath = resolve(process.cwd(), 'locales', `${locale}.js`);

        // 文件不存在时交给下一个中间件（返回 404 或 SPA fallback）
        if (!existsSync(jsPath)) {
          return next();
        }

        try {
          const mod = await server.ssrLoadModule(`/locales/${locale}.js`);
          const data = mod.default || mod;

          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.end(JSON.stringify(data, null, 2));
        } catch (error) {
          console.error(`[locales-json-proxy] Failed to load ${locale}.js:`, error.message);
          next();
        }
      });
    }
  };
}

/**
 * Vite 配置
 */
export default defineConfig(async () => {
  // 构建前钩子 - 生成配置文件
  if (!isDev) {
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

  return {
    root: '.',
    publicDir: 'public',
    plugins: isDev ? [eslintPlugin(), localesJsonProxy()] : [],

    server: {
      host: '0.0.0.0',
      port: 3000,
      open: true,
      // 允许所有域名跨域访问
      cors: {
        origin: '*',
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
        credentials: true,
      },
    },

    build: {
      outDir: 'dist',
      emptyOutDir: true,
      minify: 'esbuild',
      sourcemap: isDev,
      lib: {
        entry: 'src/main.js',
        name: 'MicroApp',
        formats: ['es'],
        fileName: () => 'main.js'
      },
      rollupOptions: {
        output: {
          assetFileNames: 'assets/[name].[hash][extname]',
          chunkFileNames: 'assets/[name].[hash].js',
        }
      }
    },

    optimizeDeps: {
      exclude: []
    }
  };
});
