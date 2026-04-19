# 모아키 (MoaKey) — 키보드 검색 & 큐레이션 플랫폼

## 프로젝트 개요

네이버쇼핑 키보드 데이터를 수집해서, 취향 기반 검색과 커뮤니티 큐레이션을 제공하는 사이트.
단순 검색 결과가 아닌 "내가 원하는 느낌의 키보드"를 찾을 수 있고, 판매 사이트로 바로 이동 가능.

## 핵심 가치 (Why This Exists)

1. **취향 검색** — "조용한 키보드", "텐키리스 흰색", "갈축 저소음" 같은 자연어/태그 검색
2. **커뮤니티 큐레이션** — 인기 키보드, 가격대별 추천, 에디터 픽
3. **바로 구매** — 여러 판매처 가격 비교 후 최저가 링크로 이동

---

## 페이지 구조

### 1. 홈 (/)
- 히어로: "내 취향에 맞는 키보드를 찾아보세요" + 검색창
- 취향별 빠른 탐색 (조용한 / 게이밍 / 사무용 / 미니 / 커스텀)
- 커뮤니티 픽 섹션 (이번 주 인기 키보드 top 5)
- 최근 업데이트된 제품

### 2. 검색 결과 (/search?q=...)
- 키워드 + 필터 검색
- 필터: 스위치 종류, 가격대, 배열(풀/텐키리스/75%/60%), 연결방식, 브랜드
- 결과 카드: 제품명, 대표 이미지, 가격, 스위치, 판매처 수
- 정렬: 관련도 / 가격순 / 인기순

### 3. 제품 상세 (/keyboard/[id])

**정보 계층 (데스크톱)**
```
[1순위] 제품 이미지 (좌측 대형, 여러 장 썸네일)
[2순위] 핵심 스펙 (우측): 스위치/배열/연결방식/무게 — 텍스트 크게
[3순위] 가격 + 판매처 목록 (스펙 아래)
```
- 이미지: 대표 1장 크게 + 썸네일 슬라이더
- 스펙 뱃지: 스위치명, 배열, 유무선, 무게 — 한눈에 읽히게
- 가격: 최저가 강조 + "최저가 구매" 버튼 (CTA)
- 판매처 목록 (네이버쇼핑 기준 가격 + 링크)
- 태그 (예: #조용함 #텐키리스 #흰색)
- 유사 제품 추천

### 4. 큐레이션 (/curated)
- 에디터 픽 목록 (주제별: "입문용 추천", "사무실용 조용한 키보드" 등)
- 각 큐레이션은 제목, 설명, 키보드 목록

---

## 기술 스택

### 프론트엔드
- **Next.js 14** (App Router, SSR for SEO)
- **React + TypeScript**
- **Tailwind CSS**

### 백엔드
- **Spring Boot** (REST API)
- **MyBatis** (SQL 매퍼 — 복잡한 필터 쿼리에 적합)
- **PostgreSQL** (제품 데이터 저장)
- **네이버 쇼핑 검색 API** (공식 REST API, JSON 응답, Spring RestTemplate/WebClient 호출)

### 데이터 수집
- Spring Scheduler (@Scheduled) + Jsoup 크롤러
- 수집 데이터: 제품명, 이미지, 가격, 스펙, 판매처 링크
- 크론 스케줄: 하루 1회 전체 업데이트 (MVP), 인기 제품 잦은 업데이트는 추후

---

## 데이터 모델

```
keyboard
  id, name, brand
  images[]           -- PostgreSQL text[]
  switch_type        -- enum: 청축/갈축/적축/무접점/기타
  layout             -- enum: 풀배열/텐키리스/75%/65%/60%
  connection         -- enum: 유선/무선/블루투스
  tags[]             -- text[]
  view_count
  crawled_at, updated_at

keyboard_seller       -- 판매처별 정규화 (sellers[] 대신)
  id
  keyboard_id        FK → keyboard.id
  seller_name
  price
  url
  last_updated

 ※ 최저가 = SELECT MIN(price) FROM keyboard_seller WHERE keyboard_id = ?

curation
  id, title, description, created_at

curation_keyboard     -- M:N 연결 테이블
  curation_id FK, keyboard_id FK, position

-- 로그인/저장 기능은 MVP 이후
-- user, user_saved_keyboard 테이블은 Phase 2에서 추가
```

---

## MVP 범위

1. 크롤러 (네이버쇼핑 키보드 카테고리)
2. 홈 + 검색 + 제품 상세 페이지
3. 기본 필터 (스위치, 배열, 가격)
4. 판매처 링크 이동

MVP 이후:
- 커뮤니티 큐레이션 (에디터 작성 기능)
- 취향 태그 시스템 고도화
- 가격 알림 기능

---

## 확정된 설계 결정

| 항목 | 결정 | 이유 |
|------|------|------|
| 플랫폼 우선순위 | 데스크톱 우선 | 스펙 비교는 넓은 화면에서 유리 |
| 다크모드 | MVP 제외 | 범위 최소화 |
| 로그인 | MVP 제외 | 큐레이션 저장은 MVP 이후 — 지금 불필요 |
| 검색 레이아웃 | 그리드 (2-3컬럼) | 이미지 중심 탐색 |
| 제품 상세 계층 | 1순위 이미지 → 2순위 스펙 → 3순위 가격 | 키보드 덕후는 스펙 먼저 봄 |
| 빈 상태 (0건) | "검색 결과 없음" + 추천 상품 노출 | 이탈 방지 |

## 미정 (나중에 결정)

- 취향 태그 목록 확정 (필터 개발 전 필요)
- 모바일 레이아웃 상세 (추후 반응형 대응)
- 카드 디자인 차별화 (뻔한 3컬럼 패턴 탈피)

## NOT in scope (MVP)

- 로그인 / 회원가입 (Phase 2)
- 큐레이션 에디터 기능 (Phase 2)
- 가격 알림 (Phase 2)
- Redis 캐싱 (트래픽 발생 후)
- 다크모드

## 아키텍처 다이어그램

```
브라우저
  │ HTTPS
  ▼
Next.js (SSR)  ←───────────────────────────┐
  │ REST/JSON                               │ 페이지 렌더
  ▼                                         │
Spring Boot API                             │
  ├── MyBatis ──▶ PostgreSQL               │
  │     keyboard, keyboard_seller           │
  │     curation, curation_keyboard         │
  │                                         │
  └── @Scheduled ──▶ 네이버 쇼핑 API      │
        └── 응답 파싱 + DB upsert ─────────┘
```

## DB 인덱스 (구현 시 필수)

```sql
CREATE INDEX idx_keyboard_switch ON keyboard(switch_type);
CREATE INDEX idx_keyboard_layout ON keyboard(layout);
CREATE INDEX idx_keyboard_connection ON keyboard(connection);
CREATE INDEX idx_seller_price ON keyboard_seller(keyboard_id, price);
```

## 네이버 API 주의사항

- API 키: 환경변수로 관리 (`NAVER_CLIENT_ID`, `NAVER_CLIENT_SECRET`)
- 일일 쿼리 제한 있음 — Scheduler 호출 횟수 설계 시 limit 계산 필요
- 응답 필드: `title`, `lprice`, `image`, `link`, `mallName` 등
