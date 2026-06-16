const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const iosDir = path.join(projectRoot, 'ios');
const podsDir = path.join(iosDir, 'Pods');

if (process.platform !== 'darwin') {
  console.error('iOS builds require macOS with Xcode and CocoaPods.');
  process.exit(1);
}

if (fs.existsSync(podsDir)) {
  process.exit(0);
}

const result = spawnSync('pod', ['install'], {
  cwd: iosDir,
  stdio: 'inherit',
});

process.exit(result.status ?? 1);
