let result = null;

const calculate = (str, a, b) => {
    if (!str) process.exit(1);
    let x = Number(a);
    let y = Number(b);
    if (isNaN(x) || isNaN(y)) process.exit(1);
    if (!x || !y) process.exit(1);
    switch (str) {
        case 'add':
            result = x + y;
            process.exit(0);
        case 'subtract':
            if (y > x) return result = '减数不能大于被减数';
            result = x - y;
            process.exit(0);
        case 'multiply':
            result = x * y;
            process.exit(0);
        case 'divide':
            if (y === 0) process.exit(1);
            result = x / y
            process.exit(0);
        default:
            process.exit(1);
    }
}

process.on('exit', (code) => {
    console.log('计算结果是', result)
    console.log(`进程即将退出，退出码：${code}`);
});

const argv = process.argv
calculate(argv[2], argv[3], argv[4])