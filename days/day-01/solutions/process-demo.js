console.log('HOME', process.env.HOME);
console.log('PATH', process.env.PATH);

`node  process-demo.js  --name=Node  --version=20
 │          │               │            │
 │          │               │            └─ 第 2 个自定义参数
 │          │               └────────────── 第 1 个自定义参数
 │          └────────────────────────────── 要执行的脚本文件
 └───────────────────────────────────────── Node.js 运行时程序`
console.log('argv:', process.argv);

process.stdout.write('请输入你的名字：');
process.stdin.once('data', (data) => {
    console.log(`你好， ${data.toString().trim()}!`);
    process.exit(0); // 退出程序，0 表示正常退出
});

process.on('exit', (code) => {
    console.log(`进程即将退出，退出码：${code}`);
});