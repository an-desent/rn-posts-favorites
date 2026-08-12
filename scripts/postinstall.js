// Runs `pod install` on macOS so `npm install` alone is enough to build iOS.
// A no-op elsewhere (or if CocoaPods/Bundler is missing) so it never breaks
// `npm install` for an Android-only setup.
const {spawnSync} = require('node:child_process');
const path = require('node:path');

function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: 'inherit',
    env: {
      ...process.env,
      // CocoaPods requires a UTF-8 locale, which the shell may not have set.
      LANG: 'en_US.UTF-8',
      LC_ALL: 'en_US.UTF-8',
    },
  });
  return result.status === 0;
}

function main() {
  if (process.platform !== 'darwin') {
    console.log('[postinstall] Skipping pod install (not on macOS).');
    return;
  }

  const iosDir = path.join(__dirname, '..', 'ios');
  const projectRoot = path.join(__dirname, '..');

  console.log('[postinstall] Installing CocoaPods dependencies for iOS...');

  const bundleInstalled = run('bundle', ['install'], projectRoot);
  if (!bundleInstalled) {
    console.warn(
      '[postinstall] `bundle install` failed or Bundler is not installed. ' +
        'Run `bundle install && bundle exec pod install` inside `ios/` manually before `npm run ios`.',
    );
    return;
  }

  const podsInstalled = run('bundle', ['exec', 'pod', 'install'], iosDir);
  if (!podsInstalled) {
    console.warn(
      '[postinstall] `pod install` failed. Run it manually inside `ios/` before `npm run ios`.',
    );
  }
}

main();
