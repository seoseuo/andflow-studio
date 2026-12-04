# ANDFLOW.studio

Next.js App Router 기반 스튜디오 소개 및 견적 문의 사이트입니다. 소개 페이지는 빌드 시 생성하고, 문의 발송은 Node 서버의 `/api/inquiries`에서 처리합니다.

## 실행

Node.js 20.9 이상에서 `npm ci`, `npm run dev`로 실행합니다. 배포 검증은 `npm test`, `npm run build` 후 `npm run start`로 진행합니다. 기존 URL `/`, `/products/`, `/services/`, `/contact/`, `/estimate/`를 유지합니다.

## 배포 및 메일 설정

문의 API 때문에 정적 `out/` 배포에서 Node Web Service로 전환했습니다. 기존 Render Static Site를 사용 중이라면 `render.yaml`을 기준으로 Node Web Service를 새로 연결해야 합니다. 자동으로 운영 배포를 변경하지는 않았습니다.

`.env.example`을 참고해 아래 값을 서버 환경에 설정합니다. API 키를 코드나 `NEXT_PUBLIC_*`에 넣지 마세요.

- `NEXT_PUBLIC_SITE_URL`: 실제 공개 HTTPS 주소. canonical·OG 이미지·사이트맵에 사용됩니다.
- `RESEND_API_KEY`: 메일 발송용 서버 전용 키.
- `INQUIRY_FROM_EMAIL`: Resend에서 도메인을 인증한 발신 주소.
- `INQUIRY_TO_EMAIL`: `andflow.studio.dev@gmail.com`.

설정이 없으면 API는 503과 이메일 대체 문의 안내를 반환합니다. 메일 사업자가 요청을 수락했을 때만 접수 완료를 표시합니다. 최종 수신함 도착 여부는 메일 사업자의 전달 로그로 확인해야 합니다. 별도 DB 접수 저장은 없으며, 발송 실패 시 사용자가 같은 화면에서 재시도할 수 있습니다. 새로고침 후의 입력 복구는 지원하지 않습니다.

요청서는 HTML 첨부 형식입니다. PDF 및 문의자 접수 확인 메일은 미확정이므로 적용하지 않았습니다. 요청서에는 접수번호·일시, 공통 정보, 프로젝트 설명, 수량·단가·금액, 별도 협의 사항을 담고 확정 견적서가 아님을 표시합니다. 재시도 시 동일 요청에는 동일한 메일 중복 방지 키를 사용합니다. 간단한 이메일별 요청 제한은 서버 프로세스 메모리 기준입니다. 운영 규모에 맞는 공용 저장소 및 별도 봇 방지는 후속 운영 설정입니다.

개인정보 안내의 보유 기간은 최대 1년을 기본 문구로 구현했습니다. 실제 이메일 보관·파기 정책과 일치하는지 운영 전 확인해야 합니다.

## 구조 및 수정 지점

- `config/site.js`: 연락처, 페이지 제목, canonical·Open Graph.
- `features/studio/sections/`: 메인, InHouseServices, CustomWorks, Contact.
- `features/studio/components/`: 헤더와 공통 프로젝트 카드.
- `public/studio.js`: PC 링크 전환, 모바일 방향별 슬라이드·스와이프·메뉴, 브라우저 뒤로 가기.
- `features/estimate/pricing.json`: 패키지·옵션·유지보수 가격의 단일 기준.
- `features/estimate/calculate.cjs`: 브라우저·서버 공용 순수 계산 함수.
- `features/estimate/components/`: 선택 카드 및 수량 입력.
- `features/inquiry/InquiryForm.js`: 공통 문의 정보, 전송·실패·재시도 UI.
- `features/inquiry/request.cjs`: 서버 입력 검증, 요청서 HTML 생성·이스케이프.
- `app/api/inquiries/route.js`: 출처·크기 제한, 가격 재계산, 메일 전송.
- `public/og-image.png`: 현재 로고로 구성한 1200×630 공유 이미지.
- `tests/`: 가격·입력 검증·요청서·API·화면 이동 회귀 테스트.
- `docs/2026-12-02-checklist.md`: 이번 변경의 구현·검수 상태와 남은 확인.

공유 정보는 실제 도메인에 배포한 뒤 카카오 공유 디버거에서 캐시를 초기화하고 확인합니다. 메타태그가 올바르더라도 카카오톡의 줄바꿈·말줄임·전체 문구 노출은 실기기 확인이 필요합니다.

## 화면 수정 가이드

PC·모바일은 `features/studio/sections/StudioSections.js`의 같은 콘텐츠를 사용합니다. 스타일은 `features/studio/studio.css` 하나로 관리하며, 모바일 규칙은 파일 하단의 700px 미디어 쿼리에 모았습니다. 기존 `desktop.css`와 중복 모바일 마크업은 제거했습니다.

### 폭·여백·글꼴

`studio.css` 맨 위의 `.studio-page`에서 설정합니다.

```css
--content-width: 900px; /* 가운데 콘텐츠 최대 폭: 넓힐수록 PC 좌우 여백이 줄어듭니다. */
--gutter: 24px;        /* 좁은 화면에서 확보할 최소 좌우 여백 */
--grid-gap: 40px;      /* 프로젝트 열·포트폴리오 그룹 사이 간격 */
--font-body: 100;      /* Apple SD Gothic Neo UltraLight */
--font-heading: 400;   /* 제목과 메뉴 Regular */
```

1440px 화면에서 콘텐츠 폭 900px이면 좌우 여백은 각각 270px입니다. 넓은 PC 화면의 여백은 `--content-width`로 조절하세요. `--gutter`만 바꾸면 최대 폭이 적용 중인 PC에서는 변화가 없을 수 있습니다. 화면 전체 폭을 쓰려면 `--content-width: 100%`로 설정합니다. 모바일 기본 좌우 여백은 22px이며 하단 미디어 쿼리에서 변경합니다.

폰트 파일은 별도로 배포하지 않습니다. Apple SD Gothic Neo가 없는 기기에서는 sans-serif 대체 글꼴로 표시됩니다.

### 내용·카드·로고 수정

`features/studio/sections/StudioSections.js`에서 문구를 직접 수정합니다. 원하는 위치에 `<br />`을 넣으면 줄바꿈됩니다. 모바일에서는 줄바꿈이 추가될 수 있으므로 좁은 화면도 확인하세요.

프로젝트를 추가할 때는 해당 페이지의 `<ProjectCard>`를 복사해 제목, 분류, 본문을 바꿉니다. 이미지 파일을 `public/`에 넣고 `image="/projects/example.jpg"`처럼 경로를 지정합니다. 메인 포트폴리오는 `.portfolio-group` 전체를 복사합니다. 파트너 로고는 `.partner-grid`의 `<li>` 안에 `<img src="/logos/example.svg" alt="파트너 이름" />`을 넣습니다. 카드와 그룹의 그리드는 `studio.css`에서 관리합니다.

메뉴 이름과 주소는 `features/studio/data.js`, 연락처는 `config/site.js`에서 수정합니다.

### 메뉴·푸터·후속 화면

PC에서는 About을 포함한 상단 링크를, 모바일에서는 햄버거 메뉴를 표시합니다. 두 화면 모두 메뉴를 선택하면 현재 페이지가 사라지고 다음 페이지가 같은 자리에서 나타납니다. 세로 스크롤은 현재 페이지 안에서만 이루어지며, 아래로 스크롤하면 헤더가 숨고 위로 스크롤하면 다시 나타납니다. 모션 감소 설정에서는 페이지가 즉시 전환됩니다.

기존 푸터의 로고·연락처·저작권 구성을 재사용합니다. `SiteFooter`의 `theme`을 `light`, `dark`, `brand`로 지정하면 배경과 검정/흰 로고가 함께 바뀝니다. 공통 푸터 스타일은 `styles/footer.css`입니다.

이번 화면에는 프로젝트 상세 창을 연결하지 않았습니다. 문의하기는 우선 Contact로 이동합니다. 기존 `/estimate/`와 문의 API는 별도 기능으로 남아 있으며 이번 화면 제작 범위에서 새로 구현하지 않았습니다.

수정 확인은 `npm run dev`로 실행한 `http://localhost:3000/`에서 진행하세요. 같은 네트워크의 다른 기기에서는 터미널에 표시되는 Network 주소로 접속합니다. IP가 바뀌면 개발 서버를 재시작해야 새 주소가 허용됩니다. `npm run start`는 마지막 빌드 결과를 제공하므로 파일을 수정해도 바로 갱신되지 않습니다.
