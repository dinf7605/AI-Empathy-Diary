# 🌸 AI 공감 다이어리 (AI Empathy Diary)

> **오늘 있었던 일을 한 줄로 들려주세요. AI가 당신의 마음에 가만히 귀를 기울이고, 따뜻한 온기를 담아 위로와 공감의 편지를 전합니다.**

---

## 🌟 프로젝트 소개
**AI 공감 다이어리**는 바쁜 일상 속에서 사용자가 작성한 단 한 줄의 일기를 분석해 감정을 진단하고, 이에 맞는 시각적 힐링과 마음을 울리는 공감 메시지를 제공하는 아날로그 감성의 웰니스 웹 애플리케이션입니다.

이 프로젝트는 **백엔드(Backend)**, **프론트엔드(Frontend)**, **QA(Quality Assurance)** 전문 영역을 가진 **3종의 AI 서브에이전트 팀**이 유기적으로 협업하여 기획부터 최종 코드 수정 및 품질 검증까지 완수한 AI 기반 협업 개발의 결과물입니다.

---

## 🛠️ 기술 스택 (Tech Stack)

* **Backend**: Node.js, Express, dotenv, cors, node-fetch
* **Frontend**: Vanilla HTML5, CSS3 (CSS Variables, Keyframe Animations), JavaScript (ES6 Fetch API)
* **AI Integration**: OpenRouter API, DeepSeek V3 (무료/유료 모델 유연 연동)
* **Design Aesthetic**: Cozy Warm HSL Palette, Neumorphism / Glassmorphic Book Layout, Gowun Batang Font

---

## 👥 멀티 에이전트 협업 체계 (Multi-Agent Team)

이 프로젝트는 세 명의 가상 에이전트가 각자의 테마 색상을 바탕으로 빌드 및 보완에 참여했습니다.

```mermaid
graph TD
    User([일기 한 줄 입력]) --> FE[🎨 Frontend: index.html UI]
    FE -->|API 호출| BE[💻 Backend: server.js]
    BE -->|OpenRouter API| DeepSeek[🤖 DeepSeek V3 모델]
    DeepSeek -->|감정 & 공감 JSON 반환| BE
    BE -->|CORS 허용 응답| FE
    FE -->|감정 연동 그라데이션 및 엽서 렌더링| User
    
    subgraph QA 검증 & 보완
        QA[🧪 QA Engineer] -->|비주얼 버그 수리| FE
        QA -->|입력 밸리데이션 강화| FE
        QA -->|에러 힐링 폴백 보강| BE
    end
```

| 에이전트 | 테마 색상 | 담당 역할 및 기여 |
| :--- | :---: | :--- |
| **백엔드 개발자**<br>(`backend`) | **Blue** | • `.env` 보안 로더 구성 및 API 호출 프록시 서버 설계<br>• 불안정하게 끊길 수 있는 무료 API를 위해 **다중 모델 폴백(Fallback) 엔진** 구축<br>• 정교한 JSON 응답 규격 가드 설계 |
| **프론트엔드 개발자**<br>(`frontend`) | **Green** | • 웜 베이지 & 소프트 크림 테마 기반의 양장본 아날로그 책 레이아웃 디자인<br>• 기쁨, 슬픔, 분노, 불안, 평온, 피로 감정에 연동되는 6대 파스텔 그라데이션 및 호버 이펙트<br>• 로컬 실행(`file:///`)도 완벽 지원하는 스마트 호스트 판별 코드 내장 |
| **품질 보증 엔지니어**<br>(`qa`) | **Yellow** | • 6대 감정 상황 시나리오 무결성 테스트 검증<br>• 페이지 리셋 시 게이지 바 잔상이 남아있던 비주얼 글리치 버그 완전 격파<br>• 시스템 에러 시 힐링 초승달 이모지와 Cozy Brown 테마의 감성적 에러 UI 보강 |

---

## 📂 폴더 구조 (Directory Structure)

```text
StudyCh06-1/
├── package.json         # Node.js 종속 패키지 리스트
├── server.js            # Express 서버 및 OpenRouter 연동 백엔드
├── .env                 # API 키 및 환경 변수 보관 (※ gitignore 권장)
├── README.md            # 프로젝트 소개서 (본 파일)
└── public/
    └── index.html       # Cozy 일기장 프론트엔드 단일 웹페이지
```

---

## 🚀 시작하기 (Getting Started)

### 1. 환경 설정 및 API Key 기입
1. 프로젝트 루트 폴더에 `.env` 파일을 확인합니다. (없다면 생성합니다.)
2. 아래와 같이 OpenRouter API Key를 입력합니다:
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   ```
   *(※ 기입하지 않아도 기본 탑재된 실습용 `Studykey` 키가 안전하게 적용되도록 폴백 처리되어 있습니다.)*

### 2. 패키지 설치 및 실행
터미널을 열고 아래 명령어를 순서대로 입력합니다.

```bash
# 1. 라이브러리 설치
npm install

# 2. 서버 실행
npm start
```
서버 가동이 성공하면 브라우저에서 **`http://localhost:3000`**으로 접속합니다.

### 3. 로컬 파일 단독 실행 (선택 사항)
서버를 구동하지 않고 `public/index.html` 파일을 마우스 우클릭하여 브라우저로 직접 실행(`file:///` 프로토콜)하더라도, 내장된 스마트 호스트 판별 코드를 통해 로컬 서버와 원활히 통신을 주고받아 정상 작동합니다.

---

## 🌸 감정별 시각 효과 (Visual Gradients)

다이어리에 일기를 작성하면, 분석된 감정에 따라 아날로그 엽서 디자인 뒤편으로 은은하고 부드러운 그라데이션 오버레이가 1.8초 동안 호흡하듯 물들어갑니다.

* **✨ 기쁨**: 은은한 소프트 골드 & 웜 피치
* **☔ 슬픔**: 차분한 파스텔 라벤더 & 더스티 블루
* **🔥 분노**: 은은한 페일 로즈 & 소프트 테라코타
* **🍃 불안**: 마음을 차분히 해주는 세이지 그린 & 소프트 그레이
* **🌸 평온**: 아늑한 샌드 베이지 & 아이보리
* **🌙 피로**: 휴식을 권하는 더스티 퍼플 & 소프트 애쉬 그레이
