import path from 'path';
import { defineConfig, loadEnv } from 'vite';


export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [],
      define: {
        // Environment variables should be configured in .env file
        'process.env.API_KEY': JSON.stringify(env.API_KEY || ''),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY || '')
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        rollupOptions: {
          input: {
            main: path.resolve(__dirname, 'index.html'),
            inventoryTypes: path.resolve(__dirname, 'inventory-types.ts'),
            inventoryStore: path.resolve(__dirname, 'inventory-store.ts'),
            inventoryUI: path.resolve(__dirname, 'inventory-ui.ts'),
            inventoryIntegration: path.resolve(__dirname, 'inventory-integration.ts')
          },
          output: {
            entryFileNames: '[name].js',
            chunkFileNames: '[name].js',
            assetFileNames: '[name].[ext]'
          }
        }
      }
    };
});
