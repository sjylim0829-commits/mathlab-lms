/**
 * curlymath — Student Portal (Clean Activity Launcher + 100vw×100dvh Immersive Stage)
 */

const StudentModule = {
  activeTab: 'lab', // 'lab' | 'history'
  activeActivityId: null,
  isImmersiveOpen: false,
  isBarCollapsed: false,
  showAllGradesFallback: false,
  grapherInstance: null,

  init() {
    this.render();
  },

  cleanActivityDesc(desc) {
    const raw = String(desc || '').trim();
    if (!raw || raw.includes('Git에 커밋') || raw.includes('math-app 프로젝트에서 개발')) {
      return '캔버스 도형·그래프를 직접 조작하며 교과서 단계별 확인 문항을 해결합니다.';
    }
    return raw;
  },

  formatGradeLabel(act, fallbackGrade) {
    const id = String((act && act.id) || '');
    const g = String((act && act.targetGrade) || '').trim();
    const idMatch = id.match(/^act-g([1-3])-u(\d+)$/i);
    if (idMatch) {
      return `중${idMatch[1]} · ${idMatch[2]}단원`;
    }
    if (g === '1' || (act.grade && act.grade.includes('1학년'))) return '중학교 1학년';
    if (g === '2' || (act.grade && act.grade.includes('2학년'))) return '중학교 2학년';
    if (g === '3' || (act.grade && act.grade.includes('3학년'))) return '중학교 3학년';
    if (g === 'all' || (act.grade && act.grade.includes('전체'))) return '공통 과정';
    return `중학교 ${fallbackGrade}학년`;
  },

  formatCardTitle(act) {
    const raw = String((act && act.title) || '').trim();
    const stripped = raw.replace(/^\[[1-3]학년\]\s*/, '').trim();
    return stripped || raw;
  },

  countSubmissionsForActivity(act, mySubs) {
    if (!act || !Array.isArray(mySubs) || mySubs.length === 0) return 0;
    const idMatch = String(act.id || '').match(/^act-g([1-3])-u(\d+)$/i);
    const unitTag = idMatch ? `[중${idMatch[1]}-${idMatch[2]}` : '';
    const rawTitle = String(act.title || '').trim();
    const normalizedActTitle = rawTitle
      .replace(/^\[[^\]]+\]\s*/, '')
      .replace(/^\d+\.\s*/, '')
      .trim();

    return mySubs.filter(sub => {
      const st = String(sub.activityTitle || '');
      if (!st) return false;
      if (unitTag && st.includes(unitTag)) return true;
      if (st === rawTitle) return true;
      if (normalizedActTitle && st.includes(normalizedActTitle)) return true;
      return false;
    }).length;
  },

  getCurrentStudent() {
    return (typeof AppState !== 'undefined' && AppState.currentUser) ? AppState.currentUser : {
      id: '20328',
      name: '학생',
      grade: '2',
      classNum: '1',
      role: 'student'
    };
  },

  getStudentActivities() {
    const allActivities = typeof TeacherModule !== 'undefined' ? TeacherModule.getActivities() : [];
    const currentUser = this.getCurrentStudent();
    const studentGrade = String(currentUser.grade || '2');

    if (this.showAllGradesFallback) {
      return allActivities;
    }

    return allActivities.filter(act => {
      if (!act.targetGrade || act.targetGrade === 'all' || act.targetGrade === '전체') return true;
      if (String(act.targetGrade) === studentGrade) return true;
      if (act.grade && (act.grade.includes(studentGrade + '학년') || act.grade.includes('전체'))) return true;
      return false;
    });
  },

  getStudentSubmissions() {
    const currentUser = this.getCurrentStudent();
    const allSubs = (typeof CloudDB !== 'undefined' && CloudDB.getSubmissionsFromLocal)
      ? CloudDB.getSubmissionsFromLocal()
      : [];
    return allSubs.filter(s => String(s.studentId).trim() === String(currentUser.id).trim());
  },

  switchTab(tab) {
    this.activeTab = tab;
    if (this.isImmersiveOpen) {
      this.closeImmersiveActivity(false);
    }
    // Sync topbar segmented buttons if present
    document.querySelectorAll('.student-topbar .segmented-tab').forEach((btn, idx) => {
      const target = idx === 0 ? 'lab' : 'history';
      btn.classList.toggle('active', target === tab);
    });
    this.render();
  },

  toggleShowAllGrades() {
    this.showAllGradesFallback = !this.showAllGradesFallback;
    this.render();
  },

  render() {
    const mainEl = document.getElementById('student-main-view');
    if (mainEl) {
      mainEl.innerHTML = this.activeTab === 'history'
        ? this.renderHistoryView()
        : this.renderLauncherView();
    }
    this.renderImmersiveStage();
  },

  // Backward compatibility alias if referenced externally
  renderLabView() {
    return this.renderLauncherView();
  },

  renderLauncherView() {
    const currentUser = this.getCurrentStudent();
    const studentGrade = String(currentUser.grade || '2');
    const allActivities = typeof TeacherModule !== 'undefined' ? TeacherModule.getActivities() : [];
    const activities = this.getStudentActivities();
    const mySubs = this.getStudentSubmissions();

    const cardsHtml = activities.map(act => {
      const cleanTitle = App.escapeHtml(this.formatCardTitle(act));
      const cleanDesc = App.escapeHtml(this.cleanActivityDesc(act.desc));
      const gradeBadge = App.escapeHtml(this.formatGradeLabel(act, studentGrade));
      const matchedCount = this.countSubmissionsForActivity(act, mySubs);

      return `
        <button type="button" class="activity-card" onclick="StudentModule.openImmersiveActivity('${App.escapeHtml(act.id)}')">
          <div>
            <div class="activity-card-meta">
              <span class="badge badge-neutral">${gradeBadge}</span>
              ${matchedCount > 0
                ? `<span class="badge badge-success">제출 ${matchedCount}건</span>`
                : `<span class="badge badge-accent">참여 가능</span>`
              }
            </div>
            <h3 class="activity-card-title">${cleanTitle}</h3>
            <p class="activity-card-desc">${cleanDesc}</p>
          </div>

          <div class="activity-card-footer">
            <span>전체 화면으로 탐구 시작</span>
            ${Icons.arrowRight}
          </div>
        </button>
      `;
    }).join('');

    const emptyHtml = `
      <div class="empty-state">
        <div class="empty-state-title">${studentGrade}학년에 배정된 탐구 과제가 아직 없습니다</div>
        <p class="empty-state-desc">담당 선생님이 단원 탐구 과제를 배포하면 이곳에 표시됩니다.</p>
        ${allActivities.length > 0 && !this.showAllGradesFallback ? `
          <div style="margin-top: 14px;">
            <button type="button" class="btn btn-sm btn-secondary" onclick="StudentModule.toggleShowAllGrades()">
              전체 학년 과제 보기 (${allActivities.length}개)
            </button>
          </div>
        ` : ''}
      </div>
    `;

    return `
      <div>
        <div class="page-header">
          <div>
            <div class="page-eyebrow">${App.escapeHtml(studentGrade)}학년 ${App.escapeHtml(currentUser.classNum || '1')}반 수학 탐구실</div>
            <h1 class="page-title">나의 탐구 과제</h1>
            <p class="page-desc">과제 카드를 선택하면 태블릿 화면 전체 크기로 실습이 열립니다.</p>
          </div>
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            ${currentUser.isRealTeacher ? `
              <div class="segmented-tabs" aria-label="미리보기 학년 전환">
                <button type="button" class="segmented-tab ${studentGrade === '1' ? 'active' : ''}" onclick="App.switchPreviewGrade('1')">1학년 보기</button>
                <button type="button" class="segmented-tab ${studentGrade === '2' ? 'active' : ''}" onclick="App.switchPreviewGrade('2')">2학년 보기</button>
              </div>
            ` : ''}
            ${this.showAllGradesFallback ? `
              <button type="button" class="btn btn-sm btn-secondary" onclick="StudentModule.toggleShowAllGrades()">
                내 학년(${App.escapeHtml(studentGrade)}학년)만 보기
              </button>
            ` : ''}
            <span class="badge badge-neutral tabular-nums">배정 과제 ${activities.length}개</span>
          </div>
        </div>

        ${activities.length > 0 ? `<div class="activity-grid">${cardsHtml}</div>` : emptyHtml}
      </div>
    `;
  },

  renderHistoryView() {
    const currentUser = this.getCurrentStudent();
    const mySubs = this.getStudentSubmissions();

    return `
      <div>
        <div class="page-header">
          <div>
            <div class="page-eyebrow">${App.escapeHtml(currentUser.name)} (${App.escapeHtml(currentUser.id)})</div>
            <h1 class="page-title">나의 제출 기록</h1>
            <p class="page-desc">탐구 웹앱에서 채점·제출 완료한 활동 내역이 자동으로 기록됩니다.</p>
          </div>
          <span class="badge badge-neutral tabular-nums">총 ${mySubs.length}건 제출</span>
        </div>

        ${mySubs.length === 0 ? `
          <div class="empty-state">
            <div class="empty-state-title">아직 제출된 탐구 기록이 없습니다</div>
            <p class="empty-state-desc">과제 목록에서 탐구 활동을 수행하고 채점을 완료하면 이곳에 기록됩니다.</p>
            <div style="margin-top: 14px;">
              <button type="button" class="btn btn-sm btn-primary" onclick="StudentModule.switchTab('lab')">
                과제 목록으로 이동
              </button>
            </div>
          </div>
        ` : `
          <div class="surface-card" style="padding: 0; overflow: hidden;">
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th style="width: 160px;">제출 일시</th>
                    <th>탐구 과제명</th>
                    <th>작성 답안 / 수행 기록</th>
                    <th style="width: 90px; text-align: right;">성취도</th>
                  </tr>
                </thead>
                <tbody>
                  ${mySubs.map(sub => `
                    <tr>
                      <td class="tabular-nums" style="font-size: 0.78rem; color: var(--text-tertiary); white-space: nowrap;">
                        ${App.escapeHtml(sub.submittedAt || '-')}
                      </td>
                      <td style="font-weight: 600; color: var(--text-primary);">
                        ${App.escapeHtml(sub.activityTitle || '수학 탐구 과제')}
                      </td>
                      <td style="max-width: 380px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text-secondary);">
                        ${App.escapeHtml(sub.answerText || '-')}
                      </td>
                      <td class="tabular-nums" style="text-align: right;">
                        <span class="badge badge-success">${Number(sub.score) || 100}점</span>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `}
      </div>
    `;
  },

  openImmersiveActivity(actId) {
    this.activeActivityId = actId;
    this.isImmersiveOpen = true;
    this.isBarCollapsed = false;
    this.renderImmersiveStage();
  },

  selectActivity(actId) {
    this.openImmersiveActivity(actId);
  },

  closeImmersiveActivity(shouldRender = true) {
    this.isImmersiveOpen = false;
    document.body.classList.remove('immersive-open');
    const root = document.getElementById('immersive-root');
    if (root) root.innerHTML = '';
    if (shouldRender) {
      this.render();
    }
  },

  toggleImmersiveBar() {
    this.isBarCollapsed = !this.isBarCollapsed;
    const stage = document.getElementById('student-immersive-stage');
    if (stage) {
      stage.classList.toggle('bar-collapsed', this.isBarCollapsed);
    }
  },

  renderImmersiveStage() {
    const root = document.getElementById('immersive-root');
    if (!root) return;

    if (!this.isImmersiveOpen || !this.activeActivityId) {
      document.body.classList.remove('immersive-open');
      root.innerHTML = '';
      return;
    }

    const allActivities = typeof TeacherModule !== 'undefined' ? TeacherModule.getActivities() : [];
    const activeAct = allActivities.find(a => a.id === this.activeActivityId);
    if (!activeAct) {
      this.closeImmersiveActivity(false);
      return;
    }

    document.body.classList.add('immersive-open');
    const currentUser = this.getCurrentStudent();
    const embedUrl = activeAct.url ? App.buildEmbedUrl(activeAct.url, currentUser) : '';

    root.innerHTML = `
      <section id="student-immersive-stage" class="immersive-stage ${this.isBarCollapsed ? 'bar-collapsed' : ''}" aria-label="탐구 활동 전체 화면">
        <!-- Floating Restore/Exit Pill (Visible Only When Top Bar Is Collapsed) -->
        <div class="immersive-floating-pill">
          <button type="button" class="immersive-pill-action" onclick="StudentModule.closeImmersiveActivity()" title="과제 목록으로 돌아가기">
            ← 목록
          </button>
          <span style="opacity: 0.35;">|</span>
          <button type="button" class="immersive-pill-action" onclick="StudentModule.toggleImmersiveBar()" title="상단 도구바 펼치기">
            상단바
          </button>
        </div>

        <!-- Slim 40px Top Control Bar -->
        <header class="immersive-bar">
          <div class="immersive-bar-left">
            <button type="button" class="immersive-back-btn" onclick="StudentModule.closeImmersiveActivity()">
              ${Icons.arrowLeft}
              <span>과제 목록</span>
            </button>
            <span class="immersive-title" id="student-active-title">${App.escapeHtml(activeAct.title)}</span>
          </div>

          <div class="immersive-bar-right">
            <span class="hide-xs" style="font-size: 0.78rem; color: var(--text-tertiary); white-space: nowrap;">
              ${App.escapeHtml(currentUser.grade || '2')}-${App.escapeHtml(currentUser.classNum || '1')} ${App.escapeHtml(currentUser.name)}
            </span>
            ${embedUrl ? `
              <button type="button" class="immersive-tool-btn" onclick="StudentModule.reloadActivityIframe()" title="최신 수정사항 새로고침">
                ${Icons.refresh}
                <span class="hide-xs">새로고침</span>
              </button>
              <a class="immersive-tool-btn" href="${App.escapeHtml(embedUrl)}" target="_blank" rel="noopener" title="새 브라우저 탭에서 단독 실행">
                <span class="hide-xs">새 탭 열기</span>
                ${Icons.external}
              </a>
            ` : `
              <button type="button" class="btn btn-sm btn-primary" onclick="StudentModule.submitSolution()">
                답안 제출
              </button>
            `}
            <button type="button" class="immersive-tool-btn" onclick="StudentModule.toggleImmersiveBar()" title="상단바를 숨겨 화면 높이를 최대로 넓힙니다">
              ${Icons.minimize}
              <span class="hide-xs">바 숨김</span>
            </button>
          </div>
        </header>

        <!-- Edge-to-Edge Body -->
        <div class="immersive-body">
          ${embedUrl ? `
            <iframe
              id="math-app-iframe"
              class="immersive-iframe"
              src="${App.escapeHtml(embedUrl)}"
              title="${App.escapeHtml(activeAct.title)}"
              allow="fullscreen; clipboard-write"
              onload="StudentModule.onIframeLoaded(this)"
            ></iframe>
          ` : `
            <div style="max-width: 1100px; margin: 0 auto; padding: 24px; display: grid; grid-template-columns: 1.2fr 1fr; gap: 20px; height: 100%; overflow-y: auto;">
              <div class="surface-card" style="display: flex; flex-direction: column; gap: 10px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <strong style="font-size: 0.95rem;">그래프 시뮬레이터</strong>
                  <span id="student-current-formula-badge" style="font-family: var(--font-mono); font-size: 0.82rem; color: var(--accent);">
                    f(x) = x² - 2
                  </span>
                </div>
                <div style="flex: 1; min-height: 320px;">
                  <canvas id="student-grapher-canvas" style="width: 100%; height: 100%;"></canvas>
                </div>
              </div>
              <div style="display: flex; flex-direction: column; gap: 14px;">
                <div class="surface-card">
                  <div class="form-label">탐구 안내</div>
                  <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55;">
                    ${App.escapeHtml(this.cleanActivityDesc(activeAct.desc))}
                  </p>
                </div>
                <div class="surface-card">
                  <label class="form-label" for="student-formula-input">탐구 결과 및 작성 수식</label>
                  <textarea id="student-formula-input" class="input-control" rows="5" placeholder="발견한 성질이나 수식을 입력하세요."></textarea>
                </div>
              </div>
            </div>
          `}
        </div>
      </section>
    `;

    if (!embedUrl) {
      setTimeout(() => this.initCanvas(), 50);
    }
  },

  onIframeLoaded(iframe) {
    const currentUser = this.getCurrentStudent();
    try {
      if (iframe && iframe.contentWindow && typeof CloudDB !== 'undefined') {
        const targetOrigin = CloudDB.getTargetOriginForUrl(iframe.src);
        if (!targetOrigin) return;
        const token = (typeof App !== 'undefined' && App.getFirebaseCustomToken)
          ? App.getFirebaseCustomToken()
          : null;
        iframe.contentWindow.postMessage({
          type: 'MATH_LMS_INIT_STUDENT',
          student: {
            id: currentUser.id,
            name: currentUser.name,
            grade: currentUser.grade,
            classNum: currentUser.classNum,
            role: currentUser.role
          },
          customToken: currentUser.role === 'teacher' ? null : token
        }, targetOrigin);
      }
    } catch (e) {}
  },

  reloadActivityIframe() {
    const iframe = document.getElementById('math-app-iframe');
    if (!iframe) return;
    const allActivities = typeof TeacherModule !== 'undefined' ? TeacherModule.getActivities() : [];
    const activeAct = allActivities.find(a => String(a.id) === String(this.activeActivityId));
    if (activeAct && activeAct.url) {
      iframe.src = App.buildEmbedUrl(activeAct.url, this.getCurrentStudent(), true);
      App.toast('최신 탐구 화면으로 새로고침했습니다.');
    }
  },

  initCanvas() {
    const canvas = document.getElementById('student-grapher-canvas');
    if (canvas && typeof MathGrapher !== 'undefined') {
      this.grapherInstance = new MathGrapher(canvas, {
        funcType: 'quadratic',
        a: 1.0,
        b: 0.0,
        c: -2.0,
        x0: 1.0,
        showTangent: true
      });
    }
  },

  async submitSolution() {
    const input = document.getElementById('student-formula-input');
    const answerText = input && input.value.trim() ? input.value.trim() : '탐구 과제 완료';
    const currentUser = this.getCurrentStudent();
    const activeTitleEl = document.getElementById('student-active-title');
    const activeTitle = activeTitleEl ? activeTitleEl.textContent.trim() : '수학 탐구 과제';

    await CloudDB.saveActivityResult({
      studentId: currentUser.id,
      studentName: currentUser.name,
      grade: currentUser.grade || '2',
      classNum: currentUser.classNum || '1',
      activityTitle: activeTitle,
      answerText: answerText,
      score: 100
    });

    App.toast('탐구 답안이 제출되었습니다.');
  }
};

window.StudentModule = StudentModule;
