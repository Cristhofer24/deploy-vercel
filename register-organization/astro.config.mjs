// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';


import react from '@astrojs/react';
import node from '@astrojs/node';


// https://astro.build/config
export default defineConfig({
    integrations: [tailwind(), react()],
    output: 'server', 
    adapter: node({
        mode: 'standalone' 
    }),
    vite: {
        envPrefix: ['PUBLIC_'], 
        build: {
            rollupOptions: {
                output: {
                    manualChunks: {
                        vendor: ['react', 'react-dom'],
                        utils: ['@astrojs/react']
                    }
                }
            }
        }
    },
    server: {
        host: '0.0.0.0', 
        port: Number(process.env.PORT) || 4324
    },
    build: {
        inlineStylesheets: 'auto' 
    }
});