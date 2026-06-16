/* global Atomics, SharedArrayBuffer */

const { spawn, spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const sdkDir = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
const preferredAvd = process.env.ANDROID_AVD || 'Pixel_3a_API_34_extension_level_7_x86_64';
const bootTimeoutMs = 180_000;

if (!sdkDir) {
  console.error('Neither ANDROID_HOME nor ANDROID_SDK_ROOT is set.');
  process.exit(1);
}

const adbPath = path.join(sdkDir, 'platform-tools', process.platform === 'win32' ? 'adb.exe' : 'adb');
const emulatorPath = path.join(sdkDir, 'emulator', process.platform === 'win32' ? 'emulator.exe' : 'emulator');

function run(command, args, options = {}) {
  return spawnSync(command, args, {
    encoding: 'utf8',
    ...options,
  });
}

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function getConnectedDevice() {
  const result = run(adbPath, ['devices']);

  if (result.status !== 0) {
    return null;
  }

  return result.stdout
    .split('\n')
    .map((line) => line.trim())
    .find((line) => line.endsWith('\tdevice'));
}

function getAvailableAvds() {
  const result = run(emulatorPath, ['-list-avds']);

  if (result.status !== 0) {
    return [];
  }

  return result.stdout
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function clearStaleAvdLocks(avdName) {
  const avdDir = path.join(os.homedir(), '.android', 'avd', `${avdName}.avd`);

  for (const fileName of ['multiinstance.lock', 'quickbootChoice.ini', 'read-snapshot.txt']) {
    fs.rmSync(path.join(avdDir, fileName), { force: true });
  }
}

function startEmulator(avdName) {
  clearStaleAvdLocks(avdName);

  const emulator = spawn(
    emulatorPath,
    ['-avd', avdName, '-no-snapshot', '-netdelay', 'none', '-netspeed', 'full'],
    {
      detached: true,
      stdio: 'ignore',
    },
  );

  emulator.unref();
}

function hasBooted() {
  const result = run(adbPath, ['shell', 'getprop', 'sys.boot_completed']);

  return result.status === 0 && result.stdout.trim() === '1';
}

function waitForBoot() {
  const startedAt = Date.now();

  while (Date.now() - startedAt < bootTimeoutMs) {
    if (getConnectedDevice() && hasBooted()) {
      return true;
    }

    sleep(2_000);
  }

  return false;
}

if (getConnectedDevice()) {
  process.exit(0);
}

const avds = getAvailableAvds();
const avdName = avds.includes(preferredAvd) ? preferredAvd : avds[0];

if (!avdName) {
  console.error('No Android device is connected and no Android emulator AVD is available.');
  process.exit(1);
}

console.log(`No Android device found. Starting emulator "${avdName}"...`);
startEmulator(avdName);

if (!waitForBoot()) {
  console.error(`Android emulator "${avdName}" did not boot within ${bootTimeoutMs / 1000}s.`);
  process.exit(1);
}

console.log(`Android emulator "${avdName}" is ready.`);
