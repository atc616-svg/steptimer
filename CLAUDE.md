# StepTimer — Claude Code 안내

핸드드립 커피·바리에이션(우유 음료)·차(중국/한국/일본)를 단계별 타이머로 안내하는 웹앱.
사용자는 한국어로 대화하니 **답은 항상 한국어로**.

- 공개 주소: https://atc616-svg.github.io/steptimer/ (main 브랜치 루트가 GitHub Pages로 그대로 배포됨)
- 빌드 도구 없음: 순수 HTML/CSS/JS. 서버 없이 정적 파일만.

## 파일 구조
- `index.html` — 화면·동작 전체(스타일, 그림, 타이머, 편집기). 메뉴 아이콘은 base64 webp로 안에 들어 있음
- `recipes/coffee.js` — `ST.coffee` = { methods, recipes(S), gear(WG) } 핸드드립 레시피와 도구
- `recipes/tea.js` — `ST.tea` = { methods, recipes(T, infuse), ware(WG), wareOf } 차 레시피와 다기
- `recipes/var.js` — `ST.var` = { methods, recipes(T), gear(WG) } 카페오레·라떼 등 바리에이션
- `sw.js` — 오프라인 캐시(network-first). 캐시 이름 `steptimer-vN`
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png` — 홈 화면 추가용

index.html은 `<script src="recipes/*.js">`를 먼저 불러온 뒤 `window.ST`에서 데이터를 꺼내 씀.

## 화면 흐름
인트로 → 메뉴(Coffee / Tea 카드) → Coffee 안: [핸드드립 / 바리에이션] → 도구·묶음 타일 → 레시피 목록 → 상세 → 타이머.
`st.cat` 값: `coffee`(두 카드 화면), `drip`, `var`, `tea`. `st.filter` = 도구/묶음 키.
뒤로가기는 History API(pushState + popstate → goBack()).

## 레시피 데이터 규칙
- 핸드드립 단계 `S(시각초, 길이초, 누적물g, 팁)` — 붓기는 splitSteps()가 "붓기 + 대기"로 자동 분리. 전체 시간이 계속 흐름
- 차 단계 `T(이름, 초, 종류, 팁, 멈춤)` 종류: heat/cool/rinse/add/steep/serve/whisk. `infuse([초...])`로 여러 탕
- 바리에이션 단계 `T(이름, 초, 종류, 팁, 멈춤)` 종류: brew/heat/whisk/add/serve. `ing:[[이름, 양, 단위]]`는 잔 수에 맞춰 자동 계산, `kit:[도구키]`
- 멈춤(true) 단계가 끝나면 타이머가 멈추고 [다음] 버튼을 기다림 (차·바리에이션)
- 레시피 객체 공통: id, cat, m(묶음), name, by, url, c, water, temp, grind, steps, note(선택)

## 바꾼 뒤 꼭 할 일
1. JS 문법 확인: `node --check recipes/파일.js`
2. 새 파일을 추가했으면 `sw.js`의 FILES 목록에 넣기
3. **`sw.js` 캐시 이름 숫자 올리기** (`steptimer-v16` → `v17`). 안 올리면 사용자 폰에 예전 화면이 남음
4. 커밋·푸시하면 1~2분 뒤 공개 주소에 반영

## 하지 말 것
- 서명 키(`tteum-release.jks`, `keystore.properties`), 비밀번호를 저장소에 올리지 않기 (공개 저장소)
- 원래 앱의 유료 구독·사용 제한은 넣지 않음

## 관련 위치
- 안드로이드 래퍼(WebView) 프로젝트와 APK: 구글 드라이브 「StepTimer 앱」 폴더 (이 저장소엔 없음)
- 진행 기록: claude.ai 프로젝트 「프로그래민」 → StepTimer/진행기록.md
