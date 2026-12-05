# ANDFLOW.studio

Next.js App Router로 만든 스튜디오 소개 및 견적 계산 사이트입니다. 모든 페이지는 정적 파일로 빌드하며 별도 서버나 이메일 발송 API를 사용하지 않습니다.

## 실행 및 배포

Node.js 20.9 이상에서 실행합니다.

```sh
npm ci
npm run dev
```

수정 확인은 `http://localhost:3000/`에서 진행합니다. 다른 기기에서는 같은 네트워크에서 터미널의 Network 주소로 접속합니다. IP가 바뀌면 개발 서버를 재시작합니다.

```sh
npm test
npm run build
```

빌드 결과는 `out/`에 생성됩니다. Render Static Site 설정은 다음과 같습니다.

- Build Command: `npm ci && npm run build`
- Publish Directory: `out`
- Branch: `main`

같은 설정을 `render.yaml`에 기록했습니다. `.env.example`의 `NEXT_PUBLIC_SITE_URL`에 실제 공개 주소를 설정하면 canonical, 공유 이미지, 사이트맵에 반영됩니다.

## 화면과 파일

| 주소 | 화면 | 수정 위치 |
| --- | --- | --- |
| `/` | 메인 / About | `features/studio/sections/StudioSections.js` |
| `/products/` | In—House Services | 같은 파일의 `InHouseServicesSection` |
| `/services/` | Custom Works | 같은 파일의 `CustomWorksSection` |
| `/contact/` | 연락처 | 같은 파일의 `ContactSection` |
| `/ask/` | 맞춤 제작 문의 | `features/ask/Ask.js` |
| `/estimate/` | 견적 계산 | `features/estimate/Estimate.js` |

- `features/studio/studio.css`: 스튜디오 PC·모바일 레이아웃과 애니메이션.
- `public/studio.js`: 페이지 페이드 전환, 스크롤에 따른 헤더 숨김·표시, 콘텐츠 등장, 모바일 메뉴, 뒤로 가기.
- `features/studio/data.js`: 메뉴 이름과 연결 주소.
- `features/studio/components/`: 헤더와 프로젝트 카드.
- `features/shared/SiteFooter.js`, `styles/footer.css`: 공통 푸터.
- `config/site.js`: 연락처, 페이지 제목, 공유 정보.
- `features/estimate/pricing.json`: 패키지·옵션·유지보수 가격.
- `features/estimate/calculate.cjs`: 견적 계산과 원화 표시.
- `features/estimate/components/`: 선택 카드, 수량 입력과 옵션 목록.
- `features/estimate/estimate.css`: 견적 화면 전용 스타일.
- `features/ask/ask.css`: 맞춤 제작 문의 화면 스타일.
- `styles/global.css`: 기본 글꼴·색상, 초기화, 접근성 스타일.
- `public/`: 로고, 공유 이미지와 화면 스크립트.
- `ui_ref/`: 화면 수정 시 참고하는 디자인 원본.
- `tests/`: 페이지 전환·메뉴·스크롤 동작 및 견적 계산 검증.

견적 계산은 브라우저에서 처리합니다. 문의하기를 누르면 Contact로 이동하며, 입력 내용이나 선택 내역을 서버로 전송하지 않습니다.
맞춤 제작 문의는 FormSubmit을 통해 ANDFLOW 메일로 전송하고, 입력한 이메일 주소를 참조에 넣습니다. 처음 사용하기 전에 ANDFLOW 메일로 오는 FormSubmit 활성화 링크를 확인해야 합니다. `/estimate/`는 직접 주소로 열 수 있으며 사이트맵과 검색 색인에서는 제외합니다.

## 폭·여백·글꼴 수정

`features/studio/studio.css` 맨 위의 `.studio-page`에서 조절합니다.

```css
--content-width: 1400px; /* 콘텐츠 최대 폭 */
--gutter: 24px;         /* 최소 좌우 여백 */
--grid-gap: 40px;       /* 프로젝트 열·그룹 간격 */
--header-height: 76px;  /* PC 헤더 높이 */
--font-body: 100;       /* 본문 UltraLight */
--font-heading: 400;    /* 제목 Regular */
```

넓은 화면의 좌우 여백은 `--content-width`로 조절합니다. 모바일 규칙은 하단의 `max-width: 700px`에 있으며, 기본 좌우 여백은 22px입니다. 기본 글꼴은 Apple SD Gothic Neo이며 설치되지 않은 기기에는 sans-serif가 적용됩니다.

메인 포트폴리오의 사진·글 간격은 `.portfolio-copy h3`의 `margin-top`, 제목·분류·본문 사이 간격은 `.project-category`와 `.project-description`의 `margin-top`을 수정합니다. 모바일에서 사진과 설명 블록 사이 간격은 `.portfolio-group`의 `gap`으로 조절합니다.

## 내용·사진·카드 수정

문구는 `StudioSections.js`에서 직접 수정하고 원하는 위치에 `<br />`을 넣습니다. 모바일에서는 화면 폭에 따라 추가로 줄바꿈될 수 있습니다.

메인 포트폴리오는 `.portfolio-group` 전체를 복사해 추가합니다. `.portfolio-landscape`와 `.portfolio-portrait` 안에 `<img>`를 넣고, `.portfolio-copy`에서 제목과 설명을 수정합니다. PC는 가로 사진과 설명이 왼쪽, 세로 사진이 오른쪽에 배치됩니다. 모바일은 세로 사진 → 가로 사진 → 설명 순서입니다.

서비스 페이지에는 `<ProjectCard>`를 복사하고 `title`, `category`, 본문을 수정합니다. 사진은 `public/`에 넣고 `image="/projects/example.jpg"`처럼 경로를 지정합니다. 파트너 로고는 `.partner-grid`의 `<li>` 안에 `<img>`를 넣습니다.

푸터는 `theme="light"`, `"dark"`, `"brand"`에 맞춰 배경과 로고가 바뀝니다.

## 동작 수정

메뉴 선택 시 기존 화면이 1초 동안 사라지고 다음 화면이 2초 동안 나타납니다. 시간은 `studio.css`의 `page-fade-in`, `page-fade-out`, `header-switch`와 `public/studio.js`의 전환 타이머를 함께 수정합니다.

PC와 모바일 모두 아래로 스크롤하면 헤더가 숨고 위로 스크롤하면 다시 나타납니다. 모바일 페이지 이동은 햄버거 메뉴로 하며 좌우 스와이프는 사용하지 않습니다. 기기의 모션 감소 설정과 관계없이 애니메이션이 실행됩니다.
