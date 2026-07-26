import { defineConfig } from 'vite';
import eslintPlugin from 'vite-plugin-eslint';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';
import { compileLocales } from './build/generators/locales-generator.js';

const isDev = process.env.NODE_ENV === 'development';

/**
 * 开发模式下将 locales/*.js 文件作为 JSON 提供服务
 * 这样 host 平台可以通过 /locales/zh-CN.json 访问翻译文件
 */
function localesJsonPlugin() {
  return {
    name: 'locales-json',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.startsWith('/locales/') && req.url.endsWith('.json')) {
          const locale = req.url.replace('/locales/', '').replace('.json', '');
          const jsFile = join(process.cwd(), 'locales', `${locale}.js`);
          if (existsSync(jsFile)) {
            try {
              const content = readFileSync(jsFile, 'utf-8');
              // 移除 export default、注释，并解析对象
              const cleanContent = content
                .replace(/export\s+default\s+/, '')
                .replace(/\/\/[^\n]*/g, '')  // 移除单行注释
                .replace(/\/\*[\s\S]*?\*\//g, '')  // 移除多行注释
                .replace(/;$/, '')
                .trim();
              // 使用 Function 构造函数解析（避免直接 eval）
              const translations = new Function('return ' + cleanContent)();
              const json = JSON.stringify(translations);
              res.setHeader('Content-Type', 'application/json');
              res.setHeader('Access-Control-Allow-Origin', '*');
              res.end(json);
              return;
            } catch (e) {
              console.warn(`[locales-json] Failed to serve ${locale}.json:`, e.message);
            }
          }
        }
        next();
      });
    }
  };
}

function stripCommentsPlugin() {
  return {
    name: 'strip-comments',
    enforce: 'post',
    closeBundle() {
      const distDir = join(process.cwd(), 'dist');
      const mainFile = join(distDir, 'main.js');
      try {
        let content = readFileSync(mainFile, 'utf-8');
        // 移除多行注释（/** ... */ 和 /* ... */）
        content = content.replace(/\/\*\*[\s\S]*?\*\//g, '');
        content = content.replace(/\/\*[\s\S]*?\*\//g, '');
        // 移除单行注释（// ...），保留行尾换行
        content = content.replace(/\/\/[^\n]*/g, '');
        // 移除空行（换行之间的空白内容）
        content = content.replace(/\n\s*\n/g, '\n');
        // 压缩连续换行（2个以上压缩为1个）
        content = content.replace(/\n{2,}/g, '\n');
        // 将换行符后跟随的空白压缩为一个空格（对象/数组/函数内部换行）
        content = content.replace(/\n\s*/g, ' ');
        // 压缩多个连续空格为一个
        content = content.replace(/  +/g, ' ');
        writeFileSync(mainFile, content, 'utf-8');
        console.log('All comments stripped from main.js');
      } catch (e) {
        console.warn('Failed to strip comments:', e.message);
      }
    }
  };
}

function localesGeneratorPlugin() {
  return {
    name: 'locales-generator',
    enforce: 'post',
    closeBundle() {
      compileLocales();
      console.log('Locales compiled successfully');
    }
  };
}

export default defineConfig(async () => {
  if (!isDev) {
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
          reject(new Error(`Build script exited with code: ${code}`));
        }
      });
    });
  }

  return {
    root: '.',
    publicDir: 'public',
    plugins: isDev ? [eslintPlugin(), localesJsonPlugin()] : [stripCommentsPlugin(), localesGeneratorPlugin()],

    server: {
      host: '0.0.0.0',
      port: 3000,
      open: true,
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
      sourcemap: false,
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
        },
        external: (id) => {
          // 排除根目录 locales 目录下的语言文件（dev 模式通过动态 import 加载）
          if (id.includes('/locales/') || id.includes('\\locales\\')) {
            return true;
          }
          return false;
        }
      },
      esbuild: {
        drop: ['console', 'debugger'],
        pure: ['console.log', 'console.warn', 'console.error'],
        minifyIdentifiers: true,
        minifySyntax: true,
        minifyWhitespace: true,
        legalComments: 'none',
      },
    },

    optimizeDeps: {
      exclude: []
    }
  };
});
