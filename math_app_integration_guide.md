# math-app ➔ LMS 자동 임베딩 & 데이터 통합 SDK 및 연동 가이드

본 문서는 **math-app** 프로젝트에서 개발하는 모든 수학 탐구 웹 애플리케이션을 영서중학교 **MathLab 스타일 LMS (`mathlab-lms`)**에 **자동 임베딩**하고, 학생들이 실습 중 생성한 모든 산출물/답안/점수/데이터를 **LMS DB 및 구글 시트/구글 드라이브**로 자동 수집·통합하기 위한 기술 연동 규격서입니다.

---

## 1. 개요 및 동작 원리

LMS는 HTML5 `iframe` 내장 기술 및 `window.postMessage` 프로토콜 기반의 **MathLMSBridge SDK**를 통해 외부 `math-app`과 실시간 양방향 통신을 수행합니다.

```mermaid
sequenceDiagram
    autonumber
    participant Student as 학생 (LMS 접속)
    participant LMS as MathLab LMS Shell
    participant MathApp as math-app (외부 웹 앱 iframe)
    participant CloudDB as 구글 시트 & 드라이브 DB

    Student->>LMS: 1. 탐구활동 페이지 진입
    LMS->>MathApp: 2. iframe으로 math-app 자동 임베딩
    LMS->>MathApp: 3. INIT_STUDENT (학생 정보: 학번, 이름, 학년, 반) 전송
    Student->>MathApp: 4. 수학 탐구 및 시뮬레이션 조작 수행
    Student->>MathApp: 5. [제출하기] 클릭
    MathApp->>LMS: 6. postMessage (MATH_LMS_SUBMIT: 활동명, 답안, 점수, 세부데이터)
    LMS->>CloudDB: 7. 구글 시트 [탐구활동결과] 탭 & 구글 드라이브 자동 저장
    LMS->>Student: 8. 제출 완료 알림 및 실시간 대시보드 반영
```

---

## 2. math-app 개발 시 브릿지 연동 방법 (2가지 방법)

### 방법 A: `math-lms-bridge.js` 스크립트 포함 (추천)

`math-app` 프로젝트의 HTML 파일에 제공되는 `math-lms-bridge.js` 파일만 추가하면 자동으로 핸드셰이크 요청 및 데이터 제출 메서드가 준비됩니다.

```html
<!-- HTML head 또는 body 하단에 연동 브릿지 스크립트 추가 -->
<script src="https://mathlab-lms-9fdt.vercel.app/js/math-lms-bridge.js"></script>

<script>
  // 1. LMS 초기화 및 로그인한 학생 정보 수신
  MathLMSBridge.init({
    onStudentInfo: function(student) {
      console.log('LMS 학생 로그인 정보:', student.name, student.id, student.grade, student.classNum);
      // 예: 화면에 학생 이름을 표시하거나 개별 맞춤 탐구 상태 로드
    }
  });

  // 2. 학생이 탐구 완료 후 결과 제출 시 실행하는 함수
  function onStudentCompleteExploration() {
    MathLMSBridge.submitResult({
      activityTitle: '[math-app] 삼각비의 활용 - 건물의 높이 구하기 실습',
      answerText: 'tan(45°)=1 및 tan(30°)=0.5773을 이용하여 건물 높이 H=15.7m 유도 완료',
      score: 100,
      details: {
        angleA: 45,
        angleB: 30,
        calculatedHeight: 15.7
      }
    });
  }
</script>
```

---

### 방법 B: 순수 JavaScript `postMessage` 연동 (라이브러리 미사용 시)

별도의 라이브러리 파일 없이 순수 JS로도 100% 연동 가능합니다.

#### ① 학생 정보 요청 (Handshake)
`math-app`이 로드될 때 상위 LMS 부모 창으로 학생 정보를 요청합니다.

```javascript
window.parent.postMessage({ type: 'MATH_LMS_REQUEST_STUDENT_INFO' }, '*');

// LMS 부모 창으로부터 학생 정보 응답 수신
window.addEventListener('message', function(event) {
  if (event.data && event.data.type === 'MATH_LMS_INIT_STUDENT') {
    var student = event.data.student;
    console.log('수신된 학생 정보:', student); // { id: '20328', name: '홍길동', grade: '2', classNum: '3' }
  }
});
```

#### ② 탐구 결과 제출 및 LMS DB 자동 통합
학생이 결과를 제출할 때 아래 구조로 `postMessage`를 발송합니다.

```javascript
const targetOrigin = 'https://curlymath-lms.web.app'; // 검증된 부모 LMS 출처 지정 ('*' 사용 금지)
window.parent.postMessage({
  type: 'MATH_LMS_SUBMIT',
  activityTitle: '[탐구 단원명] 2학년 수학 이차함수 그래퍼',
  answerText: 'y = 2x^2 - 4x + 1 꼭짓점 (1, -1)',
  score: 100,
  details: { a: 2, b: -4, c: 1, vertex: [1, -1] }
}, targetOrigin);
```

---

## 3. LMS에 신규 math-app 웹 앱을 자동/수동 임베딩하는 방법

### 1) URL 파라미터를 이용한 허용 출처 임베딩 (URL Auto-Embed)
LMS 접속 주소 뒤에 `embed_url`과 `title` 파라미터를 부여하면, **허용된 공식 출처(`https://sjylim0829-commits.github.io` 등)** 에 한하여 해당 `math-app`이 LMS 탐구실에 실행됩니다.

**예시 URL**:
```text
https://curlymath-lms.web.app/?embed_url=https://sjylim0829-commits.github.io/redbook-math-app/g2_geometry.html&title=삼각형의성질
```

### 2) 교사 대시보드에서 등록 (Manual Embed)
1. 영서중 수학 LMS (`https://curlymath-lms.web.app/`) 교사 서버 인증으로 접속
2. `탐구 과제 배포` 탭 클릭
3. 허용 출처에 배포된 **웹 앱 URL** 주소 입력 후 등록 ➔ Firebase 클라우드 동기화 및 학생 탐구실에 공유

---

## 4. 수집된 학생 데이터 통합 저장 위치

`math-app` 웹 앱에서 전송된 자료는 Firebase 서버 인증을 거쳐 안전하게 저장됩니다:

1. **Firebase Cloud Firestore (`redbook-math-lms`)**: 서명된 Firebase ID 토큰 검증 후 단원별 진도(`g1_progress`, `lms_progress`) 및 과제 제출 기록(`lms_submissions`)에 통합 기록됩니다.
