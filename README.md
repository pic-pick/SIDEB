# Vinyl & Cassette Select Shop

React(jsx) + axios 프런트엔드와 Node.js(Express) + MySQL 백엔드로 구성된 셀렉숍 예제입니다.

## 구조
- `client/` : Vite 기반 React UI. axios로 API 호출, 필터/검색/정렬 제공.
- `server/` : Express API. `/api/products` 목록/상세, `/api/health` 헬스 체크. MySQL 연동.
- `server/schema.sql` : DB 생성 및 샘플 데이터 스크립트.

## 사전 준비
1. MySQL 실행 후 사용자·DB 생성 (예: `vinyl_shop`).
2. `server/.env.example`를 복사해 `.env` 작성.
3. `server/schema.sql`을 실행해 테이블 및 샘플 레코드 삽입.

## 설치 & 실행
> 네트워크 제한 시 `npm install`이 실패할 수 있습니다. 해당 경우 `package.json`의 의존성을 참고해 로컬 환경에서 설치하세요.

### 서버
```bash
cd server
npm install
npm run dev # 또는 npm start
```

### 클라이언트
```bash
cd client
npm install
npm run dev
```
Vite 개발 서버(`5173`)는 `/api` 요청을 `localhost:4000`으로 프록시합니다.

## API 개요
- `GET /api/products` : `search`, `format`(`vinyl`/`cassette`), `sort`(`newest`/`price_asc`/`price_desc`) 지원.
- `GET /api/products/:id` : 단일 상품 상세.
- `GET /api/health` : 상태 확인.

## 추가 스택 문의
현재 요구 스택(React+axios, Node.js, MySQL)에 맞춰 구성했습니다. 추가로 필요한 기술이나 통합이 있다면 알려주세요!
