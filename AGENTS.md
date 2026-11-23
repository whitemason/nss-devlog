# AGENTS.md — nss-devlog

NSS(간호 근무표) **공개 개발 사이트**예요(`whitemason/nss-devlog`, 주소 `https://nss-dev.whitemason.club`). Casebook의 `casebook-pages`와 같은 구조(Astro · GitHub Pages)예요.

| 폴더 | 저장소 | 관계 |
|---|---|---|
| `../nss-web` | `whitemason/NSS`(비공개) | 앱 · 문서. 연구 기록 일일 집계는 거기 `research/daily/`(브랜치 `research/daily`)에만 둬요 |
| `../nss-solver-cloudrun` · `../nss-backend-supabase` | 비공개 | 개발일지 재료(커밋)만 읽어요 |

## 꼭 지킬 것

- **이 저장소와 사이트는 공개예요.** 직원 실명 · 사번 · 근무 기록 · 건강 표시 · 비밀 값 · 병원 내부 정보를 쓰지 않아요.
- 연구 기록은 IRB 승인 전이라 **숫자 요약도 쓰지 않아요.** 글에는 "오늘 연구 기록 n건"(`researchEvents`)만 써요.
- 서버 표 · 함수 이름, SQL, 보호 장치가 **어떻게** 동작하는지, 커밋 번호, 저장소 내부 경로는 쓰지 않아요. 결과만 써요.
- 푸시 전에 `npm run build` → `zsh scripts/name-check.sh`(실명 검사)를 돌려요. 실패하면 올리지 않아요.
- 병원 이름 · 로고는 쓰지 않아요("한 대학병원 병동" 정도로).

## 명령

| 명령 | 하는 일 |
|---|---|
| `npm run dev` | 로컬 미리보기 |
| `npm run build` | 빌드(`dist/`) |
| `zsh scripts/name-check.sh` | 빌드 결과 실명 검사. 이름 목록은 임시 폴더에만 만들고 바로 지워요. 이름은 출력하지 않아요 |

## 매일 회고

매일 23:30 예약 작업 `nss-daily-retro`가 skill `nss-devlog`(`.claude/skills/nss-devlog/SKILL.md`) 절차대로 글을 써서 main에 바로 올려요. 사람이 쓸 때도 같은 절차를 따라요.

## 주소

- 배포 워크플로(`.github/workflows/deploy.yml`)가 Pages 설정에서 주소를 읽어 `base`를 정해요. 사용자 지정 도메인이면 `/`, 아니면 `/nss-devlog`.
- 본문 링크는 상대 경로로 써요(다른 글: `devlog-2026-11-24.html`, 홈: `../index.html`).
