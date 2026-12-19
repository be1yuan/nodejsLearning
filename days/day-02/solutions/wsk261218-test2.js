const fs = require('fs');
const path = require('path');

// 将路径作为参数输入或者通关cwd获取
const targetDir = process.argv[2] || process.cwd();

//将package.json的路径拼接出来，通常package.jso在根目录
const pkgPath = path.join(targetDir, 'package.json');
console.log('pkgPath', pkgPath);

//1.读取 package.json
// 检查package.json是否存在
if(!fs.existsSync(pkgPath)) {
    console.error(`错误：未找到 ${pkgPath}`);
    process.exit(1);
}

// 读取文件内容
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
console.log('pkg', pkg);

console.log('╔══════════════════════════════════════╗');
console.log('║          依赖分析器 v1.0             ║');
console.log('╚══════════════════════════════════════╝');
console.log();
console.log(`📦 项目: ${pkg.name || '(未命名)'} v${pkg.version || '0.0.0'}`);
console.log();

//2. 列出 dependencies
const deps = pkg.dependencies || {};
const depKeys = Object.keys(deps).sort();

console.log(`🔗 生产依赖 (${depKeys.length}):`);
if (depKeys.length === 0) {
    console.log('没有生成依赖');
} else {
    depKeys.forEach((name) => {
        console.log(` ${name.padEnd(30)} ${deps[name]}`);
    })
}

//3. 列出devDependencies
const devDeps = pkg.devDependencies || {};
const devDepsKeys = Object.keys(devDeps).sort();

console.log(`🔗 开发依赖 (${devDepsKeys.length}):`);
if (devDepsKeys.length === 0) {
    console.log('没有开发依赖');
} else {
    devDepsKeys.forEach(name => {
        console.log(` ${name.padEnd(30)} ${devDeps[name]}`);
    })
}

//4 .检查锁文件
console.log('🔒 锁文件:');
const lockFiles = [
    'package-lock.json',
    'pnpm-lock.yaml',
    'yarn.lock',
];
let foundLock = false;
lockFiles.forEach((file) => {
    const exists = fs.existsSync(path.join(targetDir, file))
    if (exists) foundLock = true;
    console.log(` ${exists ? '√' : 'x'} ${file}`);
});
if (!foundLock) {
    console.log('   ⚠️  未找到任何锁文件，建议运行 pnpm install');
}

// 5. 输出统计信息
const total = depKeys.length + devDepsKeys.length;
console.log('📊 统计:');
console.log(`   总依赖数量:   ${total}`);
console.log(`   生产依赖:     ${depKeys.length}`);
console.log(`   开发依赖:     ${devDepsKeys.length}`);
console.log(`   模块类型:     ${pkg.type || 'commonjs (默认)'}`);