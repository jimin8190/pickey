# Design System — PICKEY

## Product Context
- **What this is:** 키보드 추천/필터 검색 사이트
- **Who it's for:** 키보드 입문자
- **Space/industry:** 기계식 키보드 커뮤니티 / e-commerce
- **Project type:** Web app (React + Spring Boot)

## Aesthetic Direction
- **Direction:** Warm-Industrial Minimal
- **Mood:** 잘 만든 키보드처럼 정밀하고 촉각적이며 목적이 분명함. 크림색 PBT 키캡의 따뜻함과 알루미늄 케이스의 절제감.
- **Decoration level:** minimal — 타이포그래피와 색이 모든 일을 한다

## Color
| Token | Hex | 용도 |
|---|---|---|
| `--bg` | `#F7F6F2` | 페이지 배경 (크림 — PBT 키캡) |
| `--surface` | `#FFFFFF` | 카드, 패널, 헤더 |
| `--border` | `#E5E3DC` | 구분선, 카드 테두리 |
| `--text` | `#1A1917` | 본문 텍스트 (웜 블랙) |
| `--muted` | `#767068` | 보조 텍스트, 라벨 |
| `--accent` | `#2952E3` | 액센트 (키캡 블루) — 필터 활성, 링크, hover |
| `--cta` | `#FF5C35` | CTA 버튼 (레드 모디파이어 키) |
| `--footer-bg` | `#1A1917` | 푸터 배경 |

## Typography
- **Display/Logo:** `Clash Grotesk` 700 — 로고, 섹션 제목, 가격
- **Body:** `DM Sans` + `Noto Sans KR` — 본문, 상품명, 버튼
- **Specs/Tags:** `JetBrains Mono` — 필터 버튼 (clicky, TKL, wireless), 스펙값, 페이지 번호
- **Loading:** Fontshare (Clash Grotesk) + Google Fonts (DM Sans, Noto Sans KR, JetBrains Mono)

## Spacing & Shape
- **Base unit:** 4px
- **Border radius scale:**
  - `--radius-sm`: 6px (입력 필드)
  - `--radius-md`: 12px (이미지, 내부 요소)
  - `--radius-lg`: 20px (카드, 패널)
  - `--radius-full`: 9999px (버튼, 필터 태그, 검색창)

## Motion
- **Approach:** minimal-functional
- 카드 hover: `translateY(-4px)` + shadow, `0.2s ease`
- 버튼/필터: 색상 전환 `0.15s`

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-04-18 | 배경 #F7F6F2 크림으로 변경 | 순백보다 따뜻하고 상품 카드(흰색)가 더 돋보임 |
| 2026-04-18 | 분홍 → 키캡 블루 #2952E3 | 키보드 컨셉에 맞고 CTA와 명확히 구분됨 |
| 2026-04-18 | 다크그린 푸터 → #1A1917 | 브랜드 컬러와 통일, 더 세련됨 |
| 2026-04-18 | 필터 태그에 JetBrains Mono 적용 | clicky, TKL 같은 스펙값을 키캡처럼 표현 |
| 2026-04-18 | Noto Sans KR 단독 → Clash Grotesk + DM Sans | 제목에 개성, 본문에 가독성 분리 |
