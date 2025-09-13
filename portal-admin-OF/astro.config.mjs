import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import node from '@astrojs/node';


export default defineConfig({
    integrations: [tailwind(), react()],
    typescript: {
        strict: true
    },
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
                        vendor: ['react', 'react-dom']
                    }
                }
            }
        }
    },
    server: {
        host: '0.0.0.0', 
        port: Number(process.env.PORT) || 4321
    },
    build: {
        inlineStylesheets: 'auto' 
    }
});