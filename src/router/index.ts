import {createRouter, createWebHashHistory} from 'vue-router';
import Home from '../views/home.vue';
import PromiseTest from '../views/promiseTest.vue';
import UseMap from '../views/useMap.vue';
import UseRefV3 from '../views/useRef-v3.vue';
import useRefOrReactive from '../views/2024_06_25.vue';
import useProxy from '../views/useProxy.vue';

const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        {
            path: '/',
            name: 'home',
            component: Home,
        },
        {
            path: '/promiseTest',
            name: 'Promise的使用',
            component: PromiseTest,
        },
        {
            path: '/useMap',
            name: '.map()',
            component: UseMap,
        },
        {
            path: '/useRef-v3',
            name: 'vue3中使用ref',
            component: UseRefV3,
        },
        {
            path: '/2024_06_25',
            name: 'ref双向绑定',
            component: useRefOrReactive,
        },
        {
            path: '/useProxy',
            name: 'proxy',
            component: useProxy,
        },
    ],
});

export default router;
