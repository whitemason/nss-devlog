---
name: nss-devlog
description: NSS 개발 사이트(nss-devlog)의 매일 회고 글을 쓰고 올릴 때 사용해요. 그날 NSS 저장소 4개의 커밋을 모아 짧은 "개발일지"로 정리하고, 연구 기록 건수만 붙이고, 실명 검사를 통과하면 main에 푸시해요. 예약 작업 nss-daily-retro가 매일 23:30에 이 절차를 따라요.
---

# NSS 매일 회고 쓰기

## 1. 재료 모으기 (날짜 D = 한국 시간 오늘)

| 재료 | 어디서 |
|---|---|
| 커밋 | `/Users/teris/Documents/Apps/NSS/` 아래 `nss-web` · `nss-solver-cloudrun` · `nss-backend-supabase` · `nss-devlog` 에서 `git fetch --all -q` 뒤 `git log --all --since="D 00:00 +09:00" --until="D+1 00:00 +09:00" --format='%h %s%n%b'` (중복 제목은 하나로) |
| 연구 기록 건수 | 비공개 저장소 nss-web `research/daily/README.md` 절차로 만든 그날 집계의 "오늘 n건"(숫자 하나만) |
| 결정 · 시험 결과 | 커밋 본문, 그 저장소의 문서 변경(README · docs) |

- `실제근무표` 폴더는 열지 않아요.
- 확인되지 않은 일은 "남은 과제"로 써요. 끝났다고 쓰지 않아요.

## 2. 파일과 머리말

`src/content/blog/devlog-YYYY-MM-DD.md` (이미 있으면 `-2`)

```yaml
---
title: "동사형 작업 제목"
date: YYYY-MM-DD
category: 개발일지
summary: 그날 한 일을 한 문장으로.
author: NSS 개발팀
researchEvents: 0        # 그날 연구 기록 건수(숫자 하나). 집계를 못 했으면 줄을 빼요
quiet: true              # 커밋이 없는 날만
---
```

## 3. 글 구조와 톤

1. `## 개요` 2~3문장
2. 작업마다 `## <동사형 소제목>`: 문제 → 방법과 이유 → 결과. 중요한 3~5개만
3. `## 결과와 남은 과제`: `| 항목 | 상태 |` 표
- 합니다체, 3분 안팎. 비교는 표, 꼭 알 것은 `> **중요:**`, 덧붙임은 `> **참고:**`.
- **커밋이 없는 날**: 제목 "작업 없이 하루 쉬어 가기"류, `quiet: true`, 본문은 `## 개요` 한 단락("오늘은 저장소에 올라간 작업이 없습니다. 연구 기록은 n건 쌓였습니다.")만.

## 4. 쓰지 않는 것

| 쓰지 않는 것 | 대신 |
|---|---|
| 직원 실명 · 사번 · 근무 기록 · 건강 표시(임신 등) · 이메일 · 계정 id | 쓰지 않음, 필요하면 "간호사", "파트장" |
| 연구 집계 숫자(시간 · 횟수 · 위반 · 만족도) | "연구 기록 n건"만 |
| 서버 표 · 함수 이름, SQL, 비밀 값 이름, 저장소 내부 경로, 커밋 번호 | "서버", "솔버 서비스" 같은 일반 이름 |
| 보호 장치가 어떻게 동작하는지(권한 범위 · 우회 · 대체 경로) | 결과만 |
| 병원 이름 · 로고 | "병동" |
| 다른 세션이 아직 커밋하지 않은 작업 | 쓰지 않음 |

## 5. 올리기

1. `cd /Users/teris/Documents/Apps/NSS/nss-devlog && git pull --ff-only`
2. 글 쓰기 → 4장 표를 처음부터 다시 훑기
3. `npm run build` (경고 없이) → `zsh scripts/name-check.sh` (실패하면 **푸시하지 않고** 글을 고치거나 멈추고 보고)
4. `git add src/content/blog && git commit -m "Add the YYYY-MM-DD devlog"` (끝에 Co-Authored-By 줄) → `git pull --ff-only` → `git push`
5. 몇 분 뒤 `https://nss-dev.whitemason.club/blog/devlog-YYYY-MM-DD.html`(DNS 전에는 `https://whitemason.github.io/nss-devlog/…`)이 열리는지 확인
