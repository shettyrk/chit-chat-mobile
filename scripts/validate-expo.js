const { spawnSync } = require('node:child_process');

process.env.EXPO_NO_TELEMETRY = process.env.EXPO_NO_TELEMETRY || '1';
process.env.CI = process.env.CI || '1';

const expoCli = require.resolve('expo/bin/cli');
const result = spawnSync(process.execPath, [expoCli, 'install', '--check'], {
  stdio: 'inherit',
  env: process.env
});

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

process.exit(result.status || 0);
