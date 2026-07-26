import { I18nResolver } from './resolver.js';

const isDev = import.meta.env.DEV;

class MicroAppI18n {
  constructor() {
    this.resolver = null;
    this.currentLocale = 'zh-CN';
    this.translations = {};
    this.staticPath = '';
    this.initialized = false;
  }

  async init(locale = 'zh-CN', staticPath = '') {
    this.currentLocale = locale;
    this.staticPath = staticPath;

    // 尝试加载翻译，但不阻塞初始化
    try {
      await this.loadTranslations();
    } catch (error) {
      console.warn('[MicroAppI18n] Failed to load translations:', error.message);
      // 继续初始化，使用空翻译
    }

    this.resolver = new I18nResolver(this.translations, this.currentLocale);
    this.initialized = true;
    if (isDev) {
      console.log(`[MicroAppI18n] Initialized with locale: ${locale} (dev mode, import from local source)`);
    } else {
      console.log(`[MicroAppI18n] Initialized with locale: ${locale} (prod mode, from ${staticPath || 'local'}/locales/)`);
    }
  }

  /**
   * 构建语言文件的完整路径
   */
  getLocalePath(locale) {
    if (isDev) {
      return null; // dev 模式不使用路径，直接 import
    }
    // 如果没有 staticPath，返回 null
    if (!this.staticPath) {
      return null;
    }
    const cleanPath = this.staticPath.endsWith('/') ? this.staticPath : `${this.staticPath}`;
    return `${cleanPath}/locales/${locale}.json`;
  }

  /**
   * 通过 fetch 从 staticPath 加载语言文件
   */
  async fetchTranslations(locale) {
    // 如果没有 staticPath，直接返回 null
    if (!this.staticPath) {
      return null;
    }

    const url = this.getLocalePath(locale);
    if (!url) return null;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.warn(`[MicroAppI18n] Failed to fetch ${locale} from ${url}:`, error.message);
      return null;
    }
  }

  async loadTranslations() {
    // 如果当前语言已经加载过，直接返回
    if (this.translations[this.currentLocale]) {
      return;
    }

    try {
      if (isDev) {
        // 开发模式：使用 import() 从本地源码加载
        const translationModule = await import(`../../../locales/${this.currentLocale}.js`);
        this.translations[this.currentLocale] = translationModule.default;
      } else {
        // 生产模式：使用 fetch 从 staticPath 加载
        const translations = await this.fetchTranslations(this.currentLocale);
        if (translations) {
          this.translations[this.currentLocale] = translations;
        }
      }
    } catch (error) {
      console.error(`[MicroAppI18n] Failed to load translations for ${this.currentLocale}:`, error);
    }
  }

  t(key, ...args) {
    if (!this.initialized || !this.resolver) {
      return key;
    }
    return this.resolver.getTranslation(key, this.currentLocale, ...args);
  }

  async setLocale(locale) {
    if (this.currentLocale === locale) {
      return;
    }
    this.currentLocale = locale;
    await this.loadTranslations();
    this.resolver = new I18nResolver(this.translations, this.currentLocale);
    if (isDev) {
      console.log(`[MicroAppI18n] Locale changed to: ${locale} (dev mode)`);
    } else {
      console.log(`[MicroAppI18n] Locale changed to: ${locale} (prod mode)`);
    }
  }

  getLocale() {
    return this.currentLocale;
  }

  resolveConfig(config) {
    if (!this.initialized || !this.resolver) {
      return config;
    }
    return this.resolver.resolve(config, this.currentLocale);
  }
}

const i18n = new MicroAppI18n();
export const t = (key, ...args) => i18n.t(key, ...args);
export const setLocale = (locale) => i18n.setLocale(locale);
export const getLocale = () => i18n.getLocale();
export const resolveConfig = (config) => i18n.resolveConfig(config);
export const initI18n = (locale, staticPath) => i18n.init(locale, staticPath);
export default i18n;