/**
 * Math LMS - Unified Firebase Cloud Backend Engine (Zero Plaintext Passwords, Zero Direct DB Anon Writes)
 * Primary Project: redbook-math-lms (Seoul asia-northeast3)
 */

const FIREBASE_WEB_API_KEY = 'AIzaSyCLhCUB-EUswYmdOlMetGBtN3L1wqXpZBY';
const FIREBASE_AUTH_URL = 'https://asia-northeast3-redbook-math-lms.cloudfunctions.net/authG1';
const FIREBASE_REGISTER_URL = 'https://asia-northeast3-redbook-math-lms.cloudfunctions.net/registerStudent';
const FIREBASE_LMS_API_URL = 'https://asia-northeast3-redbook-math-lms.cloudfunctions.net/lmsApi';
const FIREBASE_TIMEOUT_MS = 12000;

const LOCAL_STORAGE_KEY_STUDENTS = 'mathlab_students_cache';
const LOCAL_STORAGE_KEY_PROGRESS = 'mathlab_progress_cache';
const LOCAL_STORAGE_KEY_SUBMISSIONS = 'mathlab_submissions_cache';
const LOCAL_STORAGE_KEY_ACTIVITIES = 'mathlab_registered_activities';
const LOCAL_STORAGE_KEY_SYLLABUS = 'mathlab_syllabus_checklist_cache';
const SESSION_STORAGE_KEY_ID_TOKEN = 'curlymath_fb_id_token';
const SESSION_STORAGE_KEY_REFRESH_TOKEN = 'curlymath_fb_refresh_token';
const SESSION_STORAGE_KEY_TOKEN_EXP = 'curlymath_fb_id_token_exp';

const REDBOOK_PAGES_BASE_URL = 'https://sjylim0829-commits.github.io/redbook-math-app/';

const ALLOWED_EMBED_ORIGINS = [
  'https://sjylim0829-commits.github.io',
  'https://redbook-math-lms.web.app',
  'https://redbook-math-lms.firebaseapp.com',
  'https://curlymath-lms.web.app',
  'https://curlymath-lms.firebaseapp.com',
  'https://curlymath.vercel.app',
  'https://mathlab-lms-9fdt.vercel.app'
];

const OFFICIAL_UNIT_ACTIVITIES = [
  // 중학교 1학년 (1~8단원 · YBM 2022 개정)
  {
    id: 'act-g1-u1',
    title: '[1학년] 1. 소인수분해',
    grade: '1학년전용',
    targetGrade: '1',
    url: REDBOOK_PAGES_BASE_URL + 'g1_unit1_prime.html',
    desc: '에라토스테네스의 체, 거듭제곱과 소인수분해 트리, 최대공약수·최소공배수 (62개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g1-u2',
    title: '[1학년] 2. 정수와 유리수',
    grade: '1학년전용',
    targetGrade: '1',
    url: REDBOOK_PAGES_BASE_URL + 'g1_unit2_integers.html',
    desc: '수직선과 절댓값, 대소 관계, 셈돌 모델 기반 사칙계산과 혼합계산 (79개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g1-u3',
    title: '[1학년] 3. 문자와 식',
    grade: '1학년전용',
    targetGrade: '1',
    url: REDBOOK_PAGES_BASE_URL + 'g1_unit3_expressions.html',
    desc: '문자의 사용과 식의 값, 대수 타일 일차식 계산, 양팔 저울 일차방정식 풀이와 활용 (74개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g1-u4',
    title: '[1학년] 4. 좌표평면과 그래프',
    grade: '1학년전용',
    targetGrade: '1',
    url: REDBOOK_PAGES_BASE_URL + 'g1_coordinate.html',
    desc: '순서쌍과 사분면, 실생활 그래프 해석, 정비례 직선과 반비례 곡선 탐구 (59개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g1-u5',
    title: '[1학년] 5. 도형의 기초',
    grade: '1학년전용',
    targetGrade: '1',
    url: REDBOOK_PAGES_BASE_URL + 'g1_ch5_geometry_base.html',
    desc: '점·선·면과 각, 평면·공간의 위치 관계, 평행선, 기본 작도와 삼각형의 합동 (82개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g1-u6',
    title: '[1학년] 6. 평면도형',
    grade: '1학년전용',
    targetGrade: '1',
    url: REDBOOK_PAGES_BASE_URL + 'g1_ch6_plane_figures.html',
    desc: '다각형의 내각·외각의 합과 대각선 개수, 원과 부채꼴의 호의 길이·넓이 (70개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g1-u7',
    title: '[1학년] 7. 입체도형',
    grade: '1학년전용',
    targetGrade: '1',
    url: REDBOOK_PAGES_BASE_URL + 'g1_ch7_solid_figures.html',
    desc: '다면체·정다면체 3D 회전과 전개도, 회전체 단면, 기둥·뿔·구의 겉넓이와 부피 (63개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g1-u8',
    title: '[1학년] 8. 자료의 정리와 해석',
    grade: '1학년전용',
    targetGrade: '1',
    url: REDBOOK_PAGES_BASE_URL + 'g1_ch8_statistics.html',
    desc: '대푯값(평균·중앙값·최빈값), 줄기와 잎 그림, 도수분포표·히스토그램·상대도수 (53개 활동)',
    type: 'gas'
  },
  // 중학교 2학년 (1~8단원 · 동아출판)
  {
    id: 'act-g2-u1',
    title: '[2학년] 1. 유리수와 순환소수',
    grade: '2학년전용',
    targetGrade: '2',
    url: REDBOOK_PAGES_BASE_URL + 'g2_ch1_rational.html',
    desc: '유리수의 소수 표현, 유한소수·순환소수 판별, 순환소수의 분수 변환 탐구 (53개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g2-u2',
    title: '[2학년] 2. 식의 계산',
    grade: '2학년전용',
    targetGrade: '2',
    url: REDBOOK_PAGES_BASE_URL + 'g2_ch2_polynomial.html',
    desc: '지수법칙(합·곱·차·분배), 단항식의 곱셈과 나눗셈, 다항식의 사칙계산 (86개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g2-u3',
    title: '[2학년] 3. 부등식과 연립방정식',
    grade: '2학년전용',
    targetGrade: '2',
    url: REDBOOK_PAGES_BASE_URL + 'g2_ch3_inequality.html',
    desc: '부등식의 성질과 일차부등식 풀이·활용, 연립일차방정식의 가감법·대입법과 활용 (83개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g2-u4',
    title: '[2학년] 4. 일차함수와 그래프',
    grade: '2학년전용',
    targetGrade: '2',
    url: REDBOOK_PAGES_BASE_URL + 'g2_ch4_linear_function.html',
    desc: '함수의 뜻, 기울기와 절편, 그래프의 성질, 일차함수 식 구하기와 연립방정식 교점 (92개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g2-u5',
    title: '[2학년] 5. 삼각형의 성질',
    grade: '2학년전용',
    targetGrade: '2',
    url: REDBOOK_PAGES_BASE_URL + 'g2_geometry.html',
    desc: '이등변삼각형의 성질과 조건, 직각삼각형의 RHA·RHS 합동, 삼각형의 외심과 내심 (59개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g2-u6',
    title: '[2학년] 6. 사각형의 성질',
    grade: '2학년전용',
    targetGrade: '2',
    url: REDBOOK_PAGES_BASE_URL + 'g2_ch6_quadrilateral.html',
    desc: '평행사변형의 성질과 조건, 직사각형·마름모·정사각형·등변사다리꼴과 등적변형 (59개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g2-u7',
    title: '[2학년] 7. 도형의 닮음과 피타고라스 정리',
    grade: '2학년전용',
    targetGrade: '2',
    url: REDBOOK_PAGES_BASE_URL + 'g2_ch7_similarity.html',
    desc: '도형의 닮음과 닮음 조건(SSS·SAS·AA), 평행선과 선분의 길이의 비, 무게중심과 피타고라스 정리 (74개 활동)',
    type: 'gas'
  },
  {
    id: 'act-g2-u8',
    title: '[2학년] 8. 경우의 수와 확률',
    grade: '2학년전용',
    targetGrade: '2',
    url: REDBOOK_PAGES_BASE_URL + 'g2_ch8_probability.html',
    desc: '사건과 경우의 수(합·곱의 법칙), 확률의 뜻과 성질, 확률의 덧셈·곱셈 계산 시뮬레이션 (60개 활동)',
    type: 'gas'
  }
];

function stripStudentSecrets(student) {
  if (!student || typeof student !== 'object') return null;
  const id = String(student.id || '').trim();
  const name = String(student.name || '').trim();
  if (!id || !name) return null;
  return {
    id,
    name,
    grade: String(student.grade || id.charAt(0) || '1').trim(),
    classNum: String(student.classNum || student.class_num || '1').trim(),
    isRegistered: student.isRegistered !== false,
    status: student.status || 'in-progress',
    score: Number(student.score || 0),
    createdAt: String(student.createdAt || student.created_at || '')
  };
}

const CloudDB = {
  signupConfig: { signupOpen: true, enforceRoster: true },

  /**
   * Immediately scrub any legacy plaintext `password` fields left in localStorage caches (`A1-3`).
   */
  sanitizeLegacyLocalStorage() {
    try {
      const rawStudents = localStorage.getItem(LOCAL_STORAGE_KEY_STUDENTS);
      if (rawStudents) {
        const parsed = JSON.parse(rawStudents);
        if (Array.isArray(parsed)) {
          const hadPassword = parsed.some((item) => item && ('password' in item || 'passwordHash' in item));
          const scrubbed = parsed.map(stripStudentSecrets).filter(Boolean);
          if (hadPassword) {
            localStorage.setItem(LOCAL_STORAGE_KEY_STUDENTS, JSON.stringify(scrubbed));
          }
        }
      }
      const rawUser = localStorage.getItem('curlymath_session_user');
      if (rawUser) {
        const u = JSON.parse(rawUser);
        if (u && typeof u === 'object' && ('password' in u || 'passwordHash' in u)) {
          delete u.password;
          delete u.passwordHash;
          localStorage.setItem('curlymath_session_user', JSON.stringify(u));
        }
      }
    } catch (_e) {}
  },

  isAllowedActivityOrigin(origin) {
    const clean = String(origin || '').trim();
    if (!clean || clean === 'null') return false;
    if (ALLOWED_EMBED_ORIGINS.includes(clean)) return true;
    if (typeof window !== 'undefined' && window.location) {
      if (clean === window.location.origin) return true;
      if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(window.location.origin)) {
        return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(clean);
      }
    }
    return false;
  },

  isAllowedActivityUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return false;
    const trimmed = rawUrl.trim();
    if (!trimmed) return false;
    if (/^(javascript|data|vbscript|file):/i.test(trimmed)) return false;
    try {
      const base = (typeof window !== 'undefined' && window.location) ? window.location.origin : 'https://curlymath-lms.web.app';
      const parsed = new URL(trimmed, base);
      return this.isAllowedActivityOrigin(parsed.origin);
    } catch (_e) {
      return false;
    }
  },

  getTargetOriginForUrl(rawUrl) {
    try {
      const base = (typeof window !== 'undefined' && window.location) ? window.location.origin : 'https://curlymath-lms.web.app';
      const parsed = new URL(String(rawUrl || '').trim(), base);
      return this.isAllowedActivityOrigin(parsed.origin) ? parsed.origin : null;
    } catch (_e) {
      return null;
    }
  },

  // --- Firebase Custom Token -> Signed ID Token Exchange & Refresh ---
  async exchangeCustomTokenForIdToken(customToken) {
    if (!customToken) return null;
    try {
      const res = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithCustomToken?key=${FIREBASE_WEB_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: customToken, returnSecureToken: true })
        }
      );
      if (!res.ok) return null;
      const data = await res.json();
      if (data && data.idToken) {
        const expMs = Date.now() + (Math.max(300, Number(data.expiresIn || 3600) - 120) * 1000);
        try {
          sessionStorage.setItem(SESSION_STORAGE_KEY_ID_TOKEN, data.idToken);
          if (data.refreshToken) sessionStorage.setItem(SESSION_STORAGE_KEY_REFRESH_TOKEN, data.refreshToken);
          sessionStorage.setItem(SESSION_STORAGE_KEY_TOKEN_EXP, String(expMs));
        } catch (_e) {}
        return data.idToken;
      }
    } catch (err) {
      console.warn('[CloudDB] CustomToken exchange warning:', err);
    }
    return null;
  },

  async getValidIdToken() {
    try {
      const cachedToken = sessionStorage.getItem(SESSION_STORAGE_KEY_ID_TOKEN);
      const expMs = Number(sessionStorage.getItem(SESSION_STORAGE_KEY_TOKEN_EXP) || 0);
      if (cachedToken && expMs > Date.now()) {
        return cachedToken;
      }
      const refreshToken = sessionStorage.getItem(SESSION_STORAGE_KEY_REFRESH_TOKEN);
      if (refreshToken) {
        const res = await fetch(
          `https://securetoken.googleapis.com/v1/token?key=${FIREBASE_WEB_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(refreshToken)}`
          }
        );
        if (res.ok) {
          const data = await res.json();
          if (data && data.id_token) {
            const nextExp = Date.now() + (Math.max(300, Number(data.expires_in || 3600) - 120) * 1000);
            sessionStorage.setItem(SESSION_STORAGE_KEY_ID_TOKEN, data.id_token);
            if (data.refresh_token) sessionStorage.setItem(SESSION_STORAGE_KEY_REFRESH_TOKEN, data.refresh_token);
            sessionStorage.setItem(SESSION_STORAGE_KEY_TOKEN_EXP, String(nextExp));
            return data.id_token;
          }
        }
      }
      if (typeof App !== 'undefined' && App.getFirebaseCustomToken) {
        const ct = App.getFirebaseCustomToken();
        if (ct) {
          return await this.exchangeCustomTokenForIdToken(ct);
        }
      }
    } catch (_e) {}
    return null;
  },

  clearAuthTokens() {
    try {
      sessionStorage.removeItem(SESSION_STORAGE_KEY_ID_TOKEN);
      sessionStorage.removeItem(SESSION_STORAGE_KEY_REFRESH_TOKEN);
      sessionStorage.removeItem(SESSION_STORAGE_KEY_TOKEN_EXP);
    } catch (_e) {}
  },

  getStudentsFromLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY_STUDENTS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.map(stripStudentSecrets).filter(Boolean);
        }
      }
    } catch (_e) {}
    return [];
  },

  saveStudentsToLocal(students) {
    try {
      const scrubbed = Array.isArray(students) ? students.map(stripStudentSecrets).filter(Boolean) : [];
      localStorage.setItem(LOCAL_STORAGE_KEY_STUDENTS, JSON.stringify(scrubbed));
    } catch (_e) {}
  },

  getProgressFromLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY_PROGRESS);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : null;
      }
    } catch (_e) {}
    return null;
  },

  saveProgressToLocal(progressList) {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_PROGRESS, JSON.stringify(progressList));
    } catch (_e) {}
  },

  getSubmissionsFromLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY_SUBMISSIONS);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch (_e) {}
    return [];
  },

  saveSubmissionToLocal(submission) {
    if (!submission) return;
    try {
      const list = this.getSubmissionsFromLocal();
      list.unshift(submission);
      localStorage.setItem(LOCAL_STORAGE_KEY_SUBMISSIONS, JSON.stringify(list));
    } catch (_e) {}
  },

  async _postFirebaseEndpoint(url, payload, idToken = null) {
    let lastErr = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), FIREBASE_TIMEOUT_MS);
      try {
        const headers = {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        };
        if (idToken) {
          headers['Authorization'] = `Bearer ${idToken}`;
        }
        const res = await fetch(url, {
          method: 'POST',
          headers,
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        clearTimeout(timer);
        const data = await res.json().catch(() => null);
        if (res.ok && data && data.success) {
          return { ok: true, status: res.status, data };
        }
        if (res.status >= 400 && res.status < 500 && res.status !== 408) {
          return {
            ok: false,
            definitive: true,
            status: res.status,
            errorType: (data && data.errorType) || (res.status === 409 ? 'already_exists' : 'client_error'),
            message: (data && data.message) || '요청을 처리할 수 없습니다. 입력 내용을 확인해 주세요.'
          };
        }
        lastErr = new Error((data && data.message) || `HTTP ${res.status}`);
      } catch (err) {
        clearTimeout(timer);
        lastErr = err;
      }
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 450));
      }
    }
    return {
      ok: false,
      definitive: false,
      status: 0,
      errorType: 'network',
      message: '서버 응답이 지연되고 있습니다. 네트워크 연결을 확인한 뒤 다시 시도해 주세요.',
      error: lastErr
    };
  },

  async callLmsApi(action, payload = {}, requireAuth = true) {
    let idToken = null;
    if (requireAuth) {
      idToken = await this.getValidIdToken();
      if (!idToken) {
        return { ok: false, definitive: true, status: 401, errorType: 'unauthorized', message: '인증 세션이 만료되었습니다. 다시 로그인해 주세요.' };
      }
    }
    return await this._postFirebaseEndpoint(FIREBASE_LMS_API_URL, { action, ...payload }, idToken);
  },

  async authenticateTeacherFirebase(password) {
    const cleanPw = String(password || '').trim();
    if (!cleanPw) {
      return { ok: false, definitive: true, errorType: 'invalid_input', message: '교사 비밀번호를 입력해 주세요.' };
    }
    const res = await this._postFirebaseEndpoint(FIREBASE_AUTH_URL, {
      mode: 'teacher',
      password: cleanPw
    });
    if (res.ok && res.data && res.data.user) {
      if (res.data.customToken) {
        await this.exchangeCustomTokenForIdToken(res.data.customToken);
      }
      return {
        ok: true,
        user: res.data.user,
        customToken: res.data.customToken || null,
        message: res.data.message || '교사 인증이 완료되었습니다.'
      };
    }
    return res;
  },

  async authenticateStudentFirebase(studentId, password) {
    const cleanId = String(studentId || '').trim();
    const cleanPw = String(password || '').trim();
    if (!cleanId || !cleanPw) {
      return { ok: false, definitive: true, errorType: 'invalid_input', message: '학번과 비밀번호를 모두 입력해 주세요.' };
    }
    const res = await this._postFirebaseEndpoint(FIREBASE_AUTH_URL, {
      mode: 'student',
      studentId: cleanId,
      password: cleanPw
    });
    if (res.ok && res.data && res.data.user) {
      if (res.data.customToken) {
        await this.exchangeCustomTokenForIdToken(res.data.customToken);
      }
      return {
        ok: true,
        user: res.data.user,
        customToken: res.data.customToken || null,
        message: res.data.message || `환영합니다, ${res.data.user.name}님!`
      };
    }
    return res;
  },

  async registerStudent(newStudent) {
    if (!newStudent || !newStudent.id) {
      return { success: false, errorType: 'invalid_input', message: '학번을 입력해 주세요.' };
    }
    const cleanStudent = {
      id: String(newStudent.id).trim(),
      name: String(newStudent.name || '').trim(),
      grade: Number(newStudent.grade || String(newStudent.id).trim().charAt(0) || 1),
      classNum: Number(newStudent.classNum || 1),
      password: String(newStudent.password || '').trim()
    };

    const fbRes = await this._postFirebaseEndpoint(FIREBASE_REGISTER_URL, cleanStudent);
    if (!fbRes.ok) {
      return {
        success: false,
        errorType: fbRes.errorType || 'register_failed',
        message: fbRes.message || '계정 등록 중 오류가 발생했습니다.'
      };
    }

    const customToken = (fbRes.data && fbRes.data.customToken) || null;
    if (customToken) {
      await this.exchangeCustomTokenForIdToken(customToken);
    }

    const canonicalUser = (fbRes.data && fbRes.data.user) ? fbRes.data.user : {
      id: cleanStudent.id,
      name: cleanStudent.name,
      grade: String(cleanStudent.grade),
      classNum: String(cleanStudent.classNum),
      role: 'student',
      authProvider: 'firebase_claims'
    };

    return {
      success: true,
      user: canonicalUser,
      customToken,
      message: (fbRes.data && fbRes.data.message) || `${canonicalUser.name} 학생 계정이 등록되었습니다.`
    };
  },

  /**
   * Fetch LMS state:
   * - Unauthenticated / Student: loads public curriculum bootstrap ONLY (zero student roster / zero PII).
   * - Authenticated Teacher: loads password-free roster, submissions, signup toggle, and curriculum via `lmsApi`.
   */
  async fetchStudents() {
    this.sanitizeLegacyLocalStorage();
    const currentUser = (typeof AppState !== 'undefined' && AppState.currentUser) ? AppState.currentUser : null;

    if (currentUser && currentUser.role === 'teacher') {
      const res = await this.callLmsApi('getTeacherDashboard', {}, true);
      if (res.ok && res.data) {
        const cleanedStudents = (res.data.students || []).map(stripStudentSecrets).filter(Boolean);
        this.saveStudentsToLocal(cleanedStudents);

        if (res.data.signupConfig) {
          this.signupConfig = res.data.signupConfig;
        }

        if (Array.isArray(res.data.syllabusChecklist) && res.data.syllabusChecklist.length > 0) {
          try {
            localStorage.setItem(LOCAL_STORAGE_KEY_SYLLABUS, JSON.stringify(res.data.syllabusChecklist));
          } catch (_e) {}
          if (typeof ProgressModule !== 'undefined' && ProgressModule.updateFromSheet) {
            ProgressModule.updateFromSheet(res.data.syllabusChecklist);
          }
        }

        if (Array.isArray(res.data.submissions)) {
          const mappedSubs = res.data.submissions.map((sub) => ({
            studentId: String(sub.studentId || ''),
            studentName: String(sub.studentName || ''),
            grade: String(sub.grade || '1'),
            classNum: String(sub.classNum || '1'),
            activityTitle: String(sub.activityTitle || ''),
            answerText: String(sub.answerText || ''),
            score: Number(sub.score || 100),
            submittedAt: sub.submittedAt ? new Date(sub.submittedAt).toLocaleString('ko-KR') : ''
          }));
          try {
            localStorage.setItem(LOCAL_STORAGE_KEY_SUBMISSIONS, JSON.stringify(mappedSubs));
          } catch (_e) {}
        }

        if (Array.isArray(res.data.activities) && res.data.activities.length > 0) {
          const sortedActs = this.sortActivities(res.data.activities.filter((a) => this.isAllowedActivityUrl(a.url)));
          if (sortedActs.length > 0) {
            try {
              localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVITIES, JSON.stringify(sortedActs));
            } catch (_e) {}
          }
        }

        return cleanedStudents;
      }
      return this.getStudentsFromLocal();
    }

    // Public / Student bootstrap (curriculum & activities only)
    const bootRes = await this.callLmsApi('getBootstrap', {}, false);
    if (bootRes.ok && bootRes.data) {
      this.signupConfig = { signupOpen: bootRes.data.signupOpen !== false, enforceRoster: true };
      if (Array.isArray(bootRes.data.syllabusChecklist) && bootRes.data.syllabusChecklist.length > 0) {
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY_SYLLABUS, JSON.stringify(bootRes.data.syllabusChecklist));
        } catch (_e) {}
        if (typeof ProgressModule !== 'undefined' && ProgressModule.updateFromSheet) {
          ProgressModule.updateFromSheet(bootRes.data.syllabusChecklist);
        }
      }
      if (Array.isArray(bootRes.data.activities) && bootRes.data.activities.length > 0) {
        const sortedActs = this.sortActivities(bootRes.data.activities.filter((a) => this.isAllowedActivityUrl(a.url)));
        if (sortedActs.length > 0) {
          try {
            localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVITIES, JSON.stringify(sortedActs));
          } catch (_e) {}
        }
      }
    }

    if (currentUser && currentUser.role === 'student') {
      const subRes = await this.callLmsApi('getMySubmissions', {}, true);
      if (subRes.ok && subRes.data && Array.isArray(subRes.data.submissions)) {
        const mapped = subRes.data.submissions.map((sub) => ({
          studentId: String(sub.studentId || currentUser.id),
          studentName: String(sub.studentName || currentUser.name),
          grade: String(sub.grade || currentUser.grade || '1'),
          classNum: String(sub.classNum || currentUser.classNum || '1'),
          activityTitle: String(sub.activityTitle || ''),
          answerText: String(sub.answerText || ''),
          score: Number(sub.score || 100),
          submittedAt: sub.submittedAt ? new Date(sub.submittedAt).toLocaleString('ko-KR') : ''
        }));
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY_SUBMISSIONS, JSON.stringify(mapped));
        } catch (_e) {}
      }
    }

    return [];
  },

  async saveActivityResult(activityResultData) {
    if (!activityResultData) return { verified: false, error: 'No data' };

    const localEntry = {
      studentId: String(activityResultData.studentId || ''),
      studentName: String(activityResultData.studentName || ''),
      grade: Number(activityResultData.grade || 1),
      classNum: Number(activityResultData.classNum || 1),
      activityTitle: String(activityResultData.activityTitle || ''),
      answerText: String(activityResultData.answerText || ''),
      score: Number(activityResultData.score || 100),
      submittedAt: new Date().toLocaleString('ko-KR')
    };
    this.saveSubmissionToLocal(localEntry);

    const res = await this.callLmsApi('submitActivity', {
      studentId: localEntry.studentId,
      studentName: localEntry.studentName,
      grade: localEntry.grade,
      classNum: localEntry.classNum,
      activityTitle: localEntry.activityTitle,
      answerText: localEntry.answerText,
      score: localEntry.score
    }, true);

    if (res.ok) {
      return { verified: true, dbType: 'Firebase' };
    }
    return { verified: false, dbType: 'LocalStorage', message: res.message };
  },

  async saveSyllabusChecklist(items) {
    if (!Array.isArray(items)) return { success: false };
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_SYLLABUS, JSON.stringify(items));
    } catch (_e) {}

    const res = await this.callLmsApi('saveSyllabusChecklist', { items }, true);
    return { success: Boolean(res.ok), message: res.message };
  },

  async resetStudentPassword(studentId, newPassword, studentName = '') {
    const cleanId = String(studentId || '').trim();
    const cleanPw = String(newPassword || '').trim();
    if (!cleanId || !cleanPw) {
      return { success: false, message: '학번과 새 비밀번호를 입력해 주세요.' };
    }
    if (cleanPw.length < 4) {
      return { success: false, message: '새 비밀번호는 4자 이상으로 입력해 주세요.' };
    }
    const res = await this.callLmsApi('resetStudentPassword', {
      studentId: cleanId,
      newPassword: cleanPw,
      studentName
    }, true);
    return {
      success: Boolean(res.ok),
      message: (res.data && res.data.message) || res.message || '비밀번호 초기화 요청이 처리되었습니다.'
    };
  },

  async setSignupOpen(signupOpen) {
    const res = await this.callLmsApi('setSignupConfig', { signupOpen: Boolean(signupOpen), enforceRoster: true }, true);
    if (res.ok && res.data && res.data.signupConfig) {
      this.signupConfig = res.data.signupConfig;
    }
    return { success: Boolean(res.ok), signupConfig: this.signupConfig, message: res.message };
  },

  async upsertRosterStudents(students) {
    const res = await this.callLmsApi('upsertRoster', { students }, true);
    return {
      success: Boolean(res.ok),
      upsertedCount: (res.data && res.data.upsertedCount) || 0,
      message: res.message
    };
  },

  getOfficialUnitActivities() {
    return OFFICIAL_UNIT_ACTIVITIES.map((act) => ({ ...act }));
  },

  extractActivitySortKey(act) {
    const id = String((act && act.id) || '');
    const title = String((act && act.title) || '');
    const tg = String((act && act.targetGrade) || '').trim();
    const gLabel = String((act && act.grade) || '');

    let gradeRank = 9;
    if (tg === '1' || gLabel.includes('1학년') || /^act-g1-/i.test(id)) gradeRank = 1;
    else if (tg === '2' || gLabel.includes('2학년') || /^act-g2-/i.test(id)) gradeRank = 2;
    else if (tg === '3' || gLabel.includes('3학년') || /^act-g3-/i.test(id)) gradeRank = 3;
    else if (tg === 'all' || gLabel.includes('전체')) gradeRank = 4;

    let unitNum = 99;
    const idMatch = id.match(/^act-g[1-3]-u(\d+)$/i);
    if (idMatch && idMatch[1]) {
      unitNum = parseInt(idMatch[1], 10);
    } else {
      const titleMatch = title.replace(/^\[[^\]]+\]\s*/, '').match(/^(\d+)\s*[.단원]/);
      if (titleMatch && titleMatch[1]) {
        unitNum = parseInt(titleMatch[1], 10);
      }
    }

    return { gradeRank, unitNum, title };
  },

  sortActivities(list) {
    if (!Array.isArray(list)) return [];
    return list.slice().sort((a, b) => {
      const ka = this.extractActivitySortKey(a);
      const kb = this.extractActivitySortKey(b);
      if (ka.gradeRank !== kb.gradeRank) return ka.gradeRank - kb.gradeRank;
      if (ka.unitNum !== kb.unitNum) return ka.unitNum - kb.unitNum;
      return ka.title.localeCompare(kb.title, 'ko');
    });
  },

  getFreshActivityUrl(url, forceTimestamp = false) {
    if (!url || typeof url !== 'string') return '';
    const cleanUrl = url.trim();
    if (!cleanUrl || !this.isAllowedActivityUrl(cleanUrl)) return '';

    try {
      const base = (typeof window !== 'undefined' && window.location) ? window.location.origin : 'https://curlymath-lms.web.app';
      const isRelative = !cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://');
      const parsed = new URL(cleanUrl, base);
      if (forceTimestamp) {
        parsed.searchParams.set('_t', Date.now().toString());
      }
      if (isRelative) {
        return parsed.pathname.replace(/^\//, '') + parsed.search + parsed.hash;
      }
      return parsed.toString();
    } catch (_e) {
      return '';
    }
  },

  async fetchRegisteredActivities() {
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_KEY_ACTIVITIES);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const allowed = parsed.filter((a) => a && this.isAllowedActivityUrl(a.url));
          if (allowed.length > 0) {
            return this.sortActivities(allowed);
          }
        }
      }
    } catch (_e) {}

    const defaultActivities = this.getOfficialUnitActivities();
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVITIES, JSON.stringify(defaultActivities));
    } catch (_e) {}
    return defaultActivities;
  },

  async _persistActivitiesToServer() {
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_KEY_ACTIVITIES);
      const list = cached ? JSON.parse(cached) : this.getOfficialUnitActivities();
      const allowed = (Array.isArray(list) ? list : []).filter((a) => a && this.isAllowedActivityUrl(a.url));
      const res = await this.callLmsApi('saveActivities', { items: allowed }, true);
      return { success: Boolean(res.ok), count: allowed.length };
    } catch (err) {
      return { success: false, count: 0, error: err };
    }
  },

  async syncOfficialUnitActivities() {
    const catalog = this.getOfficialUnitActivities();
    let existing = [];
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_KEY_ACTIVITIES);
      if (cached) existing = JSON.parse(cached) || [];
    } catch (_e) {}

    const officialIds = new Set(catalog.map((a) => a.id));
    const officialUrls = new Set(catalog.map((a) => a.url));
    const customActs = existing.filter((a) =>
      a && a.id &&
      this.isAllowedActivityUrl(a.url) &&
      !officialIds.has(a.id) &&
      !officialUrls.has(a.url) &&
      a.url !== (REDBOOK_PAGES_BASE_URL + 'index.html')
    );

    const merged = this.sortActivities([...catalog, ...customActs]);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVITIES, JSON.stringify(merged));
    } catch (_e) {}

    return await this._persistActivitiesToServer();
  },

  async registerActivity(actData) {
    if (!actData || !actData.id || !actData.title || !this.isAllowedActivityUrl(actData.url)) return;
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_KEY_ACTIVITIES);
      let list = cached ? JSON.parse(cached) : [];
      list = list.filter((a) => a.id !== actData.id);
      list.unshift(actData);
      localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVITIES, JSON.stringify(list));
    } catch (_e) {}
    await this._persistActivitiesToServer();
  },

  async updateActivity(actData) {
    if (!actData || !actData.id || !actData.title || !this.isAllowedActivityUrl(actData.url)) return;
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_KEY_ACTIVITIES);
      let list = cached ? JSON.parse(cached) : [];
      const idx = list.findIndex((a) => a.id === actData.id);
      if (idx >= 0) list[idx] = { ...list[idx], ...actData };
      else list.unshift(actData);
      localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVITIES, JSON.stringify(list));
    } catch (_e) {}
    await this._persistActivitiesToServer();
  },

  async deleteActivity(actId) {
    if (!actId) return;
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_KEY_ACTIVITIES);
      if (cached) {
        const list = JSON.parse(cached).filter((a) => String(a.id) !== String(actId));
        localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVITIES, JSON.stringify(list));
      }
    } catch (_e) {}
    await this._persistActivitiesToServer();
  }
};

CloudDB.sanitizeLegacyLocalStorage();
window.CloudDB = CloudDB;
