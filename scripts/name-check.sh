#!/bin/zsh
# 빌드 결과(dist)에 직원 실명이 섞였는지 검사해요. 공개 푸시 전에 꼭 돌려요.
#   zsh scripts/name-check.sh
# 1) NSS-design-export 의 make-deny.py 를 임시 폴더에 복사(발행 근무표 위치 data/schedules-7w 도 읽게 고침)
# 2) 이름 목록을 임시 폴더에만 만들고 3) dist 와 대조 4) 임시 폴더를 바로 지워요. 이름은 출력하지 않아요.
set -u
HERE=${0:A:h}
SRC="/Users/teris/Documents/Apps/NSS/NSS-design-export/04-도구/tools/make-deny.py"
TMP=$(mktemp -d "${TMPDIR:-/tmp}/nss-deny.XXXXXX")
trap 'rm -rf "$TMP"' EXIT
cp "$SRC" "$TMP/make-deny.py"
sed -i '' "s#for f in glob.glob(os.path.join(ROOT, 'public', 'schedule_7w_\*.json')):#for f in glob.glob(os.path.join(ROOT, 'public', 'schedule_7w_*.json')) + glob.glob(os.path.join(ROOT, 'data', 'schedules-7w', 'schedule_7w_*.json')):#" "$TMP/make-deny.py"
python3 -I "$TMP/make-deny.py" || exit 2
node "$HERE/check-names.mjs" "$TMP/.deny.json" "$HERE/../dist"
