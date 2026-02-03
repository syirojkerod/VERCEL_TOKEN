const { spawnSync } = require('child_process');
const path = require('path');

const cwd = path.resolve(__dirname, '..');
const env = process.env;

function run(cmd, args) {
  const isWin = process.platform === 'win32';
  const exe = isWin ? `${cmd}.cmd` : cmd;
  const res = spawnSync(exe, args, { stdio: 'inherit', cwd, env: process.env, shell: false });
  if (res.error) {
    console.error(res.error);
    process.exit(1);
  }
  if (res.status !== 0) process.exit(res.status);
}

console.log('Building frontend...');
run('npm', ['run', 'build']);

console.log('Deploying to Vercel...');
const vercelArgs = ['vercel', '--prod', '--confirm', '--cwd', cwd];
if (env.VERCEL_TOKEN) {
  vercelArgs.push('--token', env.VERCEL_TOKEN);
}
if (env.VERCEL_ORG_ID) {
  vercelArgs.push('--scope', env.VERCEL_ORG_ID);
}
if (env.VERCEL_PROJECT_ID) {
  vercelArgs.push('--project', env.VERCEL_PROJECT_ID);
}

run('npx', vercelArgs.slice(0));

console.log('Vercel deploy finished.');
