const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const localPropertiesPath = path.join(projectRoot, 'android', 'local.properties');
const sdkDir = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;

if (fs.existsSync(localPropertiesPath)) {
  process.exit(0);
}

if (!sdkDir) {
  console.error(
    'android/local.properties is missing and neither ANDROID_HOME nor ANDROID_SDK_ROOT is set.',
  );
  process.exit(1);
}

const escapedSdkDir = sdkDir.replace(/\\/g, '\\\\');

fs.writeFileSync(localPropertiesPath, `sdk.dir=${escapedSdkDir}\n`);
