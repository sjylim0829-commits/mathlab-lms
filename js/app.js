/**
 * curlymath — Core Application Shell, Authentication & Immersive Bridge
 * Yeongseo Middle School Mathematics LMS
 */

const Icons = {
  overview: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
  checklist: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  compass: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
  inbox: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
  archive: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
  arrowLeft: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  arrowRight: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  external: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  plus: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  trash: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  copy: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  upload: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  download: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  print: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
  check: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  menu: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
  minimize: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>',
  maximize: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
  refresh: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
  key: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>',
  logout: '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>'
};
window.Icons = Icons;

const AppState = {
  currentUser: null,
  firebaseCustomToken: null,
  demoStudents: []
};

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});

const App = {
  async init() {
    this.restoreUserSession();
    AppState.demoStudents = (typeof CloudDB !== 'undefined' && CloudDB.getStudentsFromLocal)
      ? CloudDB.getStudentsFromLocal()
      : [];
    this.bindGlobalMessageListener();
    this.bindKeyboardShortcuts();
    this.checkUrlEmbedParameters();
    // Instant 0ms First Render from local state, then hydrate from Supabase in background
    this.renderAppShell();

    await this.syncCloudDatabase();
    this.checkUrlEmbedParameters();
    this.refreshViewAfterSync();
  },

  refreshViewAfterSync() {
    // Do not interrupt if user is typing in login/signup inputs or has an immersive iframe open
    const activeEl = document.activeElement;
    if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.tagName === 'SELECT')) {
      return;
    }
    if (!AppState.currentUser) return;

    if (AppState.currentUser.role === 'teacher') {
      if (typeof TeacherModule !== 'undefined' && !TeacherModule.previewActivityId) {
        const mainView = document.getElementById('teacher-main-view');
        if (mainView) mainView.innerHTML = TeacherModule.renderActiveTabView();
      }
    } else if (typeof StudentModule !== 'undefined' && !StudentModule.isImmersiveOpen) {
      StudentModule.render();
    }
  },

  escapeHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  toast(message, type = 'default') {
    const stack = document.getElementById('toast-root');
    if (!stack) return;
    const item = document.createElement('div');
    item.className = `toast-item ${type === 'error' ? 'error' : ''}`;
    item.innerHTML = `${type === 'error' ? '' : Icons.check}<span>${this.escapeHtml(message)}</span>`;
    stack.appendChild(item);
    setTimeout(() => {
      if (item.parentNode) item.parentNode.removeChild(item);
    }, 2600);
  },

  buildEmbedUrl(rawUrl, userOverride, forceTimestamp = true) {
    if (!rawUrl) return '';
    if (typeof CloudDB !== 'undefined' && CloudDB.isAllowedActivityUrl && !CloudDB.isAllowedActivityUrl(rawUrl)) {
      console.warn('[LMS Security] Blocked untrusted activity URL:', rawUrl);
      return '';
    }
    let cleanUrl = String(rawUrl).trim();
    if (typeof CloudDB !== 'undefined' && CloudDB.getFreshActivityUrl) {
      cleanUrl = CloudDB.getFreshActivityUrl(cleanUrl, forceTimestamp);
    }
    if (!cleanUrl) return '';
    const u = userOverride || AppState.currentUser;
    try {
      const parsed = new URL(cleanUrl, window.location.href);
      parsed.searchParams.set('lms_embed', '1');
      if (forceTimestamp) {
        parsed.searchParams.set('_t', String(Date.now()));
      }
      if (u && u.id) {
        // Never leak student personal name in URL query parameters (`B2-4`)
        parsed.searchParams.set('lms_uid', String(u.id));
        parsed.searchParams.set('lms_grade', String(u.grade || '2'));
        parsed.searchParams.set('lms_class', String(u.classNum || '1'));
        parsed.searchParams.set('lms_role', u.role === 'teacher' ? 'teacher' : 'student');
      }
      return parsed.toString();
    } catch (e) {
      return '';
    }
  },

  restoreUserSession() {
    try {
      const saved = localStorage.getItem('curlymath_session_user');
      const savedToken = sessionStorage.getItem('curlymath_fb_custom_token');
      const savedIdToken = sessionStorage.getItem('curlymath_fb_id_token');
      const savedRefresh = sessionStorage.getItem('curlymath_fb_refresh_token');
      if (savedToken) {
        AppState.firebaseCustomToken = savedToken;
      }
      if (saved) {
        const parsed = JSON.parse(saved);
        // Require an active auth token in this browser session so stale pre-migration sessions re-authenticate cleanly
        if (parsed && parsed.role === 'teacher' && !savedIdToken && !savedRefresh && !savedToken) {
          localStorage.removeItem('curlymath_session_user');
          AppState.currentUser = null;
          return;
        }
        AppState.currentUser = parsed;
      }
    } catch (e) {}
  },

  setFirebaseCustomToken(token) {
    const clean = typeof token === 'string' && token.trim() ? token.trim() : null;
    AppState.firebaseCustomToken = clean;
    try {
      if (clean) {
        sessionStorage.setItem('curlymath_fb_custom_token', clean);
      } else {
        sessionStorage.removeItem('curlymath_fb_custom_token');
      }
    } catch (e) {}
  },

  getFirebaseCustomToken() {
    if (AppState.firebaseCustomToken) return AppState.firebaseCustomToken;
    try {
      const saved = sessionStorage.getItem('curlymath_fb_custom_token');
      if (saved) {
        AppState.firebaseCustomToken = saved;
        return saved;
      }
    } catch (e) {}
    return null;
  },

  saveUserSession(user) {
    AppState.currentUser = user;
    try {
      if (user) {
        localStorage.setItem('curlymath_session_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('curlymath_session_user');
        this.setFirebaseCustomToken(null);
      }
    } catch (e) {}
  },

  logout() {
    document.body.classList.remove('immersive-open');
    if (typeof StudentModule !== 'undefined') {
      StudentModule.activeActivityId = null;
      StudentModule.isImmersiveOpen = false;
    }
    if (typeof CloudDB !== 'undefined' && CloudDB.clearAuthTokens) {
      CloudDB.clearAuthTokens();
    }
    this.saveUserSession(null);
    this.renderAppShell();
  },

  bindKeyboardShortcuts() {
    if (this._escBound) return;
    this._escBound = true;
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (typeof StudentModule !== 'undefined' && StudentModule.isImmersiveOpen) {
          StudentModule.closeImmersiveActivity();
        } else if (typeof TeacherModule !== 'undefined' && TeacherModule.previewActivityId) {
          TeacherModule.closePreviewActivity();
        }
      }
    });
  },

  isActiveActivitySource(sourceWin) {
    if (!sourceWin) return false;
    const studentFrame = document.getElementById('math-app-iframe');
    if (studentFrame && studentFrame.contentWindow === sourceWin) return true;
    const teacherFrame = document.getElementById('teacher-preview-iframe');
    if (teacherFrame && teacherFrame.contentWindow === sourceWin) return true;
    return false;
  },

  bindGlobalMessageListener() {
    if (this._listenerBound) return;
    this._listenerBound = true;

    window.addEventListener('message', async (event) => {
      if (!event.data || typeof event.data !== 'object') return;
      if (typeof CloudDB === 'undefined' || !CloudDB.isAllowedActivityOrigin(event.origin)) return;
      if (!this.isActiveActivitySource(event.source)) return;
      const data = event.data;

      if (data.type === 'MATH_LMS_REQUEST_STUDENT_INFO') {
        const student = AppState.currentUser;
        if (!student) return;
        if (event.source && typeof event.source.postMessage === 'function') {
          const token = student.role === 'teacher' ? null : this.getFirebaseCustomToken();
          event.source.postMessage({
            type: 'MATH_LMS_INIT_STUDENT',
            student: {
              id: student.id,
              name: student.name,
              grade: student.grade,
              classNum: student.classNum,
              role: student.role,
              authProvider: student.authProvider || 'firebase_claims'
            },
            customToken: token
          }, event.origin);
        }
      } else if (data.type === 'MATH_LMS_SUBMIT') {
        const currentUser = AppState.currentUser;
        if (!currentUser) return;
        const activityTitle = data.activityTitle || '수학 탐구 과제';
        const answerText = data.answerText || (typeof data.details === 'object' ? JSON.stringify(data.details) : String(data.details || ''));
        const score = typeof data.score === 'number' ? data.score : 100;

        if (data.alreadySavedToCloud) {
          CloudDB.saveSubmissionToLocal({
            studentId: String(currentUser.id || ''),
            studentName: String(currentUser.name || '학생'),
            grade: Number(currentUser.grade || 2),
            classNum: Number(currentUser.classNum || 1),
            activityTitle: activityTitle,
            answerText: answerText,
            score: score,
            submittedAt: new Date().toLocaleString('ko-KR')
          });
        } else {
          await CloudDB.saveActivityResult({
            studentId: currentUser.id,
            studentName: currentUser.name || '학생',
            grade: currentUser.grade || '2',
            classNum: currentUser.classNum || '1',
            activityTitle: activityTitle,
            answerText: answerText,
            score: score
          });
        }

        this.toast('탐구 제출 기록이 저장되었습니다.');

        if (typeof TeacherModule !== 'undefined' && TeacherModule.activeTab === 'analytics') {
          TeacherModule.switchTab('analytics');
        }
      }
    });
  },

  checkUrlEmbedParameters() {
    try {
      const params = new URLSearchParams(window.location.search);
      const embedUrl = params.get('embed_url') || params.get('math_app_url');
      const title = params.get('title') || '수학 탐구 과제';

      if (embedUrl) {
        if (typeof CloudDB !== 'undefined' && !CloudDB.isAllowedActivityUrl(embedUrl)) {
          console.warn('[LMS Security] Ignored untrusted embed_url parameter:', embedUrl);
          return;
        }
        const activities = TeacherModule.getActivities();
        const existingIdx = activities.findIndex(a => a.url === embedUrl);
        let targetId = '';

        if (existingIdx >= 0) {
          targetId = activities[existingIdx].id;
        } else {
          targetId = 'act-auto-' + Date.now();
          activities.unshift({
            id: targetId,
            title: title,
            grade: '전체학년공통',
            targetGrade: 'all',
            url: embedUrl,
            desc: '연결된 외부 수학 탐구 과제입니다.',
            type: 'gas'
          });
          TeacherModule.saveActivities(activities);
        }

        TeacherModule.activeActivityId = targetId;
        if (typeof StudentModule !== 'undefined') {
          StudentModule.activeActivityId = targetId;
          StudentModule.isImmersiveOpen = true;
        }
      }
    } catch (e) {
      console.warn('[LMS UrlEmbed] Check error:', e);
    }
  },

  async syncCloudDatabase() {
    try {
      const students = await CloudDB.fetchStudents();
      AppState.demoStudents = Array.isArray(students) ? students : [];
      if (typeof CloudDB !== 'undefined' && CloudDB.fetchRegisteredActivities) {
        await CloudDB.fetchRegisteredActivities();
      }
    } catch (e) {
      AppState.demoStudents = CloudDB.getStudentsFromLocal();
    }
  },

  renderAppShell() {
    const rootEl = document.getElementById('app-root');
    if (!rootEl) return;

    if (!AppState.currentUser) {
      document.body.classList.remove('immersive-open');
      rootEl.innerHTML = this.renderLandingLogin();
      return;
    }

    const isTeacher = AppState.currentUser.role === 'teacher';

    if (isTeacher) {
      document.body.classList.remove('immersive-open');
      rootEl.innerHTML = this.renderTeacherShell();
      TeacherModule.init();
    } else {
      rootEl.innerHTML = this.renderStudentShell();
      StudentModule.init();
    }
  },

  renderStudentShell() {
    const u = AppState.currentUser;
    const studentGrade = u.grade || '2';
    const studentClass = u.classNum || '1';
    const activeTab = (typeof StudentModule !== 'undefined' && StudentModule.activeTab) ? StudentModule.activeTab : 'lab';

    return `
      <div class="student-shell">
        <header class="student-topbar">
          <div class="student-topbar-left">
            <a class="brand-inline" onclick="StudentModule.switchTab('lab')">
              <span class="brand-mark sm">cm</span>
              <span class="brand-wordmark">curlymath</span>
            </a>
            <span class="topbar-sep"></span>
            <nav class="segmented-tabs" aria-label="학생 메뉴">
              <button type="button" class="segmented-tab ${activeTab === 'lab' ? 'active' : ''}" onclick="StudentModule.switchTab('lab')">
                과제 목록
              </button>
              <button type="button" class="segmented-tab ${activeTab === 'history' ? 'active' : ''}" onclick="StudentModule.switchTab('history')">
                제출 기록
              </button>
            </nav>
          </div>

          <div class="student-topbar-right">
            ${u.isRealTeacher ? `
              <button type="button" class="btn btn-sm btn-secondary" onclick="App.toggleUserRole()">
                교사 화면 복귀
              </button>
            ` : ''}
            <span class="user-meta-pill">
              <span class="hide-sm">${this.escapeHtml(studentGrade)}학년 ${this.escapeHtml(studentClass)}반 ·</span>
              <strong>${this.escapeHtml(u.name)}</strong>
              <span class="hide-sm tabular-nums" style="color: var(--text-tertiary);">(${this.escapeHtml(u.id)})</span>
            </span>
            <button type="button" class="btn btn-sm btn-ghost" onclick="App.logout()" title="로그아웃">
              ${Icons.logout}
              <span class="hide-sm">로그아웃</span>
            </button>
          </div>
        </header>

        <main id="student-main-view" class="student-main"></main>
        <div id="immersive-root"></div>
      </div>
    `;
  },

  renderTeacherShell() {
    const u = AppState.currentUser;
    const activeTab = (typeof TeacherModule !== 'undefined' && TeacherModule.activeTab) ? TeacherModule.activeTab : 'dashboard';

    return `
      <div class="teacher-shell">
        <!-- Tablet / Mobile Top Bar -->
        <header class="teacher-topbar-mobile no-print">
          <a class="brand-inline" onclick="TeacherModule.switchTab('dashboard')">
            <span class="brand-mark sm">cm</span>
            <span class="brand-wordmark">curlymath</span>
            <span class="badge badge-neutral">교사용</span>
          </a>
          <button type="button" class="btn btn-sm btn-secondary" onclick="App.toggleMobileSidebar()">
            ${Icons.menu}
            <span>메뉴</span>
          </button>
        </header>

        <div class="sidebar-backdrop" onclick="App.closeMobileSidebar()"></div>

        <aside class="sidebar no-print">
          <div>
            <div class="sidebar-brand-row">
              <a class="brand-inline" onclick="TeacherModule.switchTab('dashboard')">
                <span class="brand-mark sm">cm</span>
                <div>
                  <div class="brand-wordmark">curlymath</div>
                  <div style="font-size: 0.72rem; color: var(--text-tertiary);">영서중학교 수학과</div>
                </div>
              </a>
            </div>

            <div class="sidebar-section-label">수업 관리</div>
            <nav class="sidebar-nav">
              <button type="button" class="sidebar-nav-item teacher-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}" data-tab="dashboard">
                ${Icons.overview}
                <span>수업 현황</span>
              </button>
              <button type="button" class="sidebar-nav-item teacher-tab-btn ${activeTab === 'progress-tracker' ? 'active' : ''}" data-tab="progress-tracker">
                ${Icons.checklist}
                <span>진도 체크리스트</span>
              </button>
              <button type="button" class="sidebar-nav-item teacher-tab-btn ${activeTab === 'builder' ? 'active' : ''}" data-tab="builder">
                ${Icons.compass}
                <span>탐구 과제 배포</span>
              </button>
              <button type="button" class="sidebar-nav-item teacher-tab-btn ${activeTab === 'analytics' ? 'active' : ''}" data-tab="analytics">
                ${Icons.inbox}
                <span>제출 현황 · 명부</span>
              </button>
              <button type="button" class="sidebar-nav-item teacher-tab-btn ${activeTab === 'archive-seteuk' ? 'active' : ''}" data-tab="archive-seteuk">
                ${Icons.archive}
                <span>학생 기록 · 세특</span>
              </button>
            </nav>
          </div>

          <div class="sidebar-footer">
            <button type="button" class="btn btn-sm btn-secondary" style="width: 100%;" onclick="App.toggleUserRole()">
              학생 화면 미리보기
            </button>

            <div class="sidebar-user-row">
              <div style="display: flex; align-items: center; gap: 8px; min-width: 0;">
                <span class="user-avatar">${this.escapeHtml(u.name ? u.name[0] : '교')}</span>
                <div style="min-width: 0;">
                  <div style="font-size: 0.82rem; font-weight: 600; color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                    ${this.escapeHtml(u.name)}
                  </div>
                  <div style="font-size: 0.72rem; color: var(--text-tertiary);">교사 계정</div>
                </div>
              </div>
              <button type="button" class="btn btn-sm btn-ghost" onclick="App.logout()" title="로그아웃">
                ${Icons.logout}
              </button>
            </div>
          </div>
        </aside>

        <main class="workspace-main">
          <div id="teacher-main-view">
            ${TeacherModule.renderActiveTabView()}
          </div>
        </main>

        <div id="immersive-root"></div>
      </div>
    `;
  },

  toggleMobileSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const backdrop = document.querySelector('.sidebar-backdrop');
    if (sidebar) sidebar.classList.toggle('mobile-open');
    if (backdrop) backdrop.classList.toggle('mobile-open');
  },

  closeMobileSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const backdrop = document.querySelector('.sidebar-backdrop');
    if (sidebar) sidebar.classList.remove('mobile-open');
    if (backdrop) backdrop.classList.remove('mobile-open');
  },

  renderLandingLogin() {
    return `
      <div class="auth-shell">
        <div class="auth-card">
          <div class="auth-brand">
            <span class="brand-mark">cm</span>
            <span style="font-size: 0.84rem; font-weight: 600; color: var(--text-secondary);">영서중학교 수학과</span>
          </div>

          <h1 class="auth-title">curlymath 로그인</h1>
          <p class="auth-subtitle">학번과 비밀번호를 입력해 수학 탐구 과제를 시작하세요.</p>

          <div id="login-error-banner" style="display: none; margin-bottom: 14px; padding: 10px 12px; border-radius: var(--radius-sm); background: var(--danger-soft); border: 1px solid var(--danger-border); color: var(--danger); font-size: 0.83rem; line-height: 1.45;"></div>

          <form id="login-form" onsubmit="App.handleLogin(event)">
            <div class="form-group">
              <label class="form-label" for="login-id">학번 또는 아이디</label>
              <input type="text" id="login-id" class="input-control" required autocomplete="username" placeholder="예: 20328">
            </div>

            <div class="form-group">
              <label class="form-label" for="login-pw">비밀번호</label>
              <input type="password" id="login-pw" class="input-control" required autocomplete="current-password" placeholder="비밀번호 입력">
            </div>

            <button type="submit" id="login-submit-btn" class="btn btn-primary btn-lg" style="width: 100%; margin-top: 6px;">
              로그인
            </button>
          </form>

          <div class="auth-divider"></div>

          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <span style="font-size: 0.82rem; color: var(--text-secondary);">처음 접속하는 학생인가요?</span>
            <button type="button" class="btn btn-sm btn-secondary" onclick="App.openSignupModal()">
              학생 계정 등록
            </button>
          </div>
        </div>

        <!-- Student Sign-Up Modal -->
        <div id="signup-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="signup-modal-title">
          <div class="modal-content">
            <div class="modal-header">
              <h3 id="signup-modal-title" style="font-size: 1.08rem; font-weight: 700;">신규 학생 계정 등록</h3>
              <button type="button" class="close-btn" onclick="App.closeSignupModal()" aria-label="닫기">×</button>
            </div>

            <form id="signup-form" onsubmit="App.handleSignup(event)">
              <div id="signup-error-banner" style="display: none; margin-bottom: 14px; padding: 10px 12px; border-radius: var(--radius-sm); background: var(--danger-soft); border: 1px solid var(--danger-border); color: var(--danger); font-size: 0.83rem; line-height: 1.45;"></div>

              <div class="form-group">
                <label class="form-label" for="signup-id">학번 (5자리 숫자: 1·2·3학년)</label>
                <input type="text" id="signup-id" class="input-control" inputmode="numeric" maxlength="5" required oninput="App.syncSignupFieldsFromId(this.value)" placeholder="예: 10101, 20328, 30215">
              </div>

              <div class="form-group">
                <label class="form-label" for="signup-name">이름</label>
                <input type="text" id="signup-name" class="input-control" required placeholder="본인 성명 입력">
              </div>

              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                <div class="form-group">
                  <label class="form-label" for="signup-grade">학년</label>
                  <select id="signup-grade" class="input-control" required>
                    <option value="1">1학년</option>
                    <option value="2" selected>2학년</option>
                    <option value="3">3학년</option>
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label" for="signup-class">반</label>
                  <select id="signup-class" class="input-control" required>
                    <option value="1">1반</option>
                    <option value="2">2반</option>
                    <option value="3" selected>3반</option>
                    <option value="4">4반</option>
                    <option value="5">5반</option>
                    <option value="6">6반</option>
                    <option value="7">7반</option>
                    <option value="8">8반</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="signup-pw">비밀번호 설정</label>
                <input type="password" id="signup-pw" class="input-control" required placeholder="기억하기 쉬운 비밀번호 입력">
              </div>

              <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 20px;">
                <button type="button" class="btn btn-secondary" onclick="App.closeSignupModal()">취소</button>
                <button type="submit" id="signup-submit-btn" class="btn btn-primary">등록 및 시작하기</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  showLoginError(msg) {
    const el = document.getElementById('login-error-banner');
    if (el) {
      el.textContent = msg;
      el.style.display = 'block';
    }
  },

  showSignupError(msg) {
    const el = document.getElementById('signup-error-banner');
    if (el) {
      el.textContent = msg || '';
      el.style.display = msg ? 'block' : 'none';
    }
  },

  syncSignupFieldsFromId(rawVal) {
    const clean = String(rawVal || '').replace(/\D/g, '').slice(0, 5);
    const idEl = document.getElementById('signup-id');
    if (idEl && idEl.value !== clean) {
      idEl.value = clean;
    }
    this.showSignupError('');
    if (clean.length >= 1) {
      const g = clean.charAt(0);
      const gradeEl = document.getElementById('signup-grade');
      if (gradeEl && (g === '1' || g === '2' || g === '3')) {
        gradeEl.value = g;
      }
    }
    if (clean.length >= 3) {
      const cls = parseInt(clean.slice(1, 3), 10);
      const classEl = document.getElementById('signup-class');
      if (classEl && cls >= 1 && cls <= 8) {
        classEl.value = String(cls);
      }
    }
  },

  openSignupModal() {
    this.showSignupError('');
    const modal = document.getElementById('signup-modal');
    if (modal) modal.classList.add('active');
  },

  closeSignupModal() {
    this.showSignupError('');
    const modal = document.getElementById('signup-modal');
    if (modal) modal.classList.remove('active');
  },

  async handleSignup(e) {
    e.preventDefault();
    const id = document.getElementById('signup-id').value.trim();
    const name = document.getElementById('signup-name').value.trim();
    const grade = document.getElementById('signup-grade').value;
    const classNum = document.getElementById('signup-class').value;
    const password = document.getElementById('signup-pw').value.trim();
    const submitBtn = document.getElementById('signup-submit-btn');

    this.showSignupError('');

    if (!id || !name || !password) {
      const msg = '모든 항목을 입력해 주세요.';
      this.showSignupError(msg);
      this.toast(msg, 'error');
      return;
    }

    if (!/^[1-3][0-9]{4}$/.test(id)) {
      const msg = '학번은 1~3학년 5자리 숫자로 입력해 주세요. (예: 10101, 20328, 30215)';
      this.showSignupError(msg);
      this.toast(msg, 'error');
      return;
    }

    if (id.charAt(0) !== String(grade)) {
      const msg = `입력한 학번(${id})은 ${id.charAt(0)}학년입니다. 학년 선택을 확인해 주세요.`;
      this.showSignupError(msg);
      this.toast(msg, 'error');
      return;
    }

    if (password.length < 4) {
      const msg = '비밀번호는 4자 이상으로 설정해 주세요.';
      this.showSignupError(msg);
      this.toast(msg, 'error');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = '등록 중...';
    }

    try {
      const newStudent = { id, name, grade, classNum, password };
      const res = await CloudDB.registerStudent(newStudent);

      if (!res || !res.success) {
        const msg = (res && res.message) || '계정 등록에 실패했습니다. 잠시 후 다시 시도해 주세요.';
        this.showSignupError(msg);
        this.toast(msg, 'error');
        return;
      }

      const registeredUser = res.user || {
        id,
        name,
        grade: String(grade),
        classNum: String(classNum),
        role: 'student',
        authProvider: 'firebase_claims'
      };

      this.setFirebaseCustomToken(res.customToken || null);
      this.saveUserSession({
        id: registeredUser.id,
        name: registeredUser.name,
        grade: String(registeredUser.grade),
        classNum: String(registeredUser.classNum),
        role: 'student',
        authProvider: 'firebase_claims'
      });

      this.closeSignupModal();
      this.renderAppShell();
      this.toast(`${registeredUser.name} 학생(${registeredUser.grade}학년 ${registeredUser.classNum}반) 계정이 등록되었습니다.`);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = '등록 및 시작하기';
      }
    }
  },

  async handleLogin(e) {
    e.preventDefault();
    const inputId = document.getElementById('login-id').value.trim();
    const inputPw = document.getElementById('login-pw').value.trim();
    const submitBtn = document.getElementById('login-submit-btn');

    if (!inputId || !inputPw) {
      this.showLoginError('학번(또는 교사 아이디)과 비밀번호를 입력해 주세요.');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = '확인 중...';
    }

    try {
      const normalizedId = inputId.toLowerCase();
      const isStudentId = /^[1-3][0-9]{4}$/.test(inputId) || inputId === '2803';
      const isTeacherId = normalizedId === 'sjylim' || normalizedId === 'teacher_admin';

      // 1. Server-Verified Teacher Authentication (`authG1` mode: 'teacher') — Zero client-side secret checks
      if (isTeacherId) {
        const tRes = await CloudDB.authenticateTeacherFirebase(inputPw);
        if (tRes && tRes.ok && tRes.user) {
          this.setFirebaseCustomToken(tRes.customToken || null);
          this.saveUserSession({
            id: 'sjylim',
            name: tRes.user.name || '임종윤 교사',
            role: 'teacher',
            authProvider: 'firebase_claims'
          });
          await this.syncCloudDatabase();
          this.renderAppShell();
          return;
        }
        this.showLoginError((tRes && tRes.message) || '교사 인증에 실패했습니다. 아이디와 비밀번호를 확인해 주세요.');
        return;
      }

      if (!isStudentId) {
        this.showLoginError('학번(5자리 숫자) 또는 교사 아이디(sjylim)를 정확히 입력해 주세요.');
        return;
      }

      // 2. Server-Verified All-Grade (1, 2, 3) Student Authentication (`authG1` mode: 'student')
      const fbRes = await CloudDB.authenticateStudentFirebase(inputId, inputPw);
      if (fbRes && fbRes.ok && fbRes.user) {
        const u = fbRes.user;
        this.setFirebaseCustomToken(fbRes.customToken || null);
        this.saveUserSession({
          id: String(u.id).trim(),
          name: String(u.name).trim(),
          grade: String(u.grade || '1'),
          classNum: String(u.classNum || '1'),
          role: 'student',
          authProvider: 'firebase_claims'
        });
        await this.syncCloudDatabase();
        this.renderAppShell();
        return;
      }

      if (fbRes && fbRes.errorType === 'not_found') {
        this.showLoginError('등록되지 않은 학번입니다. 아래 [학생 계정 등록] 버튼으로 먼저 가입해 주세요.');
      } else {
        this.showLoginError((fbRes && fbRes.message) || '학번 또는 비밀번호가 일치하지 않습니다.');
      }
    } catch (err) {
      console.error('[App] Login error:', err);
      this.showLoginError('로그인 처리 중 일시적인 오류가 발생했습니다. 페이지를 새로고침한 뒤 다시 시도해 주세요.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = '로그인';
      }
    }
  },

  toggleUserRole(previewGrade = '1') {
    if (!AppState.currentUser) return;
    if (AppState.currentUser.role !== 'teacher' && !AppState.currentUser.isRealTeacher) {
      return;
    }

    document.body.classList.remove('immersive-open');

    if (AppState.currentUser.role === 'teacher') {
      const g = String(previewGrade || '1');
      AppState.currentUser = {
        id: g === '1' ? '10101' : '20101',
        name: `${g}학년 체험 학생`,
        grade: g,
        classNum: '1',
        role: 'student',
        isRealTeacher: true
      };
      if (typeof StudentModule !== 'undefined') {
        StudentModule.activeTab = 'lab';
        StudentModule.isImmersiveOpen = false;
        StudentModule.showAllGradesFallback = false;
      }
    } else if (AppState.currentUser.isRealTeacher) {
      AppState.currentUser = {
        id: 'sjylim',
        name: '임종윤 교사',
        role: 'teacher'
      };
    }

    this.renderAppShell();
  },

  switchPreviewGrade(grade) {
    if (!AppState.currentUser || !AppState.currentUser.isRealTeacher) return;
    const g = String(grade || '1');
    AppState.currentUser = {
      id: g === '1' ? '10101' : (g === '2' ? '20101' : '30101'),
      name: `${g}학년 체험 학생`,
      grade: g,
      classNum: '1',
      role: 'student',
      isRealTeacher: true
    };
    if (typeof StudentModule !== 'undefined') {
      StudentModule.showAllGradesFallback = false;
      StudentModule.isImmersiveOpen = false;
    }
    this.renderAppShell();
  }
};

window.App = App;
