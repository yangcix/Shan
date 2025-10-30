<script setup lang="ts">
// 声明ref
const refBox = ref();
const refList = ref();
const num = ref<number>(0);
// const state = reactive({
//     refList: [] as Array<any>,
// });

const state = ref<Array<any>>([]);
const setRef = (el: any) => {
    state.value.push(el);
};
onMounted(() => {});
function changeBackground() {
    refBox.value.style = 'background-color: #1e80ff';
}

function changeOddColor() {
    refList.value.children[num.value].style = 'background-color: #fbc219';
    if (num.value + 2 < 9) {
        num.value += 2;
    }
}
function changeItemColor(index: number) {
    state.value[index].style = 'background-color: #5b89fe';
}
</script>

<template>
    <div class="box" @click="changeBackground" ref="refBox"></div>
    <div class="list" ref="refList">
        <div class="item" v-for="(item, index) in 9" :key="index">{{ item }}</div>
        <div class="button" @click="changeOddColor">点击我改变单数块背景色</div>
    </div>
    <div class="list">
        <div class="item" v-for="(item, index) in 9" :key="index" :ref="setRef" @click="changeItemColor(index)">
            点击我就改变颜色
        </div>
    </div>
</template>

<style lang="scss">
.box {
    width: 100px;
    height: 100px;
    background-color: beige;
}
.list {
    .item {
        width: 200px;
        height: 40px;
        background-color: darkgreen;
        text-align: center;
        color: #fff;
        line-height: 40px;
        cursor: pointer;
    }
    .button {
        width: 200px;
        height: 40px;
        text-align: center;
        line-height: 40px;
        margin-top: 20px;
        background-color: dodgerblue;
        color: #fff;
        cursor: pointer;
        // 双击时不选中文字，避免快速点击被认为是双击
        user-select: none;
    }
}
</style>
