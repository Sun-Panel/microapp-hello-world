/**
 * Build script
 * Generate configuration files and component registration info
 */

import { generateAppJson } from './generators/app-json.js';
import { compileLocales } from './generators/locales-generator.js';

console.log('\n🚀 Building...\n');

// Compile locales
compileLocales();

// Generate app.json
generateAppJson();

console.log('\n✅ Build completed!\n');
