# ARINOKOTOBA

한국어 화자를 위한 개인 일본어 학습 웹앱입니다. N5~N4 기초 복습과 JLPT N3 대비 문법·어휘 및 활용 연습을 지원합니다.

**현재 배포 버전: v1.5 (2026-12-18)**

## 학습 콘텐츠

| 항목 | 구성 |
|---|---|
| 정규 과정 | 16주, 16 Chapter, 80 Unit (일반 64, 복습 16) |
| 문법 | 205개 |
| 어휘 | 정규 1,280개 + 확장 260개 = 1,540개 |
| 유사 문형 비교 | 13개 그룹 |
| N3 실전 문제 | 140문항 |

하루 1 Unit, 주 5일 학습을 기준으로 구성했습니다. 권장 학습 시간은 15~25분이며 난도에 따라 달라집니다. 공식 JLPT 전체 범위나 독해·청해 모의시험을 대체하지 않습니다.

## 주요 기능

- 정규 학습: 문법 노트, 어휘 학습, 활용 및 어휘 퀴즈, 누적 복습.
- 문법 노트: 주제별 설명, 활용 규칙, 예외, 예문과 한국어 해석, 유사 문형 비교.
- 일반 Unit 어휘 퀴즈: 해당 Unit의 20개 어휘를 각각 최소 2회 출제하고 추가 10문항을 같은 Unit에서 선택합니다. 가능한 경우 다른 유형으로 출제하며 50문항 전체를 섞습니다. 오답 후보는 전체 어휘 및 발음 변형을 활용합니다.
- 복습 Unit: 현재 Chapter 60%, 직전 두 Chapter 30%, 이전 전체 10%를 목표로 출제합니다. 초기 Chapter는 별도 비율을 적용하며 문법은 활용형 출제 가능 항목을 기준으로 합니다.
- 랜덤 트레이닝: 전체 어휘 및 개인 등록 어휘, 문법 활용 연습. N3 실전 트레이닝은 140문항 중 15문항을 선택합니다.
- 의미 기반 활용, 복합 활용, 문맥 완성, 잘못된 활용 찾기 및 혼동 유도 오답. 의미 기반 출제는 검토된 어휘에 적용됩니다.
- 읽기 문제: 실제 단어와 장음·촉음·탁음·반탁음 변형 오답 혼합. 한자와 가나 혼합 표기의 경우 가나만으로 정답이 드러나지 않도록 선택지를 제한합니다.
- 일본어 TTS, 정답·오답 및 버튼 효과음, 효과음 ON/OFF, 콤보 표시.
- 개인 어휘 등록, 검색, 학습 기록, JSON 백업 및 복원, 라이트·다크 모드, PWA.

## GitHub Pages 배포

1. 신규 설치 시 프로젝트 파일을 저장소 루트에 업로드합니다. index.html이 루트에 있어야 합니다.
2. Settings > Pages > Build and deployment에서 Deploy from a branch를 선택하고 main / (root)를 지정합니다.
3. 기존 설치의 업데이트는 학습 기록을 JSON으로 백업한 뒤 변경·추가된 파일만 동일 경로에 덮어쓰고 Commit합니다.
4. 배포 완료 후 앱을 다시 열어 버전, 콘텐츠 및 학습 기록을 확인합니다.

## 로컬 실행 및 테스트

Python 3가 설치된 환경에서 프로젝트 폴더로 이동하여 `python3 -m http.server 8000` 실행 후 http://localhost:8000 접속. HTML 파일을 직접 열면 JSON fetch가 차단될 수 있습니다.

Node.js 18 이상에서 `npm test` 실행. 외부 패키지 설치는 필요하지 않습니다.

## 파일 구조

- `index.html`, `style.css`, `app.js`: UI 및 학습 흐름
- `conjugation.js`, `expression-quiz.js`: 활용형 및 의미 기반 출제
- `review.js`: 복습 계획 및 읽기 변형
- `data/vocabulary.json`, `data/grammar.json`, `data/curriculum.json`: 정규 학습 데이터
- `data/comparison-index.json`, `data/expansion-metadata.json`, `data/master-metadata.json`: 비교 및 콘텐츠 관리 데이터
- `data/n3-practice.json`: N3 실전 문제
- `personal.js`, `notes.js`: 개인 어휘 및 노트 관련 모듈
- `conjugation-table.html`: 기존 A4 참고표
- `sw.js`, `manifest.webmanifest`, `icon-*.png`: PWA, 캐시 및 아이콘
- `tests/`: 자동화 테스트
- `PRD.md`: 초기 요구사항 (현재 구현과 차이가 있을 수 있음)

## 콘텐츠 및 기록 관리

고유 ID를 유지하고 정규 콘텐츠는 curriculum의 grammarIds/vocabularyIds에 연결합니다. 확장 어휘는 정규 Unit에 추가하지 않습니다. verbGroup은 1/2/3, partOfSpeech는 noun/na/i/verb입니다. conjugationOverrides는 활용형 ID를 키로, 허용 답안 문자열 배열을 값으로 사용합니다. 기존 ID 변경은 학습 기록에 영향을 줄 수 있습니다.

학습 기록과 개인 어휘는 localStorage에 저장됩니다. 계정 및 서버 동기화는 지원하지 않습니다. 백업 복원은 기존 기록을 교체하므로 주의하세요. 캐시 갱신을 위해 학습 기록을 삭제할 필요는 없습니다.

## 구현 및 검수 범위

- 외부 의존성 없는 ES modules + JSON 정적 웹앱입니다. 별도 빌드 과정은 없습니다.
- 콘텐츠는 자체 작성 및 검수 자료이며 외부 사전·교재와 전수 대조하지 않았습니다. 전체 자동 생성 문제의 언어적 정확성도 전수 검증되지 않았습니다.
- v1.5 최종 수정본의 JavaScript 구문 및 ZIP 무결성 검사는 통과했으나 전체 64개 일반 Unit 출제 검사는 시간 초과로 완료하지 못했습니다.
- 모바일 실기기, 전체 UI E2E, TTS 및 오프라인 동작은 별도 확인이 필요합니다. TTS는 기기에서 지원하는 일본어 음성에 의존합니다.

## v1.5
- 知る의 인지와 상태 용법 구분 및 예문 보완.
- 의미 기반 활용, 복합 활용, 문맥 완성 31문항, 잘못된 활용 찾기 및 품사·동사 그룹 혼동 오답 추가.
- 읽기·표기 문제의 가나 단서 제한, 발음 변형 오답 혼합.
- 일반 Unit 어휘 50문항을 당일 어휘로 제한. 기존 출제 조건에 맞지 않는 미완료 퀴즈 세션은 재생성하며 완료 기록은 유지.

## v1.4
- 문법 205개 본문 재구성 및 주제별 설명, 활용표, 예외와 비교 레이아웃 개선.
- 타이틀별 카드 구성, 규칙 강조와 예시 구분, 동일 활용 규칙 그룹화, 1그룹 어미별 예시 보강.
- 정답·오답 및 일반 버튼 효과음, 설정 ON/OFF, 콤보 강조, 이전 Lesson 아이콘 및 N3 트레이닝 아이콘 개선.

## v1.3
- 문법 노트 표시 구조, 고딕체, 활용 예시 영역 및 소제목 개선.
- OS 뒤로가기와 앱 내 이동 이력 연결, 홈 화면에서만 당겨서 새로고침 허용.
- 앱 아이콘 강조선 수정.

## v1.2
- 16주 정규 과정과 확장 어휘 통합, 문법 205개 및 어휘 1,540개 구성.
- 독립 검수 지적 사항 반영, 유사 문형 비교, N3 실전 문제 140문항 추가.
- 어휘 50문항 및 누적 복습 가중치, 관련 어휘 기반 오답 개선.

## 이전 버전 변경 이력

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
