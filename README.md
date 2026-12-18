# ARINOKOTOBA

PRD v1.0 기반 초기 기능 검증용 정적 웹앱입니다. 전체 N3 교재가 아닙니다. 샘플 40개 어휘, 4개 문법 묶음, 5개 Unit을 포함합니다. 기존 어미 변화표 원본은 conjugation-table.html에 보존했습니다.

## GitHub Pages 배포
1. GitHub에서 새 repository를 생성합니다.
2. ZIP을 풀고 내부 파일과 폴더를 repository 루트에 업로드합니다. index.html이 루트에 있어야 합니다.
3. Settings > Pages > Build and deployment에서 Deploy from a branch를 선택합니다.
4. main / (root)를 선택하고 Save합니다. 배포 완료 후 표시된 URL에 접속합니다.

## 로컬 실행
Python 3가 설치된 환경에서 프로젝트 폴더로 이동하여 `python3 -m http.server 8000` 실행 후 http://localhost:8000 접속. HTML 파일을 직접 더블클릭하면 JSON fetch가 차단될 수 있습니다.

## 테스트
Node.js 18 이상에서 `npm test` 실행. 외부 패키지 설치 불필요.

## 구조
- index.html / style.css / app.js: UI 및 학습 흐름
- conjugation.js: 활용형 규칙 및 예외 처리
- data/vocabulary.json: 어휘, 품사, 그룹, 읽기, 의미, 예외
- data/grammar.json: 문법, 예문, 활용형 ID
- data/curriculum.json: Chapter/Unit/Lesson 및 콘텐츠 연결
- conjugation-table.html: 사용자 원본 A4 참고표
- sw.js / manifest.webmanifest: PWA 및 오프라인 캐시
- tests/: 활용형 단위 테스트
- PRD.md: 원본 요구사항

## 콘텐츠 추가
고유 ID를 유지하며 JSON에 추가하고 curriculum의 grammarIds/vocabularyIds에 연결합니다. verbGroup은 1/2/3, partOfSpeech는 noun/na/i/verb. conjugationOverrides는 활용형 ID를 키로, 허용 답안 문자열 배열을 값으로 사용합니다. 기존 ID를 변경하면 과거 학습 기록 연결이 끊길 수 있습니다. 새 배포에서 캐시 이름을 갱신하는 것을 권장합니다.

## 구현 범위와 제한
- 외부 의존성 없는 ES modules + JSON 방식으로 구현했습니다. React/Vite 빌드 과정은 없습니다.
- 샘플은 기능 검증용이며 난이도 태그는 임시입니다. 전체 JLPT 범위나 실제 소요 시간은 검증되지 않았습니다.
- 객관식, 직접 회상, 음성 문제를 구현했습니다. 매칭, 문장 조립, 문맥 빈칸, 복합 변환, 역방향 활용, 유사 문형/오류 찾기는 후속 구현입니다.
- 오답 빈도 기반 가중치와 이전 Unit 혼합 출제를 적용했습니다. PRD의 정확한 난이도/복습 슬롯 비율 및 유형별 숙련도는 미구현입니다.
- 활용형은 표준형을 중심으로 출제하며 회화 축약형은 별도 문제로 제공하지 않습니다. 어휘 예문/관련어 데이터는 일부 비어 있습니다.
- Unit의 Lesson별 결과를 제공하며 전체 Unit 통합 결과는 후속 구현입니다. 랜덤 게임 중단 시 답변 기록은 유지되지만 세션 재개는 지원하지 않습니다.
- 저장은 localStorage 기반입니다. 백업은 기존 기록을 교체합니다. 계정/서버 동기화 없음.
- 일본어 음성 설치 여부에 따라 TTS 사용 가능 여부가 달라집니다. 실제 모바일 Safari/Chrome, PWA 설치, 오프라인 및 배포 환경 검증은 필요합니다.
- 자동 테스트는 활용형 모듈 중심이며 전체 UI E2E 테스트는 수행하지 않았습니다.

## v0.2 변경 사항
- 문제 지시문을 크게 표시하고 보통형/정중형 및 비종결 활용형을 구분합니다. 신규 문제는 객관식만 출제합니다. 기존 미응답 회상 문제는 객관식으로 전환합니다.
- 느린 음성 제거, 공통 설정 아이콘, 상단 여백 및 홈 진행률 대비 개선.
- 품사 탭 기반 활용형 노트, 40개 샘플 어휘 예문 및 4개 문법 노트 보강. A4 원본은 인쇄용으로 유지합니다.
- 기존 localStorage 키 유지. 서비스 워커 캐시 v2. 모바일 실기기 검증은 아직 하지 않았습니다.

## v0.3
- Meaning hint toggle; no part-of-speech hint before answering.
- Form-first conjugation notes; chapter accordion on home and records; inline example audio; calendar and navigation styling.
- Browser/device visual QA pending.

## v0.4
- 문법 노트: 대표 문장 분석, 품사별 공식, 1G 9개 어미별 변화, 예외 및 예문. 기존 4개 문법 ID 유지.
- SVG 아이콘 및 예문별 TTS 재생/정지 상태.
- 설정 > 앱 설치 / 바로가기 추가: 지원 브라우저에서는 설치 프롬프트, 그 외에는 수동 설치 안내. iOS Safari 공유 > 홈 화면에 추가. HTTPS(GitHub Pages) 또는 localhost 필요. 기존 서비스 워커 캐시 v4.
- 실제 기기 설치 및 음성 재생은 별도 확인 필요. 기존 localStorage 키 유지. 설치 환경에 따라 저장소가 분리될 수 있으므로 설치 전 JSON 백업 권장.

## v0.5
- Online requests bypass HTTP cache; offline requests use the app cache. Versioned entry and module URLs, worker updateViaCache none. No update dialog. Older workers may require a one-time close/reopen or unregister; do not clear localStorage.
- Settings: removed install and voice sections; native browser PWA installation remains. Equal-width backup buttons with 12px gap.
- Study: icon-only close, no settings, previous Lesson navigation with saved unfinished sessions. Result next button follows the current Unit order.
- Notes: grammar category index and detail, vocabulary-only search.
- Existing storage key and content unchanged. Browser/device UI and update transition not tested.

## v0.6
- Home shows only the current chapter; full curriculum is a separate screen via 전체 보기.
- Unit metadata line removed; training labels unified and stacked icon rows added.
- Settings icon has no border or background. Storage schema unchanged.

## v0.7
- ARINOKOTOBA branding and approved icon (180/192/512 px).
- Retains v0.6 home, curriculum and training layout; storage key unchanged.
- Existing installed shortcuts may retain the old icon/name until reinstalled. Back up learning records first.

## v0.8
- 어미 변화표 목차 및 상세 화면, 기본형 의미, 전체 커리큘럼 진입 버튼 명확화.

## v0.9 개인 어휘
어휘 노트의 + 버튼으로 개별/TSV 등록. 일본어 표기와 읽기를 NFKC 및 가나 정규화하여 중복 차단. 기본 어휘와 개인 어휘를 함께 검사합니다. 개인 어휘는 기존 백업 JSON의 personal 배열에 저장하며 학습 기록 초기화 시 보존합니다. 이전 백업을 복원하면 개인 어휘도 백업 시점으로 교체됩니다. 기본 콘텐츠 업데이트와 충돌하는 개인 어휘는 중복 표시 및 출제하지 않습니다. 사전/AI API 없음. 브라우저 UI 및 실기기 검증은 별도 필요합니다.

## v0.10
- Concept and vocabulary lessons advance directly without quiz results; completion and skip still save progress.
- Muted dark-mode blue palette; light mode unchanged.
- Updated service worker and asset version.
