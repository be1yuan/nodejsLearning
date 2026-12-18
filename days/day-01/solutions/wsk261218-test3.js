process.stdin.setEncoding('utf8');
let step = 0;
let user = '';

process.stdout.write('请输入你的姓名：');

process.stdin.on('data', (chunk) => {
  const input = chunk.toString().trim();
  if (step === 0) {
    user = input;
    step = 1;
    process.stdout.write('请输入你的年龄：');
  } else {
    console.log(`你好，${user}！你今年 ${input} 岁了。`);
    process.stdin.pause(); // 停止读取，让进程自然退出
  }
});
process.on('exit', (code) => {
    console.log(`程序退出，退出码为 ${code}`);
});