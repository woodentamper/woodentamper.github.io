# woodenTAMPER — 공식 홈페이지 (2026 리뉴얼 · GitHub Pages 배포용)

기존 Wix 사이트(`woodentamper.wixsite.com/woodentamper`)의 2016년 내용을 2026년 11월 기준으로 다시 만든 **단일 페이지 반응형 사이트**입니다.
2026-11-28 지훈 님 지시로 **라떼아트 & 커피 1:1 클래스 · 강사 김지훈 전문 페이지** 하나로 정리했습니다. Bar(칵테일·위스키·야간 영업·좌석 수) 관련 내용은 이 사이트에서 모두 빠졌습니다.
빌드 도구 없이 HTML/CSS/JS 정적 파일만으로 동작하며, 외부 CDN에 의존하지 않습니다(폰트·이미지 모두 로컬).

## 구성

```
index.html                 전체 페이지 (Hero / Story / Class / Instructor / Books / Gallery / Reviews / Video / Location)
favicon.png                파비콘
robots.txt, sitemap.xml    검색엔진 수집용 (주소: https://woodentamper.github.io/)
.nojekyll                  GitHub Pages에서 Jekyll 처리 없이 그대로 서빙
assets/css/style.css       전체 스타일 (다크 우드 · 브라스 톤, 반응형)
assets/js/main.js          헤더 상태, 모바일 메뉴, 스크롤 리빌, 섹션 내비, 카카오톡 ID 복사
assets/fonts/              Cormorant Garamond · Noto Serif KR · Noto Sans KR (페이지에 쓰인 글자만 서브셋한 woff2)
tools/subset-fonts.py      웹폰트 서브셋 생성·검증 (문구 추가 후 실행)
assets/img/                사진·로고·지도·OG 이미지
```

## 페이지 내용

| 섹션 | 내용 |
| --- | --- |
| Hero | `woodenTAMPER` · `Latte Art & Barista 1:1 Training` · 낮 시간 사전 예약제 1:1 레슨 안내 · CTA `클래스 보기` / `오시는 길` |
| Story | 16년 코칭 철학("라떼아트이기 이전에, 카페 음료다") + 수업 진행 3단계(진단 → 교정 → 연습) |
| Class | 스마트스토어 실제 상품 7종 — 원포인트 60분 60,000원 · 1:1 맞춤형 120분 100,000원(2회 190,000 / 3회 280,000 / 4회 370,000 / 5회 450,000 / 10회 850,000) · 에칭 원데이 60,000원 · 커피(핸드드립) 원데이 60,000원 · 라떼아트 강사 1:1 티칭 트레이닝 150,000원 · 호주워홀 HRUMEL 원데이 150,000원(3회 450,000 / 6회 600,000) · 솜씨당 할인가 |
| Instructor | 김지훈 경력·수상·심사·기획·강의·저서·자격 3그룹 26줄(마스터 이력서 2026-09-13 + 이후 확정 이력 기준), 사진 3종 |
| Books | 『커피스터디 플러스』(2019, 공저) · 《당신만의 칵테일을 만드세요》(2025, 저서) |
| Gallery | **탭 2개** — ① 푸어링 6점(결하트 · 튤립 · 로제타 · 스완 · 장미 · 로제타+튤립) ② 에칭 6점(우사기 캐릭터 에칭 · 닭 · 펭귄 · 곰 · 유령 · 잭오랜턴). 2026-11-29 지훈 님 지시로 인스타그램(@woodentamper) 게시물에서 사진·이름·설명을 가져와 채웠고, 사진을 누르면 원문 게시물로 이동. 같은 날 지훈 님이 지정한 3점(튤립 `/p/DcQJrcah9se/` · 결하트 `/p/DbstFWthRN_/` · 스완 `/p/DcgcIHghNPN/`)으로 사진·설명·링크를 2차 교체. 2026-11-30 인스타 최근 100개 원문 기준으로 에칭 2점 이름 교정(`아기 오리`→`닭` `/p/DevZAZEh3ZW/`, `드라큘라`→`잭오랜턴` `/p/DeMLEidBDR4/`, `할로윈 유령`→`유령` `/p/DelQOzNh2p2/`) |
| Reviews | 2026-11-29 추가 — 네이버 스마트스토어 120분 클래스(상품 `11084186930`) 실제 구매 후기 4건 원문 + 평점 4.89(9건) 표기. 하단에 전체 후기 링크 |
| Video Archive | 탭 3개 — 라떼아트 스킬(유튜브 6편) · 디자인별 모아보기(유튜브 10편) · 커피TV 3분 라떼아트(25편: 시즌1 6 / 시즌2 13 / 시즌2-1 4 / 핵심 2) |
| Mobile bar | 2026-11-29 추가 — 768px 이하에서 스크롤 시 하단 고정 `클래스 예약` / `섭외·문의` 2버튼. 히어로에서는 숨고 푸터에 닿으면 사라짐 |
| Location | 주소·수업 안내·주차·전화·이메일·카카오톡, 네이버 지도·약도, SNS 3종(블로그 / @woodentamper / 스마트스토어) |

## 로컬에서 보기

```bash
cd sites/woodentamper
python3 -m http.server 8765
# 브라우저에서 http://127.0.0.1:8765/ 열기
```

> `index.html`을 파일로 바로 열면(`file://`) 일부 브라우저가 웹폰트 로드를 막습니다. 위처럼 간단한 서버로 열어 주세요.

## 콘텐츠 기준

- 상호 표기는 항상 `woodenTAMPER`. 이 페이지는 **클래스·강사 전용**이며 Bar 홍보 요소(칵테일·위스키·야간 영업시간·좌석 수·`@bar_wdtp` 링크)를 넣지 않습니다. (저서 《당신만의 칵테일을 만드세요》는 저술 이력으로 유지)
- 주소: `서울특별시 강서구 강서로29길 11, 1층 101호 (화곡동 400-1)` · 화곡역 5번 출구 도보 5분 · 주차 1대 가능 — 윅스 라이브 푸터와 동일.
- 클래스 가격·링크는 2026-11-28 기준 스마트스토어/솜씨당 실제 페이지 기준.
- 수상 표기는 확인된 공식 명칭만 사용: `ALPRO LATTE ART CHAMPIONSHIP`, `Coffee Fest Anaheim`, `KBA`, `KTBC`, `KLAC`.
- 『커피스터디 플러스』는 **2016년 초판**(집필 2014, 아이비라인 4인 공저 · 라떼아트 파트)이고 **2019-09-25 2판 1쇄**가 나왔습니다. 그래서 `2016 초판 · 2019 2판`으로 함께 표기합니다.
- 클래스 카드의 상품명·가격·링크는 2026-11-29 스마트스토어(`smartstore.naver.com/woodentamper`) 실제 상품 페이지에서 확인한 값입니다(원포인트 60분 60,000원 상품번호 13897325240 등). 칵테일·위스키·논알콜 클래스는 스토어에 있지만 이 페이지에는 넣지 않습니다.
- 영상 썸네일만 `i.ytimg.com`(유튜브 썸네일 서버)에서 불러옵니다. 나머지 이미지·폰트는 전부 로컬입니다.
- 사진은 지훈 님 실제 촬영·수상·시연 사진만 사용. **신분증·사업자등록증 등 증빙 서류 이미지는 사용하지 않았습니다.**

## 사진 출처

| 파일 | 원본 |
| --- | --- |
| `hero-shelf.jpg` | 매장 트로피 선반(2018 Maris 2위·2016 Coffee Fest 2위)、《커피스터디 플러스》 실물 |
| `portrait-kba.jpg` | 2019 KBA 라떼아트 위너 포스터 |
| `award-alpro.jpg` | 2022 ALPRO 성인부 1등 시상 사진 |
| `trophies-case.jpg` | 매장 트로피·메달 케이스 |
| `davinci-demo.jpg` | DaVinci Gourmet 부스 시연 |
| `latte-*.jpg` | 라떼아트 작품 — 갤러리 사진은 인스타그램 `@woodentamper` 원문 게시물 원본(`/media/?size=l`, 1080×1080). 2026-11-29 추가: `latte-tulip.jpg`(튤립 `/p/DcQJrcah9se/`, 8월 19일) · `latte-swan-ig.jpg`(스완 `/p/DcgcIHghNPN/`, 8월 26일) · `latte-heart.jpg`(결하트 `/p/DbstFWthRN_/`, 8월 6일) · `latte-duck.jpg`(닭 `/p/DevZAZEh3ZW/`, 2026-10-20) · `latte-ghost.jpg`(유령 `/p/DelQOzNh2p2/`, 2026-10-16) · `latte-dracula.jpg`(유령 `/p/DegEbuWBqZb/`, 2026-10-14 — 지금은 미사용). 2026-11-30 추가: `latte-jackolantern.jpg`(잭오랜턴 `/p/DeMLEidBDR4/`, 2026-10-07, 2102px 원본을 1080으로 축소). `latte-swan.jpg`는 스토리 섹션용 지훈 님 기존 촬영본 |
| `book-cocktail.jpg` | 《당신만의 칵테일을 만드세요》 표지 |
| `book-coffeestudy.jpg` | 『커피스터디 플러스』 라떼아트 파트 내지 |
| `map.jpg` | 네이버 지도 약도 — 화곡역 5번 출구부터 매장까지, `우든탬퍼` 표지 잘림 없음 |
| `og-class.jpg` | SNS 공유용 카드 이미지(1200×630) |

쓰지 않는 보관용 파일: `bar-poster.jpg`(2026.11 일본 위스키 이벤트 메뉴판), `map-fit*.jpg`·`map-safe.jpg`(약도 크롭 변형), `hero-band.jpg`·`plate-*.jpg`·`solid-*.jpg`(윅스 업로드용), `latte-pegasus.jpg`·`latte-bird.jpg`·`latte-rosetulip.jpg`(2026-11-29 갤러리 교체로 참조 해제 — '페가수스'·'파랑새'는 지훈 님 작품명이 아니고, `latte-rosetulip.jpg`는 '로제타+튤립' 옛 이름으로 달려 있던 촬영본).

## 배포 (GitHub Pages)

주소는 `https://woodentamper.github.io/` — 저장소 이름이 `woodentamper.github.io`여야 루트 주소로 열립니다.

```bash
# 지훈 님이 GitHub에서 woodentamper.github.io 저장소를 Public으로 만든 뒤
cd sites/woodentamper
git remote add origin https://github.com/woodentamper/woodentamper.github.io.git
git push -u origin main
```

- Pages 소스: `Settings → Pages → Source: Deploy from a branch → main / (root)`.
- OG·canonical 태그는 이미 `https://woodentamper.github.io/` 절대 주소로 맞춰 두었습니다.
- 나중에 `woodentamper.com` 같은 도메인을 붙이면 `index.html`의 `canonical`·`og:url`·`og:image`, `sitemap.xml`, `robots.txt` 주소를 함께 바꿔 주세요.

## 수정할 때 주의

1. **폰트 서브셋**: `assets/fonts/`의 woff2 세 개는 이 페이지에 실제로 쓰인 글자(+안전 글자)만 담은 변수 폰트입니다. **문구를 새로 넣으면 반드시 다시 만들어 주세요.** 서브셋에 빠진 글자는 브라우저가 시스템 폰트로 대체해, 한 단어 안에서 서체가 섞여 보입니다(2026-11-29 지훈 님 지적 사항).

```bash
python3 tools/subset-fonts.py           # 세 서체 재생성 + 검증
python3 tools/subset-fonts.py --check   # 기존 폰트만 검증(빠진 글자 있으면 실패)
```

- 검증이 실패하면 출력된 글자가 빠진 것이니 원본 폰트(`/workspace/assets/fonts/*.ttf`)가 있는 환경에서 다시 생성합니다.
- 서체 스택(`assets/css/style.css`의 `--serif` / `--serif-kr` / `--sans`)에서 **웹폰트와 시스템 폰트 사이에 다른 웹폰트를 넣지 마세요.** `--serif`는 `Cormorant Garamond → Noto Serif KR` 순서로 라틴과 한글을 이어받습니다. Cormorant는 한글 글리프가 없으므로, 이 순서가 끊기면 한글만 시스템 폰트로 떨어져 한 줄·한 단어 안에서 서체가 섞입니다.
- 한글과 숫자가 한 낱말로 붙는 곳(`16년`, `6편`, `(2014–현재)`, `MC까지`)은 Cormorant 숫자와 한글이 섞이지 않도록 `var(--serif-kr)` 한 서체로 그립니다.

2. 가격은 바뀔 수 있으니, 스마트스토어·솜씨당 가격이 바뀌면 `index.html`의 클래스 카드 숫자도 함께 수정합니다.

3. **`·`로 이어진 말**은 `.nowrap`으로 묶으세요. `word-break:keep-all`이라도 `·` 뒤에서 줄이 바뀌기 때문에, 모바일에서 `유량·` / `·유속`처럼 걸칠 수 있습니다.
   ```html
   <span class="nowrap">유량·유속·낙차</span>
   ```

## 검수 기록 (2026-11-30 · 인스타 최근 100개 원문 기준 문구·작품 교정)

근거 자료: `documents/woodentamper-latteart-archive/instagram-100-study.md` (`@woodentamper` 최근 100개 게시물 원문, 2025-10-24 ~ 2026-11-21). 디자인 명칭·설명 어휘·숫자 기준을 이 원문에 맞췄습니다.

- **작품 이름 3건 정정**: `아기 오리` → **`닭`**(링크한 `/p/DevZAZEh3ZW/`의 원문 제목이 `닭 🐔`, 사진도 벼슬·부리가 있는 닭. `아기 오리`는 인스타가 자동 생성한 대체텍스트에서 온 이름이었음) · `드라큘라` → **`잭오랜턴`**(`드라큘라`는 원문 100개에 없는 이름. 그 자리의 `/p/DegEbuWBqZb/`는 원문상 `유령`. 할로윈이 겹치지 않게 원문 `잭오랜턴` `/p/DeMLEidBDR4/` 사진으로 교체) · `할로윈 유령` → **`유령`**(원문은 `2단 튤립을 응용한 유령 두 마리` + 별 에칭 — 기존 설명 `유령과 마녀 고양이`는 사진·원문에 없는 서술이었음).
- **작품 캡션을 지훈 님 원문 어휘로**: 결하트 `일정한 유량과 핸들링 박자로 쌓는 결` · 튤립 `밀어 넣어 만드는 꽃잎` · 스완 `로제타에서 한 끗, 날개 결에 목선` · 로제타+튤립 `결 핸들링 + 스택의 밸런스` · 곰 `입 부분 하트인하트 + 에칭 표정` · 우사기 `몽글몽글한 원형 바탕 + 에칭` · 닭 `기본 원 하나, 나머지는 에칭핀으로` · 유령 `2단 튤립으로 유령 두 마리, 에칭 표정` · 잭오랜턴 `둥근 호박 볼륨 + 에칭 이목구비`.
- **클래스·원리 문구**: 히어로·메타 `기준을 옮깁니다` → `한 사람의 손을 하나씩 고쳐 드립니다` · 스토리에 `유량·유속·낙차` 세 축 · 진단 단계를 인스타 진단 글의 다섯 가지(스팀 두께·피처 높이·붓는 속도·붓는 양·컵을 세우는 타이밍)로 · 교정 단계 `높이(낙차), 유량과 유속` · 연습 단계에 스팀 기준 숫자 `거품 1cm · 55~60℃ · 스팀한 뒤 30초 안에 붓기` · 클래스 헤더 `예쁜 그림을 보여주는 수업이 아니라` · 60분 카드 `‘왜 안 나오는지’ 하나를 정확히 짚고` · 120분 카드 `결하트에서 2단·3단 튤립, 로제타, 스완까지` · 에칭 카드 `기본 원만 띄울 줄 알면` + `에칭 펜으로 눈·코·입 포인트만` · 강사 카드 `강사 양성 클래스` → 인스타 공식명 `1:1 티칭 트레이닝` · 저서 라벨 `공저 · 2019` → `공저 · 2016 초판 · 2019 2판`.
- **줄바꿈**: `유량·유속·낙차` · `2단·3단 튤립` · `눈·코·입` · `각도·유속·높이·타이밍` · `한국어문학·문헌정보학`을 `.nowrap`으로 묶어, 320·360·390px에서 줄 끝이나 줄 머리에 `·`만 남거나 붙어 시작하지 않게 했습니다.
- **건드리지 않은 것**: 지훈 님이 지정한 원문 링크 3건(튤립 `/p/DcQJrcah9se/` · 결하트 `/p/DbstFWthRN_/` · 스완 `/p/DcgcIHghNPN/`), 가격·상품 링크, `woodenTAMPER` 공식 표기, Bar·클래스 분리, 섭외 창구(메일 1순위·문자 2순위, 인스타 DM 제외).
- **검증**: `python3 tools/subset-fonts.py` 재생성·검증 통과(사이트 558자, 세 서체 누락 0 — `℃` 포함). 라이브 `https://woodentamper.github.io/` PC 1280 · 모바일 390에서 푸어링 6/6 · 에칭 6/6 이름·파일·원문 링크 일치, 이미지 12/12 로드, 캡션 넘침 0, 가로 스크롤 0, `console.error` 0, 요청 실패 0. 320·360·390·1280에서 `·` 걸침 0. 스크립트 `handoffs/🌐-인스타-학습-기반-브랜드-홈페이지-교정-배포/qa_instagram_copy.py`, 스크린샷 같은 폴더 `evidence/`(`live-story-*`, `live-class-*`, `live-pouring-*`, `live-etching-*`).

## 검수 기록 (2026-11-29 · 작품 탭 분리 · 후기 · 모바일 바)

- 작품 카테고리 탭: 라이브 PC 1280 · 모바일 390에서 **푸어링 6/6 · 에칭 6/6** 이미지 로드, 이름·파일명 12/12 일치, 탭 전환 정상, 가로 스크롤 0, `console.error` 0, 요청 실패 0.
- `/#works` 앵커 이동 확인(섹션 상단 86px, 헤더 82px). 검수 스크립트 `handoffs/🎨-작품-푸어링-6종-에칭-카테고리-분리/qa_works.py`, 결과 `evidence/qa-report.json`, 스크린샷 `evidence/live-pouring.png` · `live-etching.png` · `live-reviews.png`(모바일 `-mobile` 판본 포함).
- 수강생 후기 4건: 문구·날짜·수강 횟수를 스마트스토어 후기 원문 이미지와 1:1 대조, 지어낸 문구 0건.
- 모바일 고정 바: y=1800에서 표시(opacity 1, 높이 67px), 푸터 도달 시 숨김, PC(`>768px`)에서는 `display:none`, 바 높이만큼 본문 `padding-bottom` 확보.
- 폰트: `python3 tools/subset-fonts.py` 재생성 후 `--check` 통과(세 서체 누락 0).

## 검수 기록 (2026-11-29)

- 푸어링 3점 2차 교체(지훈 님 지정 게시물): 튤립 `/p/DcQJrcah9se/`(8월 19일) · 결하트 `/p/DbstFWthRN_/`(8월 6일) · 스완 `/p/DcgcIHghNPN/`(8월 26일). 게시물 표시 이미지의 CDN 파일 ID와 저장 파일 3/3 일치, 라이브 파일 sha256 = 로컬 파일 3/3 일치, 설명은 각 게시물 캡션 원문에서 작성. 라이브 `https://woodentamper.github.io/#works` PC 1280·모바일 390에서 푸어링 6/6 로드·이름과 원문 링크 6/6 일치, `console.error` 0, 요청 실패 0, 가로 스크롤 0, 캡션 넘침 0. 에칭 6점은 그대로(탭 전환·로드 6/6). 스크린샷 `handoffs/🎨-푸어링-3종-인스타-지정본-교체/evidence/live-pouring-updated.png`(모바일 `-mobile.png` · 에칭 `live-etching-unchanged.png`), 검수 스크립트 같은 폴더 `qa_live.py`·`qa_etching.py`.
- 작품 섹션(2026-11-29 교체): 라이브 `https://woodentamper.github.io/` PC 1280·모바일 390에서 작품 6점 이미지 6/6 로드, 캡션 이름·원문 링크 6/6 일치, `console.error` 0건, 가로 스크롤 0건. 320·360·768px에서도 캡션 넘침 없음. 검수 스크립트 `handoffs/🎨-인스타-최신작품-대조-교체/gallery_qa.py`, 대조표 `handoffs/🎨-인스타-최신작품-대조-교체/evidence/대조표.md`.
- PC 1280px · 모바일 390px 렌더링: 가로 스크롤 0건(문서 폭 = 뷰포트), 이미지 17장 전부 로드, `console.error` 0건, 페이지 오류 0건.
- 강사 이력 26줄·클래스 카드 7개(상품 링크 9개) 텍스트 자동 대조 통과.
- 영상 섹션: 썸네일 16장 전부 로드, 탭 3개 전환 정상(PC 1280·모바일 390), 커피TV 링크 25개, 콘솔 오류 0건 — `handoffs/🌐-깃허브-우든탬퍼-대표사이트-준비/video_qa.py`.
- 검수 스크립트 `handoffs/🌐-깃허브-우든탬퍼-대표사이트-준비/qa.py`, 결과 `evidence/qa-report.json`, 스크린샷 `evidence/`.
- 강사 이력은 윅스 최종 게시본(`/about`)의 3그룹 구성을 그대로 두고, 마스터 이력서로 항목을 보강했습니다. 연도를 뒤에 두는 형식도 동일합니다.

## 검수 기록 (2026-11-29 · 강사 증명 사진 잘림 수정)

- 지훈 님 지적: 폰에서 강사 섹션 증명 사진 3장이 `aspect-ratio` + `object-fit: cover` + 중앙 정렬 때문에 위아래가 잘려 **얼굴(2022 ALPRO)과 DaVinci 로고(부스 시연)** 가 잘려 보였다.
- 수정: `.photo-strip`에서 고정 비율·`cover`를 없애고, 세 사진의 **원본 비율(0.804 / 1.457 / 1.079)** 만큼 열 폭을 나눠(`grid-template-columns: minmax(0,.804fr) minmax(0,1.457fr) minmax(0,1.079fr)`) **잘라내지 않고도 세 장의 높이가 같아지게** 했다. 960px 이하에서는 1열(사진 원본 비율 그대로 전폭), 720px 이하도 동일.
- `trophies-case.jpg`는 인스타그램 스토리 캡처본이라 흰 여백·스토리 화살표·하단 진행 점이 찍혀 있어, 흰 여백과 진행 점을 잘라내고 화살표는 인페인팅으로 지운 뒤 `810×556`으로 다시 저장했다(트로피·메달 내용은 그대로).
- 라이브 검수(`qa-photos.py`): 390px·1280px 모두 `object-fit: contain`, 원본 비율 대비 렌더 비율 차이 **최대 0.25%**(서브픽셀 반올림) → **잘림 0건**. 세 장 모두 로드, 가로 스크롤 0, `console.error` 0. PC 1280에서 세 장 높이 312·313·313px로 정렬.
- 스크린샷 `evidence/live-mobile-proof.png` · `live-pc-proof.png`(+ `live-*-instructor.png` 섹션 전체), 결과 `evidence/qa-report.json`. 촬영 시 고정 헤더·하단 바만 `visibility:hidden`으로 잠시 가렸다(레이아웃 불변).
- **사진을 교체하면** 그 사진의 가로/세로 비율에 맞춰 위 `grid-template-columns`의 `fr` 값도 함께 고쳐야 높이가 다시 맞는다.
