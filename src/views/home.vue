<script setup lang="ts">
onMounted(() => {
    getMenu();
});
// useRouter一定要放在setup方法内的顶层，否则作用域改变useRouter()执行返回的是undefined
const router = useRouter();
const routeArray = ref<any>([]);
const containerRef = ref();
function getMenu() {
    /**
     * 如果在这里使用，router是undefined
     * const router = useRouter();
     */
    let routes = router.options.routes;
    routeArray.value = routes.map((item: any) => {
        const width = containerRef.value.offsetWidth;
        const height = containerRef.value.offsetHeight;
        const size = 50;
        let left = Math.floor(Math.random() * (width - size));
        let top = Math.floor(Math.random() * (height - size));
        item['top'] = top;
        item['left'] = left;
        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);
        item['color'] = 'rgb(' + r + ',' + g + ',' + b + ')';
        return item;
    });
}
function changeRouter(path: string) {
    router.push({path: path});
}
</script>

<template>
    <div class="home" ref="containerRef">
        <div
            class="button"
            @click="changeRouter(item.path)"
            v-for="(item, index) in routeArray"
            :style="{left: item.left + 'px', top: item.top + 'px', backgroundColor: item.color}"
        >
            {{ item.name }}
        </div>
    </div>
</template>

<style lang="scss">
.home {
    width: 1000px;
    height: 800px;
    .button {
        position: relative;
        padding: 4px 10px;
        border: 1px solid #e4e4e4;
        border-radius: 5px;
        cursor: pointer;
        width: fit-content;
        margin: 5px 10px;
        color: #fff;
    }
}
</style>
