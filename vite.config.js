import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {faviconUrl} from './src/data/cloudinary.js';
import vercel from './vercel.json';

export default defineConfig({
    plugins: [
        react(),
        {
            name: 'cloudinary-favicon',
            transformIndexHtml: {
                order: 'pre',
                handler: html => html.replace('%CLOUDINARY_FAVICON%', faviconUrl)
            }
        }
    ],
    server: {port: 5173},
    preview: {
        headers: Object.fromEntries(vercel.headers[0].headers.map(({key, value}) => [key, value]))
    }
});
