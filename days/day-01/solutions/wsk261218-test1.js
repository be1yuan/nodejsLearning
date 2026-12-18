const nodeVersion = process.version;
const OS = process.platform;
const cpuArch = process.arch;
const currentUserDirname = process.cwd();
const currentWorkingDirname = __dirname;
const memoryUsage = process.memoryUsage();

const formatToMB = (bytes) => {
    return (bytes / 1024 / 1024).toFixed(2) + 'MB';
}

const systemInfo = `
Node.js 版本: ${nodeVersion}
操作系统: ${OS}
CPU 架构: ${cpuArch}
当前用户目录: ${currentUserDirname}
当前工作目录: ${currentWorkingDirname}
内存使用情况:
  RSS: ${formatToMB(memoryUsage.rss)}
  Heap Total: ${formatToMB(memoryUsage.heapTotal)}
  Heap Used: ${formatToMB(memoryUsage.heapUsed)}
`;

console.log('系统信息收集器：', systemInfo);