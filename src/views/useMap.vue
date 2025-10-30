<script setup lang="ts">
onMounted(() => {
    commonUsage();
});

function commonUsage() {
    let originalArray = [1, 2, 3, 4, 5];
    // 没用到{}可以不用return
    let doubleArray = originalArray.map((num) => num * 2); // [2, 4, 6, 8, 10]
    console.log(doubleArray);
    let stringArray = ['张三', '李四', 'Sunny'];
    let addStrArray = stringArray.map((str) => {
        //['hello,张三', 'hello,李四', 'hello,Sunny']
        return 'hello,' + str;
    });
    console.log(addStrArray);

    // 当数组是个对象数组，需要的是对象数组的某个属性值
    let objArray = [
        {
            name: 'Sion',
            age: 18,
        },
        {
            name: 'Han',
            age: 18,
        },
        {
            name: 'Leo',
            age: 18,
        },
        {
            name: 'Yai',
            age: 18,
        },
    ];
    let nameArray = objArray.map((item) => item.name); // ['Sion', 'Han', 'Leo', 'Yai']
    console.log(nameArray);

    // 如果元素本身不是数值，那么会变成NaN
    // let strArray = ['张三', '李四', 'Sunny']; // [NaN, NaN, NaN]
    let strArray = ['1', '2', '3', '4'];
    // 字符串数组转为数字数组
    let numArray = strArray.map(Number); // [1, 2, 3, 4]
    console.log(numArray);
    // 数字数组转为字符串数组
    let arr = numArray.map(String); // ['1', '2', '3', '4']
    console.log(arr);
}
</script>

<template></template>

<style lang="scss"></style>
