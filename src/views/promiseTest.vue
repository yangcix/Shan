<script setup lang="ts">
onMounted(() => {
    // runAsync4();
    runAsync5();
    // runAsync6();
});
function runAsync1() {
    return new Promise((resolve, reject) => {
        console.log('runAsync1执行');
        resolve('runAsync1执行');
    });
}
function runAsync2() {
    return new Promise((resolve, reject) => {
        console.log('runAsync2执行');
        resolve('runAsync2执行');
    });
}
function runAsync3() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('runAsync3执行');
            reject('runAsync3执行');
        }, 10000);
    });
}
function runAsync4() {
    runAsync1()
        .then((data) => {
            /**
             * 在js中，如果此处使用到一个未曾定义的变量，不会导致项目在运行时卡住，而是走到catch里面输出错误信息。——“reject ReferenceError: something is not defined”
             * 但是在ts中，你是用未定义的变量，ts在代码上就会标红就会进行提示（可取消注释查看效果）
             */
            // console.log(something);
            console.log('收到的data', data);
        })
        .catch((reason) => {
            console.log('reject', reason);
        });
}
// Promise.all()
// 全部执行完all参数里面的方法之后，在输出执行结果
// 举个栗子：在登录的过程中，需要获取完对应的个性设置、界面数据之后再跳转到首页
function runAsync5() {
    return Promise.all([runAsync1(), runAsync2(), runAsync3()])
        .then((result) => {
            // 得到的是一个数组，all数组方法里面执行resolve的结果
            console.log('Promise.all的输出结果——', result);
        })
        .catch((reason) => {
            console.log('reject', reason);
        });
}
// Promise.race()
// race 赛跑，谁快听谁的
// 谁执行的比较快，就输出对应的执行结果，只一个
// 举个栗子：1进行请求或操作，在十秒内返回结果，操作成功；如果十秒后还未执行成功，那么3开始执行，reject()走进对应的catch输出报错信息
function runAsync6() {
    return Promise.race([runAsync1(), runAsync3()])
        .then((result) => {
            console.log('race的结果——resolve：', result);
        })
        .catch((reason) => {
            console.log('race的结果——reject：', reason);
        });
}
</script>

<template></template>

<style lang="scss"></style>
