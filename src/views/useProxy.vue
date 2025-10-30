<!-- 设置多个拦截操作 -->
<!-- <script setup>
var handler = {
    get: function (target, name) {
        if (name === 'prototype') {
            return Object.prototype;
        }
        return 'Hello, ' + name;
    },

    apply: function (target, thisBinding, args) {
        return args[0];
    },

    construct: function (target, args) {
        return {value: args[1]};
    },
};

var fproxy = new Proxy(function (x, y) {
    return x + y;
}, handler);
var target = {
    age: 18,
};
var proxy = new Proxy(target, handler);

fproxy(1, 2); // 1
new fproxy(1, 2); // {value: 2}
fproxy.prototype === Object.prototype; // true
fproxy.foo === 'Hello, foo'; // true
</script> -->

<!-- receiver -->
<!-- <script setup>
let target = {name: 'yyy'};
let handler = {
    get: (target, property, receiver) => {
        // console.log(receiver);
        return receiver;
    },
};
let proxy = new Proxy(target, handler);
proxy.age; // Proxy(object) { name: 'yyy'};

let child = Object.create(proxy);
// child.age; //{}
console.log(child.age);
</script> -->

<!-- this指向 -->
<script setup>
// const target = new Date();
// const handler = {};
// const proxy = new Proxy(target, handler);

// proxy.getDate();
// 报错：TypeError: this is not a Date object.

const target = new Date();
const handler = {
    get: (target, prop) => {
        if (prop === 'getDate') {
            return target.getDate.bind(target);
        }
        return Reflect.get(target, prop);
    },
};
/**
 * 代理对象
 */
const proxy = new Proxy(target, handler);
</script>
