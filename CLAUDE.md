# Pickey 프로젝트 — Claude 참고 문서

## 행동 규칙 (반드시 준수)

1. **주석 필수:** 코드 작성 시 비개발자도 이해할 수 있도록 쉬운 말로 주석을 작성할 것
2. **Git:** 사용자가 명시적으로 허락한 경우에만 git commit, push 등 git에 반영할 것
3. **승인 후 작업:** 사용자의 명시적 승인 없이 코드를 작성하거나 수정하지 말 것

---

## 프로젝트 개요

키보드 쇼핑 + 정보 플랫폼.
Naver Shopping API로 키보드 상품을 DB에 동기화하고, 검색/필터로 탐색하며, 관리자가 작성한 "How to Pick" 정보 글도 제공한다.

**기술 스택**
- Backend: Spring Boot 3.5.x (Java 21), MyBatis, PostgreSQL
- Frontend: React 19, React Router 7
- Auth: Google Identity Services (GIS) OAuth 2.0

---

## 프로젝트 구조

```
pickey/
├── backend/
│   └── src/main/java/com/example/pickey/
│       ├── controller/
│       │   ├── AuthController.java        POST /api/auth/google
│       │   ├── KeyboardController.java    GET /api/keyboards, /search, /{id} | POST /api/admin/sync
│       │   └── InfoArticleController.java GET /api/info, /info/{id} | POST /api/admin/info
│       ├── service/
│       │   ├── AuthService.java           Google tokeninfo 검증 + 유저 upsert
│       │   ├── KeyboardService.java       키보드 조회/검색
│       │   ├── InfoArticleService.java    게시글 조회 + 연관 제품 4개 조합
│       │   └── NaverShoppingService.java  Naver API 호출 + 속성 추론 + DB sync
│       ├── mapper/
│       │   ├── UserMapper.java
│       │   ├── KeyboardMapper.java
│       │   └── InfoArticleMapper.java
│       ├── model/
│       │   ├── User.java
│       │   ├── Keyboard.java
│       │   ├── InfoArticle.java
│       │   └── KeyboardSearchParams.java  검색 필터 파라미터 DTO
│       ├── interceptor/
│       │   └── AdminInterceptor.java      /api/admin/** 보호
│       └── config/
│           ├── CorsConfig.java            CORS + AdminInterceptor 등록
│           └── AppConfig.java             RestTemplate Bean
│   └── src/main/resources/
│       ├── application.properties
│       ├── db/schema.sql
│       └── mapper/
│           ├── UserMapper.xml
│           ├── KeyboardMapper.xml
│           └── InfoArticleMapper.xml
│
└── frontend/
    └── src/
        ├── context/
        │   └── AuthContext.js             전역 로그인 상태 (localStorage)
        ├── hooks/
        │   └── useKeyboards.js            키보드 fetch + 페이지네이션
        ├── pages/
        │   ├── MainPage.jsx               홈 (전체 키보드 목록)
        │   ├── SearchPage.jsx             검색 + 필터
        │   ├── InfoPage.jsx               게시글 목록 (배너 그리드)
        │   ├── InfoDetailPage.jsx         게시글 상세 + 연관 제품
        │   ├── LoginPage.jsx              Google 로그인
        │   ├── AdminPage.jsx              관리자 대시보드
        │   └── InfoWritePage.jsx          게시글 작성
        └── components/
            ├── Header/Header.jsx          상단 내비 (로그인 상태 반영)
            ├── Filter/FilterPanel.jsx     검색 필터 사이드바
            ├── ProductCard/ProductCard.jsx
            ├── Pagination/Pagination.jsx
            ├── Banner/BannerSlider.jsx
            ├── HotKeyword/HotKeyword.jsx
            ├── Hero/Hero.jsx
            └── Footer/Footer.jsx
```

---

## DB 스키마

### keyboards — Naver에서 동기화한 키보드 상품
| 컬럼 | 타입 | 비고 |
|------|------|------|
| id | BIGSERIAL PK | |
| naver_id | VARCHAR(50) UNIQUE NOT NULL | Naver 상품 고유 ID |
| name | VARCHAR(200) NOT NULL | |
| price | INT NOT NULL | 원화 |
| image_url | TEXT | |
| product_url | TEXT | Naver 쇼핑 링크 |
| switch_type | VARCHAR(20) | 클릭/넌클릭/리니어/무접점 |
| noise_level | VARCHAR(10) | loud/medium/quiet |
| form_factor | VARCHAR(10) | full/tkl/75/65/60 |
| connection_type | VARCHAR(10) | 유선/무선 |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

인덱스: switch_type, form_factor, price, connection_type

### users — Google 로그인 유저
| 컬럼 | 타입 | 비고 |
|------|------|------|
| id | BIGSERIAL PK | |
| google_id | VARCHAR(100) UNIQUE NOT NULL | |
| email | VARCHAR(200) NOT NULL | |
| name | VARCHAR(100) | |
| picture | VARCHAR(500) | 프로필 이미지 URL |
| role | VARCHAR(20) | CUSTOMER(기본) / ADMIN |
| session_token | VARCHAR(100) | UUID, 로그인마다 갱신 |
| created_at | TIMESTAMP | |

### user_favorites — 찜 목록 (미사용, 향후 구현 예정)
| 컬럼 | 타입 | 비고 |
|------|------|------|
| user_id | BIGINT FK → users.id | |
| keyboard_id | BIGINT FK → keyboards.id | |
| created_at | TIMESTAMP | |
| (PK) | (user_id, keyboard_id) | 복합 PK |

### info_articles — How to Pick 게시글
| 컬럼 | 타입 | 비고 |
|------|------|------|
| id | BIGSERIAL PK | |
| title | VARCHAR(200) NOT NULL | |
| subtitle | VARCHAR(200) | |
| banner_color | VARCHAR(7) | 헥스 색상, 기본 #2b7eb3 |
| switch_type | VARCHAR(20) | 연관 제품 조회에 사용 |
| content | TEXT | 본문 |
| created_at | TIMESTAMP | |

---

## API 엔드포인트

### 인증
| 메서드 | 경로 | 설명 | 인증 |
|--------|------|------|------|
| POST | /api/auth/google | Google idToken 검증 + 로그인 | 없음 |

요청: `{ idToken: string }`
응답: `{ sessionToken, role, name, picture, isAdmin }`

### 키보드
| 메서드 | 경로 | 설명 | 인증 |
|--------|------|------|------|
| GET | /api/keyboards | 전체 목록 (page, size) | 없음 |
| GET | /api/keyboards/search | 필터 검색 | 없음 |
| GET | /api/keyboards/{id} | 단건 조회 | 없음 |
| POST | /api/admin/sync | Naver API 수동 동기화 | ADMIN |

검색 파라미터: `query, switchType, noiseLevel, priceMin, priceMax, formFactor, connectionType, page, size`

### 정보 게시글
| 메서드 | 경로 | 설명 | 인증 |
|--------|------|------|------|
| GET | /api/info | 전체 목록 | 없음 |
| GET | /api/info/{id} | 상세 + 연관 제품 4개 | 없음 |
| POST | /api/admin/info | 게시글 작성 | ADMIN |

`GET /api/info/{id}` 응답: `{ article: InfoArticle, relatedProducts: Keyboard[4] }`

### Admin 보호
- `/api/admin/**` 는 `AdminInterceptor`가 처리
- 요청 헤더 필수: `Authorization: Bearer {sessionToken}`
- DB에서 유저 조회 후 `role == 'ADMIN'` 확인, 아니면 403 반환

---

## 인증 흐름

1. 프론트: Google GIS 버튼 클릭 → `idToken` 수신
2. `POST /api/auth/google` 에 idToken 전송
3. 백엔드: `https://oauth2.googleapis.com/tokeninfo?id_token=...` 로 검증
4. `aud` 값이 `google.client-id` 와 일치하는지 확인
5. `findByGoogleId` → 없으면 INSERT (role=CUSTOMER), 있으면 sessionToken 갱신
6. 응답의 `sessionToken`, `isAdmin` 등을 localStorage에 저장

**ADMIN 계정 지정:** DB에서 직접 `UPDATE users SET role = 'ADMIN' WHERE email = '...'`

---

## Naver 동기화

- 스케줄: 매일 새벽 3시 (`@Scheduled cron = "0 0 3 * * *"`)
- 수동 실행: `POST /api/admin/sync`
- 키워드 42개 (스위치 종류, 폼팩터, 브랜드명 등)
- 상품명으로 `switch_type`, `noise_level`, `form_factor`, `connection_type` 추론
- DB upsert: `ON CONFLICT (naver_id) DO UPDATE`
- 키워드 간 100ms sleep (Naver API 속도 제한 대응)

---

## 프론트엔드 라우트

| 경로 | 컴포넌트 | 접근 |
|------|----------|------|
| / | MainPage | 공개 |
| /search | SearchPage | 공개 |
| /info | InfoPage | 공개 |
| /info/:id | InfoDetailPage | 공개 |
| /login | LoginPage | 공개 |
| /admin | AdminPage | ADMIN만 (미인증 시 /login 이동) |
| /admin/info/write | InfoWritePage | ADMIN만 |

---

## 환경 설정

```properties
# DB
spring.datasource.url=jdbc:postgresql://localhost:5432/pickey
spring.datasource.username=pickey
spring.datasource.password=pickey

# MyBatis
mybatis.mapper-locations=classpath:mapper/*.xml
mybatis.configuration.map-underscore-to-camel-case=true

# Naver API
naver.api.client-id=TNNDcpRDWhW1rMkfJrNx
naver.api.client-secret=sdAm7efd9B

# Google OAuth
google.client-id=419304809732-ktfi6scmqhc2frjt6jmui1t4an6hhm3t.apps.googleusercontent.com

# DB 스키마 자동 초기화
spring.sql.init.mode=always
spring.sql.init.schema-locations=classpath:db/schema.sql
```

- 프론트 개발 서버: `http://localhost:3000`
- 백엔드 서버: `http://localhost:8080`
- `package.json` proxy: `http://localhost:8080`
