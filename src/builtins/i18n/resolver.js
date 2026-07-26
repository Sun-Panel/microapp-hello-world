export class I18nResolver {
  constructor(translations, defaultLocale = 'zh-CN') {
    this.translations = translations;
    this.defaultLocale = defaultLocale;
  }

  resolve(config, locale) {
    if (typeof config === 'string') {
      return this.resolveString(config, locale);
    }
    if (Array.isArray(config)) {
      return config.map(item => this.resolve(item, locale));
    }
    if (config && typeof config === 'object') {
      const result = {};
      for (const [key, value] of Object.entries(config)) {
        result[key] = this.resolve(value, locale);
      }
      return result;
    }
    return config;
  }

  resolveString(str, locale) {
    if (!str || typeof str !== 'string') {
      return str;
    }
    const regex = /\$t:([A-Z_]+)/g;
    return str.replace(regex, (match, key) => {
      return this.getTranslation(key, locale);
    });
  }

  getTranslation(key, locale, ...args) {
    const locales = this.getLocaleFallback(locale);
    for (const loc of locales) {
      if (this.translations[loc] && this.translations[loc][key] !== undefined) {
        let value = this.translations[loc][key];
        if (args.length > 0) {
          value = this.replacePlaceholders(value, args);
        }
        return value;
      }
    }
    console.warn(`[I18nResolver] Translation not found: ${key} for locale ${locale}`);
    return key;
  }

  getLocaleFallback(locale) {
    const locales = [locale];
    if (locale.includes('-')) {
      const langCode = locale.split('-')[0];
      locales.push(langCode);
    }
    if (!locales.includes(this.defaultLocale)) {
      locales.push(this.defaultLocale);
    }
    return locales;
  }

  replacePlaceholders(str, args) {
    return str.replace(/\$(\d+)\$/g, (match, index) => {
      const i = parseInt(index, 10) - 1;
      return i < args.length ? args[i] : match;
    });
  }
}

export default I18nResolver;