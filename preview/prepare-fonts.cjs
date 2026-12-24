const fs = require('node:fs');
const path = require('node:path');
const destination = path.join(__dirname, 'public', 'fonts');
fs.mkdirSync(destination, { recursive: true });
const files = [
  ['pretendard/dist/web/variable/woff2/PretendardVariable.woff2', 'PretendardVariable.woff2'],
  ['pretendard/dist/LICENSE.txt', 'Pretendard-LICENSE.txt'],
  ['@expo-google-fonts/barlow/600SemiBold/Barlow_600SemiBold.ttf', 'Barlow_600SemiBold.ttf'],
  ['@expo-google-fonts/barlow/LICENSE_FONT', 'Barlow-LICENSE.txt'],
];
for (const [source, target] of files) {
  fs.copyFileSync(require.resolve(source), path.join(destination, target));
}
