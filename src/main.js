import componentsConfig from '../config/components.config.js';
import appConfig from '../config/app.config.js';
import { VERSION as SP_API_VERSION } from '@sun-panel/micro-app';

const isDev = import.meta.env.DEV || import.meta.env.MODE === 'development';
const getMicroAppId = (config, isDevelopment) => {
  return isDevelopment ? `${config.microAppId}-dev` : config.microAppId;
};

const microAppPackage = {
  appConfig: {
    ...appConfig,
    apiVersion: SP_API_VERSION,
    microAppId: getMicroAppId(appConfig, isDev),
    dev: isDev,
  },
  components: componentsConfig,
};

export default microAppPackage;