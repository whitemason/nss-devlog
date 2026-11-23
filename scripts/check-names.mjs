// 빌드 결과(dist)에 실명이 섞였는지 검사해요. 이름 목록은 저장소 밖(임시 폴더)에만 두고, 검사 뒤 바로 지워요.
//   node scripts/check-names.mjs <이름 목록 .json> [dist]
// 목록은 NSS-design-export/04-도구/tools/make-deny.py 를 임시 폴더에 복사해 만들어요.
// 이름은 출력하지 않아요. 걸린 파일 경로와 건수만 보여 주고, 하나라도 걸리면 실패(1)로 끝나요.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const [denyPath, distDir = 'dist'] = process.argv.slice(2);
if (!denyPath) {
  console.error('사용법: node scripts/check-names.mjs <이름 목록 .json> [dist]');
  process.exit(2);
}
const names = JSON.parse(readFileSync(denyPath, 'utf8')).filter((n) => typeof n === 'string' && n.length >= 2);
if (names.length === 0) {
  console.error('이름 목록이 비어 있어요. 검사를 믿을 수 없어서 실패로 끝내요.');
  process.exit(2);
}
const TEXT = new Set(['.html', '.xml', '.txt', '.json', '.js', '.css', '.md', '.svg', '.webmanifest']);
function* walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (TEXT.has(extname(f))) yield p;
  }
}
let files = 0;
const hits = [];
for (const file of walk(distDir)) {
  files++;
  const text = readFileSync(file, 'utf8');
  let n = 0;
  for (const name of names) if (text.includes(name)) n++;
  if (n > 0) hits.push(`${file} (${n}개)`);
}
if (hits.length > 0) {
  console.error(`✗ 실명 검사 실패: 파일 ${hits.length}개에서 이름이 보여요(이름은 출력하지 않아요)`);
  for (const h of hits) console.error('  ' + h);
  process.exit(1);
}
console.log(`✓ 실명 검사 통과: 파일 ${files}개, 목록 ${names.length}개`);
