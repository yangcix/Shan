<!-- 无效代码 -->
<!-- <script setup>
import {reactive, ref} from 'vue';
const checkedValues = reactive([]);
</script>

<template>
    <input type="checkbox" v-model="checkedValues" id="checkbox_1" value="1" /><label for="checkbox_1">checkbox1</label>
    <input type="checkbox" v-model="checkedValues" id="checkbox_2" value="2" /><label for="checkbox_2">checkbox1</label>
    <input type="checkbox" v-model="checkedValues" id="checkbox_3" value="3" /><label for="checkbox_3">checkbox1</label>

    <div style="margin-top: 10px">checkedValues : {{ checkedValues }}</div>
</template> -->

<!-- 使用reactive实现双向绑定 -->
<script setup>
import {reactive, ref} from 'vue';
const checkedValues = reactive({
    arr: [],
});
</script>

<template>
    <input type="checkbox" v-model="checkedValues.arr" id="checkbox_1" value="1" /><label for="checkbox_1"
        >checkbox1</label
    >
    <input type="checkbox" v-model="checkedValues.arr" id="checkbox_2" value="2" /><label for="checkbox_2"
        >checkbox1</label
    >
    <input type="checkbox" v-model="checkedValues.arr" id="checkbox_3" value="3" /><label for="checkbox_3"
        >checkbox1</label
    >
    <div style="margin-top: 10px">checkedValues : {{ checkedValues }}</div>
</template>

<!-- 使用ref双向绑定 -->
<!-- <script setup>
import {reactive, ref} from 'vue';
const checkedValues = ref([]);
</script>

<template>
    <input type="checkbox" v-model="checkedValues" id="checkbox_1" value="1" /><label for="checkbox_1">checkbox1</label>
    <input type="checkbox" v-model="checkedValues" id="checkbox_2" value="2" /><label for="checkbox_2">checkbox1</label>
    <input type="checkbox" v-model="checkedValues" id="checkbox_3" value="3" /><label for="checkbox_3">checkbox1</label>

    <div style="margin-top: 10px">checkedValues : {{ checkedValues }}</div>
</template> -->
