import {fileURLToPath, URL} from 'node:url';
import {resolve} from 'path';
import {defineConfig} from 'vite';
import vue from '@vitejs/plugin-vue';
import AutoImport from 'unplugin-auto-import/vite';

const PACKAGE_ROOT = __dirname;
const pathSrc = resolve(PACKAGE_ROOT, 'src');

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        AutoImport({
            // Auto import functions from Vue, e.g. ref, reactive, toRef...
            // 自动导入 Vue 相关函数，如：ref, reactive, toRef 等
            imports: ['vue', 'vue-router', 'vuex'],
            dts: resolve(pathSrc, 'auto-imports.d.ts'),
        }),
    ],
    resolve: {
        alias: {
            '@': pathSrc,
        },
    },
    css: {
        preprocessorOptions: {
            scss: {charset: false},
        },
    },
});
