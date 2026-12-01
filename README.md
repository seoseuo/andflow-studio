# ANDFLOW.studio

Next.js App Router 기반 스튜디오 소개 사이트입니다. 빌드할 때 페이지별 정적 HTML을 생성하므로 별도 Node 서버 없이 배포할 수 있습니다.

## 로컬 실행

Node.js 20.9 이상에서 실행합니다.

```sh
npm ci
npm run dev
```

http://localhost:3000 에서 확인합니다. 배포용 파일은 `npm run build`로 생성하며 `out/`에 저장됩니다.

## Render 배포

1. 저장소를 Render에 연결하고 Blueprint로 `render.yaml`을 사용하거나, Static Site를 생성합니다.
2. 직접 설정한다면 빌드 명령은 `npm ci && npm run build`, Publish Directory는 `out`입니다. Node 버전은 22를 사용합니다.
3. 환경변수 `NEXT_PUBLIC_SITE_URL`을 실제 공개 주소(예: `https://example.com`)로 설정한 뒤 빌드합니다. Render 기본 도메인이나 커스텀 도메인이 정해지면 해당 주소를 입력하세요. 이 값은 canonical, Open Graph, 사이트맵과 robots.txt에 사용되므로 도메인이 바뀌면 값을 바꾸고 다시 배포해야 합니다. 설정하지 않으면 기존 배포 주소를 사용합니다.
4. 배포 후 `/sitemap.xml`, `/robots.txt`와 각 페이지를 확인하고 검색엔진 도구에 사이트맵을 제출합니다.

## 폴더 구성

- `app/(studio)/(about)/`: 루트 About 페이지
- `app/(studio)/products/`: Products 페이지
- `app/(studio)/services/`: Services 페이지
- `app/(studio)/contact/`: Contact 페이지
- `app/(estimate)/estimate/`: 견적 페이지
- `app/robots.js`, `app/sitemap.js`: 검색엔진 크롤링 설정
- `features/studio/sections/`: About, Products, Services, Contact 화면 섹션
- `features/studio/components/`: 헤더, 프로젝트 카드와 상세 창 등 스튜디오 공통 컴포넌트
- `features/studio/data.js`, `features/studio/studio.css`: 스튜디오 콘텐츠와 전용 스타일
- `features/estimate/`: 견적 화면과 전용 스타일 (`components/`는 반복 입력 UI, `pricing.json`은 가격과 기능 정보)
- `features/shared/`: 스튜디오와 견적 화면이 함께 사용하는 푸터
- `config/site.js`: 페이지별 제목, 설명, canonical 주소
- `styles/global.css`, `styles/shared.css`: 기본 스타일과 공통 헤더·푸터 스타일
- `public/`: SVG 로고, 화면 전환 및 견적 계산 스크립트
- `tests/`: 화면 이동과 견적 계산 회귀 테스트

기존 주소 `/`, `/products/`, `/services/`, `/contact/`, `/estimate/`를 유지합니다. 견적 계산은 브라우저에서 처리합니다. 화면 문구는 각 섹션 컴포넌트와 `data.js`에서 수정합니다. 견적 가격과 기능 정보는 `features/estimate/pricing.json`에서 수정합니다. 화면 표시와 계산이 같은 가격표를 사용합니다. 연락처와 페이지 주소는 `config/site.js`에서 수정합니다. 계산 규칙 자체를 바꿀 때는 `public/estimate.js`를 수정하고 `npm test`를 실행하세요. 스튜디오 화면 전환 스크립트는 섹션 순서와 클래스·ID에 의존합니다.
