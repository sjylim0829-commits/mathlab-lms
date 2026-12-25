/**
 * Math LMS - Master Cloud Database Sync Engine (Firebase All-Grade Auth + Supabase Sync)
 * Live URL: https://curlymath-lms.web.app
 */

// 🔥 Firebase Cloud Functions v2 (Seoul asia-northeast3 — All Grades 1, 2, 3 Primary Auth & Signup)
const FIREBASE_AUTH_URL = 'https://asia-northeast3-redbook-math-lms.cloudfunctions.net/authG1';
const FIREBASE_REGISTER_URL = 'https://asia-northeast3-redbook-math-lms.cloudfunctions.net/registerStudent';
const FIREBASE_TIMEOUT_MS = 12000;

// 🔑 Supabase Project Credentials (Teacher Analytics & Legacy Mirror)
const SUPABASE_URL = 'https://agcmetuneycqzhvshmoe.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_r_0ZhunAe99ftol-JqL5qg_ADZ1BH_X';

// Legacy Google Sheets GAS Backup Endpoint
const GOOGLE_SHEETS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxnxVFfw9oeqks1lrDj_SgrS8ltk7HGdcmfA98BlLxf3f7PdC9M47LETlV6JuAbOJ8E/exec';

const LOCAL_STORAGE_KEY_STUDENTS = 'mathlab_students_cache';
const LOCAL_STORAGE_KEY_PROGRESS = 'mathlab_progress_cache';
const LOCAL_STORAGE_KEY_CURRICULUM = 'mathlab_curriculum_cache';
const LOCAL_STORAGE_KEY_SUBMISSIONS = 'mathlab_submissions_cache';

const REDBOOK_PAGES_BASE_URL = 'https://sjylim0829-commits.github.io/redbook-math-app/';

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

let _supabaseInstance = null;

const CloudDB = {
  isSupabaseConfigured() {
    return (
      typeof window.supabase !== 'undefined' &&
      SUPABASE_URL &&
      !SUPABASE_URL.includes('YOUR_SUPABASE_PROJECT_REF') &&
      SUPABASE_ANON_KEY &&
      !SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY')
    );
  },

  getSupabase() {
    if (!this.isSupabaseConfigured()) return null;
    if (!_supabaseInstance) {
      try {
        _supabaseInstance = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log('⚡ [CloudDB] Supabase Cloud DB Engine initialized!');
      } catch (err) {
        console.warn('⚠️ [CloudDB] Supabase init warning:', err);
      }
    }
    return _supabaseInstance;
  },

  getStudentsFromLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY_STUDENTS);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch (e) {
      console.warn('[CloudDB] Local cache read error:', e);
    }
    return [];
  },

  saveStudentsToLocal(students) {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_STUDENTS, JSON.stringify(students));
    } catch (e) {
      console.warn('[CloudDB] Local cache save error:', e);
    }
  },

  getProgressFromLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY_PROGRESS);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : null;
      }
    } catch (e) {
      console.warn('[CloudDB] Progress local cache read error:', e);
    }
    return null;
  },

  saveProgressToLocal(progressList) {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_PROGRESS, JSON.stringify(progressList));
    } catch (e) {
      console.warn('[CloudDB] Progress local cache save error:', e);
    }
  },

  getSubmissionsFromLocal() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY_SUBMISSIONS);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch (e) {
      console.warn('[CloudDB] Submissions local cache read error:', e);
    }
    return [];
  },

  saveSubmissionToLocal(submission) {
    if (!submission) return;
    try {
      const list = this.getSubmissionsFromLocal();
      list.unshift(submission);
      localStorage.setItem(LOCAL_STORAGE_KEY_SUBMISSIONS, JSON.stringify(list));
    } catch (e) {
      console.warn('[CloudDB] Submission local cache save error:', e);
    }
  },

  // Fetch live student list and progress from Supabase Cloud DB (or fallback)
  async fetchStudents() {
    let localList = this.getStudentsFromLocal();
    const sb = this.getSupabase();

    // 1. Try Supabase Primary Cloud DB
    if (sb) {
      try {
        const [stRes, sylRes, subRes] = await Promise.all([
          sb.from('students').select('*'),
          sb.from('progress_checklist').select('*').order('grade', { ascending: true }).order('period', { ascending: true }),
          sb.from('activity_submissions').select('*').order('submitted_at', { ascending: false }),
          this.fetchRegisteredActivities()
        ]);

        const { data: stData, error: stErr } = stRes;
        if (!stErr && Array.isArray(stData)) {
          const cleaned = stData.map(s => ({
            id: String(s.id || '').trim(),
            name: String(s.name || '').trim(),
            grade: String(s.grade || '1').trim(),
            classNum: String(s.class_num || s.classNum || '1').trim(),
            password: String(s.password || '').trim(),
            status: 'in-progress',
            score: 0,
            createdAt: s.created_at || s.createdAt || ''
          })).filter(s => s.id && s.name);

          this.saveStudentsToLocal(cleaned);

          const { data: sylData, error: sylErr } = sylRes;
          if (!sylErr && Array.isArray(sylData) && sylData.length > 0) {
            const mappedChecklist = sylData.map(item => ({
              grade: item.grade,
              period: item.period,
              mainUnit: item.main_unit || item.mainUnit,
              subUnit: item.sub_unit || item.subUnit,
              topic: item.topic,
              checkedClasses: Array.isArray(item.checked_classes) ? item.checked_classes.map(Number) : String(item.checked_classes || '')
            }));

            try {
              localStorage.setItem('mathlab_syllabus_checklist_cache', JSON.stringify(mappedChecklist));
            } catch(e) {}

            if (typeof ProgressModule !== 'undefined' && ProgressModule.updateFromSheet) {
              ProgressModule.updateFromSheet(mappedChecklist);
            }
          }

          const { data: subData, error: subErr } = subRes;
          if (!subErr && Array.isArray(subData)) {
            const mappedSubmissions = subData.map(sub => ({
              studentId: String(sub.student_id || ''),
              studentName: String(sub.student_name || ''),
              grade: String(sub.grade || '1'),
              classNum: String(sub.class_num || '1'),
              activityTitle: String(sub.activity_title || ''),
              answerText: String(sub.answer_text || ''),
              score: Number(sub.score || 100),
              submittedAt: sub.submitted_at ? new Date(sub.submitted_at).toLocaleString('ko-KR') : ''
            }));
            try {
              localStorage.setItem(LOCAL_STORAGE_KEY_SUBMISSIONS, JSON.stringify(mappedSubmissions));
            } catch(e) {}
          }

          console.log(`⚡ [Supabase Cloud DB] Loaded ${cleaned.length} students & activities in parallel!`);
          return cleaned;
        }
      } catch (err) {
        console.warn('[CloudDB] Supabase fetch fallback to local/GAS:', err);
      }
    }

    // 2. Fallback to Google Sheets GAS
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3000);

      const res = await fetch(GOOGLE_SHEETS_SCRIPT_URL, {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
        signal: controller.signal
      });
      clearTimeout(timer);

      if (res && res.ok) {
        const text = await res.text();
        let remoteData = null;
        try {
          remoteData = JSON.parse(text);
        } catch (e) {
          return localList;
        }

        let remoteStudents = [];
        if (Array.isArray(remoteData)) {
          remoteStudents = remoteData;
        } else if (remoteData && typeof remoteData === 'object') {
          if (Array.isArray(remoteData.students)) remoteStudents = remoteData.students;
          if (Array.isArray(remoteData.syllabusChecklist) && remoteData.syllabusChecklist.length > 0) {
            try {
              localStorage.setItem('mathlab_syllabus_checklist_cache', JSON.stringify(remoteData.syllabusChecklist));
            } catch(e) {}
            if (typeof ProgressModule !== 'undefined' && ProgressModule.updateFromSheet) {
              ProgressModule.updateFromSheet(remoteData.syllabusChecklist);
            }
          }
        }

        const cleaned = remoteStudents.map(s => ({
          id: String(s.id || '').trim(),
          name: String(s.name || '').trim(),
          grade: String(s.grade || '1').trim(),
          classNum: String(s.classNum || '1').trim(),
          password: String(s.password || '').trim(),
          status: 'in-progress',
          score: 0,
          createdAt: s.createdAt || ''
        })).filter(s => s.id && s.name);

        this.saveStudentsToLocal(cleaned);
        return cleaned;
      }
    } catch (err) {}

    return localList;
  },

  // --- Firebase Cloud Function Helper (Timeout + Single Transient Retry) ---
  async _postFirebaseEndpoint(url, payload) {
    let lastErr = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), FIREBASE_TIMEOUT_MS);
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        clearTimeout(timer);
        const data = await res.json().catch(() => null);
        if (res.ok && data && data.success) {
          return { ok: true, status: res.status, data };
        }
        // Definitive client response (400 / 401 / 404 / 409 / 429): do not retry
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
      message: '인증 서버 응답이 지연되고 있습니다. 와이파이 연결을 확인한 뒤 잠시 후 다시 시도해 주세요.',
      error: lastErr
    };
  },

  // Authenticate Grade 1, 2, or 3 student against Firebase Cloud Function `authG1`
  async authenticateStudentFirebase(studentId, password) {
    const cleanId = String(studentId || '').trim();
    const cleanPw = String(password || '').trim();
    if (!cleanId || !cleanPw) {
      return { ok: false, definitive: true, errorType: 'invalid_input', message: '학번과 비밀번호를 모두 입력해 주세요.' };
    }
    const res = await this._postFirebaseEndpoint(FIREBASE_AUTH_URL, {
      mode: 'auto',
      studentId: cleanId,
      password: cleanPw
    });
    if (res.ok && res.data && res.data.user) {
      return {
        ok: true,
        user: res.data.user,
        customToken: res.data.customToken || null,
        message: res.data.message || `환영합니다, ${res.data.user.name}님!`
      };
    }
    return res;
  },

  // Post new Grade 1, 2, or 3 student registration to Firebase (primary) + non-blocking Supabase mirror
  async registerStudent(newStudent) {
    if (!newStudent || !newStudent.id) {
      return { success: false, errorType: 'invalid_input', message: '학번을 입력해 주세요.' };
    }

    const cleanStudent = {
      id: String(newStudent.id).trim(),
      name: String(newStudent.name || '').trim(),
      grade: Number(newStudent.grade || String(newStudent.id).trim().charAt(0) || 1),
      class_num: Number(newStudent.classNum || 1),
      password: String(newStudent.password || '').trim(),
      created_at: new Date().toISOString()
    };

    // 1. Authoritative registration on Firebase Cloud Function `registerStudent`
    //    (Atomically writes `students/{id}`, `rosters/grade{g}`, plus `g1_*` for Grade 1, and blocks duplicate IDs with HTTP 409)
    const fbRes = await this._postFirebaseEndpoint(FIREBASE_REGISTER_URL, {
      id: cleanStudent.id,
      name: cleanStudent.name,
      grade: cleanStudent.grade,
      classNum: cleanStudent.class_num,
      password: cleanStudent.password
    });

    if (!fbRes.ok) {
      return {
        success: false,
        errorType: fbRes.errorType || 'register_failed',
        message: fbRes.message || '계정 등록 중 오류가 발생했습니다.'
      };
    }

    const canonicalUser = (fbRes.data && fbRes.data.user) ? fbRes.data.user : {
      id: cleanStudent.id,
      name: cleanStudent.name,
      grade: String(cleanStudent.grade),
      classNum: String(cleanStudent.class_num),
      role: 'student',
      authProvider: 'firebase_claims'
    };

    // 2. Update local cache only AFTER authoritative Firebase registration succeeds
    const localList = this.getStudentsFromLocal();
    const idx = localList.findIndex(s => String(s.id) === canonicalUser.id);
    const localObj = {
      id: canonicalUser.id,
      name: canonicalUser.name,
      grade: String(canonicalUser.grade),
      classNum: String(canonicalUser.classNum),
      password: cleanStudent.password,
      status: 'in-progress',
      score: 0,
      createdAt: new Date().toLocaleString('ko-KR')
    };

    if (idx >= 0) {
      localList[idx] = localObj;
    } else {
      localList.unshift(localObj);
    }
    this.saveStudentsToLocal(localList);

    // 3. Non-blocking mirror to Supabase so legacy Monday LMS teacher roster views stay in sync
    const sb = this.getSupabase();
    if (sb) {
      try {
        const sbMirror = sb.from('students').upsert({
          id: canonicalUser.id,
          name: canonicalUser.name,
          grade: Number(canonicalUser.grade),
          class_num: Number(canonicalUser.classNum),
          password: cleanStudent.password,
          created_at: cleanStudent.created_at
        }).then(({ error }) => {
          if (error) console.warn('[CloudDB] Supabase mirror warning:', error);
          else console.log('⚡ [Supabase Mirror] Synced registered student:', canonicalUser.id);
        }).catch((err) => {
          console.warn('[CloudDB] Supabase mirror error:', err);
        });
        // Wait at most 2.5s for mirror without ever failing Firebase-verified signup
        await Promise.race([sbMirror, new Promise((r) => setTimeout(r, 2500))]);
      } catch (err) {
        console.warn('[CloudDB] Supabase mirror exception:', err);
      }
    }

    console.log('🔥 [Firebase Cloud DB] Student registered (Grade ' + canonicalUser.grade + '):', canonicalUser.id, canonicalUser.name);
    return {
      success: true,
      user: canonicalUser,
      customToken: (fbRes.data && fbRes.data.customToken) || null,
      message: (fbRes.data && fbRes.data.message) || `${canonicalUser.name} 학생 계정이 등록되었습니다.`
    };
  },

  // Post student activity exploration result
  async saveActivityResult(activityResultData) {
    if (!activityResultData) return { verified: false, error: 'No data' };

    const payload = {
      student_id: String(activityResultData.studentId || ''),
      student_name: String(activityResultData.studentName || ''),
      grade: Number(activityResultData.grade || 1),
      class_num: Number(activityResultData.classNum || 1),
      activity_title: String(activityResultData.activityTitle || ''),
      answer_text: String(activityResultData.answerText || ''),
      score: Number(activityResultData.score || 100),
      submitted_at: new Date().toISOString()
    };

    this.saveSubmissionToLocal({
      studentId: payload.student_id,
      studentName: payload.student_name,
      grade: payload.grade,
      classNum: payload.class_num,
      activityTitle: payload.activity_title,
      answerText: payload.answer_text,
      score: payload.score,
      submittedAt: new Date().toLocaleString('ko-KR')
    });

    const sb = this.getSupabase();
    if (sb) {
      try {
        const { error } = await sb.from('activity_submissions').insert(payload);
        if (!error) {
          console.log('⚡ [Supabase Cloud DB] Activity submission saved!');
          return { verified: true, dbType: 'Supabase' };
        }
      } catch (err) {
        console.warn('[CloudDB] Supabase submission error:', err);
      }
    }

    // Fallback save to Google Sheets GAS
    try {
      const response = await fetch(GOOGLE_SHEETS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ ...activityResultData, type: 'activity_result' })
      });
      return { verified: true, dbType: 'GoogleSheets' };
    } catch (err) {
      return { verified: true, dbType: 'LocalStorage' };
    }
  },

  // Save 50-Period Syllabus Checkboard Data to Supabase Cloud DB
  async saveSyllabusChecklist(items) {
    if (!Array.isArray(items)) return { success: false };

    const upsertPayload = items.map(item => ({
      grade: Number(item.grade || 2),
      period: Number(item.period),
      main_unit: String(item.mainUnit || ''),
      sub_unit: String(item.subUnit || ''),
      topic: String(item.topic || ''),
      checked_classes: Array.isArray(item.checkedClasses) ? item.checkedClasses.map(Number) : [],
      updated_at: new Date().toISOString()
    }));

    // Update local cache first
    try {
      localStorage.setItem('mathlab_syllabus_checklist_cache', JSON.stringify(items));
    } catch (e) {}

    // 1. Try Supabase Client SDK
    const sb = this.getSupabase();
    if (sb) {
      try {
        const { error } = await sb.from('progress_checklist').upsert(upsertPayload, { onConflict: 'grade,period' });
        if (!error) {
          console.log(`⚡ [Supabase Cloud DB] Saved ${upsertPayload.length} syllabus items via SDK!`);
          return { success: true };
        } else {
          console.warn('[CloudDB] Supabase SDK upsert warning:', error);
        }
      } catch (err) {
        console.warn('[CloudDB] Supabase SDK upsert error:', err);
      }
    }

    // 2. Direct REST API PostgREST Upsert (Fail-safe)
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/progress_checklist?on_conflict=grade,period`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates'
        },
        body: JSON.stringify(upsertPayload)
      });
      if (res.ok) {
        console.log(`⚡ [Supabase Cloud DB] Saved ${upsertPayload.length} syllabus items via REST API!`);
        return { success: true };
      } else {
        const errText = await res.text();
        console.warn('[CloudDB] Supabase syllabus REST upsert failed:', errText);
      }
    } catch (err) {
      console.warn('[CloudDB] Supabase saveSyllabusChecklist error:', err);
    }

    return { success: false };
  },

  // Reset student password (Teacher Action)
  async resetStudentPassword(studentId, newPassword) {
    if (!studentId || !newPassword) return { success: false, message: '학번과 비밀번호를 입력해 주세요.' };

    const cleanId = String(studentId).trim();
    const cleanPw = String(newPassword).trim();

    // 1. Update local cache and AppState
    const localList = this.getStudentsFromLocal();
    const studentInLocal = localList.find(s => String(s.id).trim() === cleanId);
    if (studentInLocal) {
      studentInLocal.password = cleanPw;
      this.saveStudentsToLocal(localList);
    }

    if (typeof AppState !== 'undefined' && AppState.demoStudents) {
      const studentInAppState = AppState.demoStudents.find(s => String(s.id).trim() === cleanId);
      if (studentInAppState) {
        studentInAppState.password = cleanPw;
      }
    }

    // 2. Update in Supabase Cloud DB
    const sb = this.getSupabase();
    if (sb) {
      try {
        const { error } = await sb.from('students').update({ password: cleanPw }).eq('id', cleanId);
        if (!error) {
          console.log('⚡ [Supabase Cloud DB] Password reset for student:', cleanId);
          return { success: true, message: 'Supabase DB 및 시스템에 비밀번호가 반영되었습니다.' };
        }
      } catch (err) {
        console.warn('[CloudDB] Supabase password reset error:', err);
      }
    }

    // Fallback to Google Sheets GAS
    try {
      await fetch(GOOGLE_SHEETS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ type: 'reset_student_password', id: cleanId, newPassword: cleanPw })
      });
      return { success: true, message: '비밀번호가 성공적으로 초기화되었습니다.' };
    } catch (err) {
      return { success: true, message: '로컬 환경에 비밀번호가 반영되었습니다.' };
    }
  },

  // ----------------------------------------------------
  // Registered Inquiry Activities (registered_activities)
  // ----------------------------------------------------
  getOfficialUnitActivities() {
    return OFFICIAL_UNIT_ACTIVITIES.map(act => ({ ...act }));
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
    let cleanUrl = url.trim();
    if (!cleanUrl) return '';

    // Handle local paths or file:// paths by mapping to relative project paths
    if (cleanUrl.startsWith('C:') || cleanUrl.startsWith('file:///')) {
      if (cleanUrl.includes('circumcenter-app')) {
        cleanUrl = 'activities/circumcenter-app/index.html';
      }
    }

    try {
      const dummyBase = 'https://curlymath.local';
      const isRelative = !cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://');
      const parsed = new URL(cleanUrl, dummyBase);

      // Append or refresh timestamp to bypass browser iframe caching
      parsed.searchParams.set('_t', Date.now().toString());

      if (isRelative) {
        return parsed.pathname.replace(/^\//, '') + parsed.search + parsed.hash;
      }
      return parsed.toString();
    } catch (e) {
      const separator = cleanUrl.includes('?') ? '&' : '?';
      return cleanUrl + separator + '_t=' + Date.now();
    }
  },

  async fetchRegisteredActivities() {
    const sb = this.getSupabase();
    if (sb) {
      try {
        const { data, error } = await sb.from('registered_activities').select('*').order('created_at', { ascending: false });
        if (!error && Array.isArray(data) && data.length > 0) {
          const mapped = this.sortActivities(data.map(act => ({
            id: act.id,
            title: act.title,
            grade: act.grade,
            targetGrade: act.target_grade || act.targetGrade || 'all',
            url: act.url,
            desc: act.description || act.desc || '',
            type: act.activity_type || act.type || 'gas'
          })));
          try {
            localStorage.setItem('mathlab_registered_activities', JSON.stringify(mapped));
          } catch(e) {}
          return mapped;
        }
      } catch (err) {
        console.warn('[CloudDB] fetchRegisteredActivities error:', err);
      }
    }
    try {
      const cached = localStorage.getItem('mathlab_registered_activities');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return this.sortActivities(parsed);
        }
      }
    } catch(e) {}

    // Default fallback catalog: All 16 official Grade 1 & Grade 2 unit web apps
    const defaultActivities = this.getOfficialUnitActivities();
    try {
      localStorage.setItem('mathlab_registered_activities', JSON.stringify(defaultActivities));
    } catch(e) {}
    return defaultActivities;
  },

  async syncOfficialUnitActivities() {
    const catalog = this.getOfficialUnitActivities();
    let existing = [];
    try {
      const cached = localStorage.getItem('mathlab_registered_activities');
      if (cached) existing = JSON.parse(cached) || [];
    } catch (e) {}

    const officialIds = new Set(catalog.map(a => a.id));
    const officialUrls = new Set(catalog.map(a => a.url));
    const customActs = existing.filter(a =>
      a && a.id &&
      !officialIds.has(a.id) &&
      !officialUrls.has(a.url) &&
      a.url !== (REDBOOK_PAGES_BASE_URL + 'index.html')
    );

    const merged = this.sortActivities([...catalog, ...customActs]);
    try {
      localStorage.setItem('mathlab_registered_activities', JSON.stringify(merged));
    } catch (e) {}

    const sb = this.getSupabase();
    if (sb) {
      try {
        const payloads = catalog.map(act => ({
          id: act.id,
          title: act.title,
          grade: act.grade,
          target_grade: act.targetGrade,
          url: act.url,
          description: act.desc,
          activity_type: act.type || 'gas'
        }));
        const { error } = await sb.from('registered_activities').upsert(payloads);
        if (error) {
          console.warn('[CloudDB] syncOfficialUnitActivities error:', error);
          return { success: false, count: catalog.length, error };
        }
        return { success: true, count: catalog.length };
      } catch (err) {
        console.warn('[CloudDB] syncOfficialUnitActivities exception:', err);
        return { success: false, count: catalog.length, error: err };
      }
    }
    return { success: true, count: catalog.length, localOnly: true };
  },

  async registerActivity(actData) {
    if (!actData || !actData.id || !actData.title || !actData.url) return;
    
    // Save to local cache first
    try {
      const cached = localStorage.getItem('mathlab_registered_activities');
      let list = cached ? JSON.parse(cached) : [];
      list = list.filter(a => a.id !== actData.id);
      list.unshift(actData);
      localStorage.setItem('mathlab_registered_activities', JSON.stringify(list));
    } catch(e) {}

    // Save to Supabase Cloud DB
    const sb = this.getSupabase();
    if (sb) {
      try {
        const payload = {
          id: actData.id,
          title: actData.title,
          grade: actData.grade || '전체학년공통',
          target_grade: actData.targetGrade || 'all',
          url: actData.url,
          description: actData.desc || '',
          activity_type: actData.type || 'gas'
        };
        const { error } = await sb.from('registered_activities').upsert(payload);
        if (!error) {
          console.log('⚡ [Supabase Cloud DB] Registered activity saved:', actData.id);
        } else {
          console.warn('[CloudDB] Supabase registered_activities error:', error);
        }
      } catch (err) {
        console.warn('[CloudDB] registerActivity error:', err);
      }
    }
  },

  async updateActivity(actData) {
    if (!actData || !actData.id || !actData.title || !actData.url) return;

    // Update in local cache in place
    try {
      const cached = localStorage.getItem('mathlab_registered_activities');
      let list = cached ? JSON.parse(cached) : [];
      const idx = list.findIndex(a => a.id === actData.id);
      if (idx >= 0) {
        list[idx] = { ...list[idx], ...actData };
      } else {
        list.unshift(actData);
      }
      localStorage.setItem('mathlab_registered_activities', JSON.stringify(list));
    } catch(e) {}

    // Update in Supabase Cloud DB
    const sb = this.getSupabase();
    if (sb) {
      try {
        const payload = {
          id: actData.id,
          title: actData.title,
          grade: actData.grade || '전체학년공통',
          target_grade: actData.targetGrade || 'all',
          url: actData.url,
          description: actData.desc || '',
          activity_type: actData.type || 'gas'
        };
        const { error } = await sb.from('registered_activities').upsert(payload);
        if (!error) {
          console.log('⚡ [Supabase Cloud DB] Registered activity updated:', actData.id);
        } else {
          console.warn('[CloudDB] Supabase updateActivity error:', error);
        }
      } catch (err) {
        console.warn('[CloudDB] updateActivity error:', err);
      }
    }
  },

  async deleteActivity(actId) {
    if (!actId) return;

    // Delete from local cache
    try {
      const cached = localStorage.getItem('mathlab_registered_activities');
      if (cached) {
        let list = JSON.parse(cached);
        list = list.filter(a => String(a.id) !== String(actId));
        localStorage.setItem('mathlab_registered_activities', JSON.stringify(list));
      }
    } catch(e) {}

    // Delete from Supabase Cloud DB
    const sb = this.getSupabase();
    if (sb) {
      try {
        const { error } = await sb.from('registered_activities').delete().eq('id', actId);
        if (!error) {
          console.log('⚡ [Supabase Cloud DB] Deleted activity:', actId);
        }
      } catch (err) {
        console.warn('[CloudDB] deleteActivity error:', err);
      }
    }
  }
};

window.CloudDB = CloudDB;
