export function getAssetPath(relativePath, staticPath) {
  const cleanPath = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  const isDev = import.meta.env.DEV;
  if (isDev) {
    const baseUrl = import.meta.url;
    const assetUrl = new URL(`/${cleanPath}`, baseUrl).href;
    return assetUrl;
  } else {
    const prefix = staticPath.endsWith('/') ? staticPath : `${staticPath}/`;
    const assetUrl = `${prefix}${cleanPath}`;
    return assetUrl;
  }
}
