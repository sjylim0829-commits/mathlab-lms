/**
 * curlymath — Teacher Workspace Module (Overview, Activity Distribution, Submissions & Roster)
 */

const LOCAL_STORAGE_KEY_ACTIVITIES = 'mathlab_registered_activities';

const TeacherModule = {
  activeTab: 'dashboard',
  activeActivityId: null,
  previewActivityId: null,
  isPreviewBarCollapsed: false,
  activityGradeFilter: 'all',
  dashboardActivityGradeFilter: 'all',
  rosterGradeFilter: 'all',
  rosterSearchQuery: '',

  getActivities() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY_ACTIVITIES);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const cleaned = parsed.filter(a => !String(a.id || '').startsWith('REDBOOK-'));
          return (typeof CloudDB !== 'undefined' && CloudDB.sortActivities)
            ? CloudDB.sortActivities(cleaned)
            : cleaned;
        }
      }
    } catch (e) {}
    if (typeof CloudDB !== 'undefined' && CloudDB.getOfficialUnitActivities) {
      return CloudDB.getOfficialUnitActivities();
    }
    return [];
  },

  matchesGradeFilter(act, grade) {
    if (grade === 'all') return true;
    const tg = String((act && act.targetGrade) || '').trim();
    if (tg === grade) return true;
    if (act && act.grade && act.grade.includes(grade + '학년')) return true;
    return false;
  },

  setDashboardActivityGradeFilter(grade) {
    this.dashboardActivityGradeFilter = grade;
    const contentArea = document.getElementById('teacher-main-view');
    if (contentArea && this.activeTab === 'dashboard') {
      contentArea.innerHTML = this.renderDashboard();
    }
  },

  saveActivities(list) {
    try {
      const sorted = (typeof CloudDB !== 'undefined' && CloudDB.sortActivities)
        ? CloudDB.sortActivities(list)
        : list;
      localStorage.setItem(LOCAL_STORAGE_KEY_ACTIVITIES, JSON.stringify(sorted));
    } catch (e) {}
  },

  cleanDesc(desc) {
    const raw = String(desc || '').trim();
    if (!raw || raw.includes('Git에 커밋') || raw.includes('math-app 프로젝트에서 개발')) {
      return '대화형 도형·그래프 조작 및 교과서 단계별 확인 문항 모듈';
    }
    return raw;
  },

  init() {
    this.bindTabEvents();
  },

  bindTabEvents() {
    if (this._tabEventsBound) return;
    this._tabEventsBound = true;

    document.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('.teacher-tab-btn');
      if (tabBtn && tabBtn.dataset.tab) {
        this.switchTab(tabBtn.dataset.tab);
      }
    });
  },

  renderActiveTabView() {
    if (this.activeTab === 'progress-tracker') return ProgressModule.renderView();
    if (this.activeTab === 'archive-seteuk') return ArchiveModule.renderView();
    if (this.activeTab === 'builder') return this.renderActivityBuilder();
    if (this.activeTab === 'analytics') return this.renderAnalytics();
    return this.renderDashboard();
  },

  switchTab(tabName) {
    this.activeTab = tabName;
    document.querySelectorAll('.teacher-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    if (typeof App !== 'undefined' && App.closeMobileSidebar) {
      App.closeMobileSidebar();
    }

    const contentArea = document.getElementById('teacher-main-view');
    if (!contentArea) return;
    contentArea.innerHTML = this.renderActiveTabView();
  },

  computeSyllabusSummary(grade = 2) {
    if (typeof ProgressModule === 'undefined') return { avgPct: 0, totalPeriods: 0 };
    ProgressModule.initSyllabusData();
    const syl = ProgressModule.syllabusData[grade] || [];
    const totalPeriods = syl.length || 1;
    const totalClasses = grade === 3 ? 6 : 8;
    let sumPct = 0;

    for (let c = 1; c <= totalClasses; c++) {
      const checked = (ProgressModule.checklistData[grade] && ProgressModule.checklistData[grade][c]) || [];
      sumPct += (checked.length / totalPeriods) * 100;
    }
    return {
      avgPct: Math.round(sumPct / totalClasses),
      totalPeriods: syl.length
    };
  },

  // 1. Live Teacher Overview (Zero Hardcoded Dummy Numbers)
  renderDashboard() {
    const students = AppState.demoStudents || [];
    const activities = this.getActivities();
    const submissions = (typeof CloudDB !== 'undefined' && CloudDB.getSubmissionsFromLocal)
      ? CloudDB.getSubmissionsFromLocal()
      : [];

    const g1Count = students.filter(s => String(s.grade) === '1').length;
    const g2Count = students.filter(s => String(s.grade) === '2').length;
    const g3Count = students.filter(s => String(s.grade) === '3').length;

    const g2Progress = this.computeSyllabusSummary(2);
    const recentSubs = submissions.slice(0, 6);
    const g1ActCount = activities.filter(a => this.matchesGradeFilter(a, '1')).length;
    const g2ActCount = activities.filter(a => this.matchesGradeFilter(a, '2')).length;
    const dashboardActivities = activities.filter(a => this.matchesGradeFilter(a, this.dashboardActivityGradeFilter));

    return `
      <div>
        <div class="page-header">
          <div>
            <div class="page-eyebrow">영서중학교 수학과 · 임종윤 교사</div>
            <h1 class="page-title">수업 현황</h1>
            <p class="page-desc">실시간 클라우드 DB에 연동된 학생 가입, 단원 진도, 탐구 과제 제출 현황입니다.</p>
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button type="button" class="btn btn-secondary teacher-tab-btn" data-tab="progress-tracker">
              ${Icons.checklist}
              <span>진도 체크리스트</span>
            </button>
            <button type="button" class="btn btn-primary teacher-tab-btn" data-tab="builder">
              ${Icons.plus}
              <span>탐구 과제 배포</span>
            </button>
          </div>
        </div>

        <!-- Live Stat Strip -->
        <div class="stat-strip">
          <div class="stat-cell">
            <span class="stat-label">등록 학생 수</span>
            <div>
              <span class="stat-value">${students.length}</span><span class="stat-unit">명</span>
            </div>
            <span class="stat-sub tabular-nums">1학년 ${g1Count} · 2학년 ${g2Count} · 3학년 ${g3Count}</span>
          </div>

          <div class="stat-cell">
            <span class="stat-label">배포 중인 탐구 과제</span>
            <div>
              <span class="stat-value">${activities.length}</span><span class="stat-unit">개</span>
            </div>
            <span class="stat-sub tabular-nums">1학년 ${g1ActCount}단원 · 2학년 ${g2ActCount}단원</span>
          </div>

          <div class="stat-cell">
            <span class="stat-label">누적 과제 제출</span>
            <div>
              <span class="stat-value">${submissions.length >= 1000 ? '1,000+' : submissions.length.toLocaleString('ko-KR')}</span><span class="stat-unit">건</span>
            </div>
            <span class="stat-sub">Supabase 자동 수집</span>
          </div>

          <div class="stat-cell">
            <span class="stat-label">2학년 평균 진도율</span>
            <div>
              <span class="stat-value">${g2Progress.avgPct}</span><span class="stat-unit">%</span>
            </div>
            <span class="stat-sub tabular-nums">1~8반 기준 (${g2Progress.totalPeriods}차시)</span>
          </div>
        </div>

        <!-- Two-Column Practical Split -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 18px; align-items: start;">
          <!-- Left: Recent Student Submissions -->
          <div class="surface-card" style="padding: 0; overflow: hidden;">
            <div style="padding: 16px 20px; border-bottom: 1px solid var(--border-subtle); display: flex; justify-content: space-between; align-items: center;">
              <strong style="font-size: 0.95rem;">최근 제출된 탐구 기록</strong>
              <button type="button" class="btn btn-sm btn-ghost teacher-tab-btn" data-tab="analytics">
                전체 보기 ${Icons.arrowRight}
              </button>
            </div>

            ${recentSubs.length === 0 ? `
              <div style="padding: 36px 20px; text-align: center; color: var(--text-tertiary); font-size: 0.85rem;">
                아직 수집된 학생 제출 내역이 없습니다.
              </div>
            ` : `
              <div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>학생</th>
                      <th>과제명</th>
                      <th style="text-align: right;">성취도</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${recentSubs.map(sub => `
                      <tr>
                        <td style="white-space: nowrap;">
                          <strong style="font-weight: 600;">${App.escapeHtml(sub.studentName)}</strong>
                          <span class="tabular-nums" style="font-size: 0.76rem; color: var(--text-tertiary); margin-left: 4px;">${App.escapeHtml(sub.studentId)}</span>
                        </td>
                        <td style="max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text-secondary);">
                          ${App.escapeHtml(sub.activityTitle)}
                        </td>
                        <td class="tabular-nums" style="text-align: right;">
                          <span class="badge badge-success">${Number(sub.score) || 100}점</span>
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            `}
          </div>

          <!-- Right: Active Deployed Modules -->
          <div class="surface-card" style="padding: 0; overflow: hidden;">
            <div style="padding: 14px 20px; border-bottom: 1px solid var(--border-subtle); display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
              <strong style="font-size: 0.95rem;">배포 중인 탐구 과제</strong>
              <div style="display: flex; align-items: center; gap: 8px;">
                <div class="segmented-tabs" style="padding: 2px;">
                  <button type="button" class="segmented-tab ${this.dashboardActivityGradeFilter === 'all' ? 'active' : ''}" style="padding: 3px 8px; font-size: 0.76rem;" onclick="TeacherModule.setDashboardActivityGradeFilter('all')">전체 (${activities.length})</button>
                  <button type="button" class="segmented-tab ${this.dashboardActivityGradeFilter === '1' ? 'active' : ''}" style="padding: 3px 8px; font-size: 0.76rem;" onclick="TeacherModule.setDashboardActivityGradeFilter('1')">1학년 (${g1ActCount})</button>
                  <button type="button" class="segmented-tab ${this.dashboardActivityGradeFilter === '2' ? 'active' : ''}" style="padding: 3px 8px; font-size: 0.76rem;" onclick="TeacherModule.setDashboardActivityGradeFilter('2')">2학년 (${g2ActCount})</button>
                </div>
                <button type="button" class="btn btn-sm btn-ghost teacher-tab-btn" data-tab="builder">
                  관리하기 ${Icons.arrowRight}
                </button>
              </div>
            </div>

            ${dashboardActivities.length === 0 ? `
              <div style="padding: 36px 20px; text-align: center; color: var(--text-tertiary); font-size: 0.85rem;">
                등록된 탐구 과제가 없습니다. [탐구 과제 배포] 메뉴에서 URL을 등록하세요.
              </div>
            ` : `
              <div class="dashboard-activity-list">
                ${dashboardActivities.map((act, idx) => `
                  <div style="padding: 11px 20px; ${idx < dashboardActivities.length - 1 ? 'border-bottom: 1px solid var(--border-subtle);' : ''} display: flex; align-items: center; justify-content: space-between; gap: 12px;">
                    <div style="min-width: 0; display: flex; align-items: center; gap: 8px;">
                      <span class="badge ${this.matchesGradeFilter(act, '1') ? 'badge-accent' : 'badge-neutral'}">${App.escapeHtml(act.grade || '공통')}</span>
                      <div style="font-size: 0.88rem; font-weight: 600; color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                        ${App.escapeHtml(act.title)}
                      </div>
                    </div>
                    <button type="button" class="btn btn-sm btn-secondary" onclick="TeacherModule.openPreviewActivity('${App.escapeHtml(act.id)}')">
                      실행
                    </button>
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  },

  // 2. Inquiry Activity Distribution & Full-Viewport Preview
  setActivityGradeFilter(grade) {
    this.activityGradeFilter = grade;
    const contentArea = document.getElementById('teacher-main-view');
    if (contentArea) contentArea.innerHTML = this.renderActivityBuilder();
  },

  renderActivityBuilder() {
    const allActivities = this.getActivities();
    const g1Count = allActivities.filter(a => this.matchesGradeFilter(a, '1')).length;
    const g2Count = allActivities.filter(a => this.matchesGradeFilter(a, '2')).length;
    const g3Count = allActivities.filter(a => this.matchesGradeFilter(a, '3')).length;

    const officialCatalog = (typeof CloudDB !== 'undefined' && CloudDB.getOfficialUnitActivities)
      ? CloudDB.getOfficialUnitActivities()
      : [];
    const existingIds = new Set(allActivities.map(a => a.id));
    const missingOfficialCount = officialCatalog.filter(o => !existingIds.has(o.id)).length;

    const filtered = this.activityGradeFilter === 'all'
      ? allActivities
      : allActivities.filter(a => this.matchesGradeFilter(a, this.activityGradeFilter));

    return `
      <div>
        <div class="page-header">
          <div>
            <div class="page-eyebrow">학생 런처 연동</div>
            <h1 class="page-title">탐구 과제 배포</h1>
            <p class="page-desc">중1·중2 단원별 인터랙티브 수학 웹앱이 등록되어 있으며 해당 학년 학생 런처에 즉시 노출됩니다.</p>
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            ${missingOfficialCount > 0 ? `
              <button type="button" class="btn btn-secondary" onclick="TeacherModule.handleRestoreOfficialCatalog()">
                ${Icons.refresh}
                <span>누락 단원 복원 (${missingOfficialCount}개)</span>
              </button>
            ` : ''}
            <button type="button" class="btn btn-primary" onclick="TeacherModule.toggleEmbedForm()">
              ${Icons.plus}
              <span>새 탐구 과제 등록</span>
            </button>
          </div>
        </div>

        <!-- Collapsible Registration Form -->
        <div id="activity-embed-form-container" class="surface-card" style="margin-bottom: 20px; display: none;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <strong style="font-size: 0.98rem;">신규 탐구 과제 등록</strong>
            <button type="button" class="close-btn" onclick="TeacherModule.toggleEmbedForm()" aria-label="닫기">×</button>
          </div>

          <form onsubmit="TeacherModule.handleRegisterEmbeddedActivity(event)">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px;">
              <div class="form-group">
                <label class="form-label" for="embed-title-input">과제 제목</label>
                <input type="text" id="embed-title-input" class="input-control" required placeholder="예: [2학년] 삼각형의 성질">
              </div>

              <div class="form-group">
                <label class="form-label" for="embed-grade-select">배포 대상 학년</label>
                <select id="embed-grade-select" class="input-control">
                  <option value="1">1학년 전용</option>
                  <option value="2" selected>2학년 전용</option>
                  <option value="3">3학년 전용</option>
                  <option value="all">전체 학년 공통</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="embed-url-input">웹앱 URL 주소</label>
              <input type="url" id="embed-url-input" class="input-control" required placeholder="https://sjylim0829-commits.github.io/redbook-math-app/...">
            </div>

            <div class="form-group">
              <label class="form-label" for="embed-desc-input">학생 안내 문구 (선택)</label>
              <input type="text" id="embed-desc-input" class="input-control" placeholder="예: 도형을 직접 드래그하여 합동 조건을 확인하고 단계별 빈칸을 채워 보세요.">
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px;">
              <button type="button" class="btn btn-secondary" onclick="TeacherModule.toggleEmbedForm()">취소</button>
              <button type="submit" class="btn btn-primary">과제 배포하기</button>
            </div>
          </form>
        </div>

        <!-- Filter Bar -->
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 14px;">
          <div style="display: flex; gap: 6px; flex-wrap: wrap;">
            <button type="button" class="grade-tab-btn tabular-nums ${this.activityGradeFilter === 'all' ? 'active' : ''}" onclick="TeacherModule.setActivityGradeFilter('all')">
              전체 (${allActivities.length})
            </button>
            <button type="button" class="grade-tab-btn tabular-nums ${this.activityGradeFilter === '1' ? 'active' : ''}" onclick="TeacherModule.setActivityGradeFilter('1')">
              1학년 (${g1Count})
            </button>
            <button type="button" class="grade-tab-btn tabular-nums ${this.activityGradeFilter === '2' ? 'active' : ''}" onclick="TeacherModule.setActivityGradeFilter('2')">
              2학년 (${g2Count})
            </button>
            <button type="button" class="grade-tab-btn tabular-nums ${this.activityGradeFilter === '3' ? 'active' : ''}" onclick="TeacherModule.setActivityGradeFilter('3')">
              3학년 (${g3Count})
            </button>
          </div>
          <span style="font-size: 0.8rem; color: var(--text-tertiary);">
            [전체 화면 실행]을 누르면 전자칠판·태블릿 전체 크기로 열립니다.
          </span>
        </div>

        ${filtered.length === 0 ? `
          <div class="empty-state">
            <div class="empty-state-title">해당 조건에 등록된 탐구 과제가 없습니다</div>
            <p class="empty-state-desc">상단의 [새 탐구 과제 등록] 버튼으로 단원 웹앱 URL을 추가해 주세요.</p>
          </div>
        ` : `
          <div class="activity-grid">
            ${filtered.map(act => {
              const teacherEmbedUrl = act.url ? App.buildEmbedUrl(act.url, AppState.currentUser) : '';
              return `
                <div class="surface-card" style="display: flex; flex-direction: column; justify-content: space-between; gap: 16px;">
                  <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px;">
                      <span class="badge badge-accent">${App.escapeHtml(act.grade || '공통')}</span>
                      <div style="display: flex; gap: 6px;">
                        <button type="button" class="btn btn-sm btn-secondary" onclick="TeacherModule.openEditModal('${App.escapeHtml(act.id)}')" title="과제 정보 수정">
                          <span>수정</span>
                        </button>
                        <button type="button" class="btn btn-sm btn-danger-soft" onclick="TeacherModule.deleteActivity('${App.escapeHtml(act.id)}')" title="과제 삭제">
                          ${Icons.trash}
                          <span>삭제</span>
                        </button>
                      </div>
                    </div>
                    <h3 style="font-size: 1.04rem; font-weight: 700; color: var(--text-primary); margin-bottom: 6px;">
                      ${App.escapeHtml(act.title)}
                    </h3>
                    <p style="font-size: 0.84rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 8px;">
                      ${App.escapeHtml(this.cleanDesc(act.desc))}
                    </p>
                    <div style="font-family: var(--font-mono); font-size: 0.74rem; color: var(--text-tertiary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                      ${App.escapeHtml(act.url || '')}
                    </div>
                  </div>

                  <div style="display: flex; gap: 8px; padding-top: 12px; border-top: 1px solid var(--border-subtle);">
                    <button type="button" class="btn btn-sm btn-primary" style="flex: 1;" onclick="TeacherModule.openPreviewActivity('${App.escapeHtml(act.id)}')">
                      전체 화면 실행
                    </button>
                    ${teacherEmbedUrl ? `
                      <a class="btn btn-sm btn-secondary" href="${App.escapeHtml(teacherEmbedUrl)}" target="_blank" rel="noopener">
                        새 탭 ${Icons.external}
                      </a>
                    ` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}

        <!-- Activity Edit Modal -->
        <div id="activity-edit-modal" class="modal-overlay" role="dialog" aria-modal="true">
          <div class="modal-content">
            <div class="modal-header">
              <h3 style="font-size: 1.05rem; font-weight: 700;">탐구 과제 정보 수정</h3>
              <button type="button" class="close-btn" onclick="TeacherModule.closeEditModal()" aria-label="닫기">×</button>
            </div>
            <form onsubmit="TeacherModule.handleUpdateActivity(event)">
              <input type="hidden" id="edit-act-id">
              <div class="form-group">
                <label class="form-label" for="edit-title-input">과제 제목</label>
                <input type="text" id="edit-title-input" class="input-control" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="edit-grade-select">배포 대상 학년</label>
                <select id="edit-grade-select" class="input-control">
                  <option value="1">1학년 전용</option>
                  <option value="2">2학년 전용</option>
                  <option value="3">3학년 전용</option>
                  <option value="all">전체 학년 공통</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="edit-url-input">웹앱 URL 주소</label>
                <input type="url" id="edit-url-input" class="input-control" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="edit-desc-input">학생 안내 문구</label>
                <input type="text" id="edit-desc-input" class="input-control">
              </div>
              <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 16px;">
                <button type="button" class="btn btn-secondary" onclick="TeacherModule.closeEditModal()">취소</button>
                <button type="submit" class="btn btn-primary">변경사항 저장</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  },

  toggleEmbedForm() {
    const container = document.getElementById('activity-embed-form-container');
    if (container) {
      container.style.display = container.style.display === 'none' ? 'block' : 'none';
    }
  },

  openEditModal(actId) {
    const activities = this.getActivities();
    const act = activities.find(a => String(a.id) === String(actId));
    if (!act) return;

    const modal = document.getElementById('activity-edit-modal');
    if (!modal) return;

    document.getElementById('edit-act-id').value = act.id;
    document.getElementById('edit-title-input').value = act.title || '';
    document.getElementById('edit-grade-select').value = act.targetGrade || 'all';
    document.getElementById('edit-url-input').value = act.url || '';
    document.getElementById('edit-desc-input').value = act.desc || '';

    modal.classList.add('active');
  },

  closeEditModal() {
    const modal = document.getElementById('activity-edit-modal');
    if (modal) modal.classList.remove('active');
  },

  async handleUpdateActivity(e) {
    e.preventDefault();
    const id = document.getElementById('edit-act-id').value;
    const title = document.getElementById('edit-title-input').value.trim();
    const targetGrade = document.getElementById('edit-grade-select').value;
    const url = document.getElementById('edit-url-input').value.trim();
    const desc = document.getElementById('edit-desc-input').value.trim();

    if (!title || !url) {
      App.toast('과제 제목과 웹앱 URL을 입력해 주세요.', 'error');
      return;
    }
    if (typeof CloudDB !== 'undefined' && !CloudDB.isAllowedActivityUrl(url)) {
      App.toast('허용된 공식 출처(sjylim0829-commits.github.io 등)의 URL만 등록할 수 있습니다.', 'error');
      return;
    }

    let gradeLabel = '전체학년공통';
    if (targetGrade === '1') gradeLabel = '1학년전용';
    else if (targetGrade === '2') gradeLabel = '2학년전용';
    else if (targetGrade === '3') gradeLabel = '3학년전용';

    const updatedAct = {
      id: id,
      title: title,
      grade: gradeLabel,
      targetGrade: targetGrade,
      url: url,
      desc: desc,
      type: 'gas'
    };

    if (typeof CloudDB !== 'undefined' && CloudDB.updateActivity) {
      await CloudDB.updateActivity(updatedAct);
    } else {
      const activities = this.getActivities();
      const idx = activities.findIndex(a => String(a.id) === String(id));
      if (idx >= 0) activities[idx] = updatedAct;
      this.saveActivities(activities);
    }

    this.closeEditModal();
    this.activeActivityId = id;

    const mainView = document.getElementById('teacher-main-view');
    if (mainView) {
      mainView.innerHTML = this.renderActivityBuilder();
    }

    App.toast(`'${title}' 과제 정보가 수정되었습니다.`);
  },

  handleRegisterEmbeddedActivity(e) {
    e.preventDefault();
    const title = document.getElementById('embed-title-input').value.trim();
    const targetGrade = document.getElementById('embed-grade-select').value;
    const url = document.getElementById('embed-url-input').value.trim();
    const descInput = document.getElementById('embed-desc-input').value.trim();
    const desc = descInput || '캔버스 도형·그래프를 직접 조작하며 교과서 단계별 확인 문항을 해결합니다.';

    if (!title || !url) {
      App.toast('과제 제목과 웹앱 URL을 입력해 주세요.', 'error');
      return;
    }
    if (typeof CloudDB !== 'undefined' && !CloudDB.isAllowedActivityUrl(url)) {
      App.toast('허용된 공식 출처(sjylim0829-commits.github.io 등)의 URL만 등록할 수 있습니다.', 'error');
      return;
    }

    let gradeLabel = '전체학년공통';
    if (targetGrade === '1') gradeLabel = '1학년전용';
    else if (targetGrade === '2') gradeLabel = '2학년전용';
    else if (targetGrade === '3') gradeLabel = '3학년전용';

    const activities = this.getActivities();
    const newId = 'act-' + Date.now() + '-' + Math.floor(Math.random() * 10000);
    const newAct = {
      id: newId,
      title: title,
      grade: gradeLabel,
      targetGrade: targetGrade,
      url: url,
      desc: desc,
      type: 'gas'
    };

    activities.unshift(newAct);
    this.saveActivities(activities);
    this.activeActivityId = newId;

    if (typeof CloudDB !== 'undefined' && CloudDB.registerActivity) {
      CloudDB.registerActivity(newAct);
    }

    const mainView = document.getElementById('teacher-main-view');
    if (mainView) {
      mainView.innerHTML = this.renderActivityBuilder();
    }
    App.toast(`'${title}' 과제가 등록되었습니다.`);
  },

  async handleRestoreOfficialCatalog() {
    if (typeof CloudDB === 'undefined' || !CloudDB.syncOfficialUnitActivities) return;
    const res = await CloudDB.syncOfficialUnitActivities();
    const mainView = document.getElementById('teacher-main-view');
    if (mainView) {
      mainView.innerHTML = this.renderActivityBuilder();
    }
    if (res && res.success) {
      App.toast(`중1·중2 전체 ${res.count}개 단원 웹앱이 동기화되었습니다.`);
    } else {
      App.toast('공식 단원 웹앱 동기화 중 일부 오류가 발생했습니다.', 'error');
    }
  },

  deleteActivity(actId) {
    if (!confirm('이 탐구 과제를 목록에서 삭제하시겠습니까?')) return;
    const activities = this.getActivities();
    const updated = activities.filter(a => String(a.id) !== String(actId));
    this.saveActivities(updated);

    if (this.activeActivityId === actId) {
      this.activeActivityId = updated.length > 0 ? updated[0].id : null;
    }

    if (typeof CloudDB !== 'undefined' && CloudDB.deleteActivity) {
      CloudDB.deleteActivity(actId);
    }

    const mainView = document.getElementById('teacher-main-view');
    if (mainView) {
      mainView.innerHTML = this.renderActivityBuilder();
    }
    App.toast('탐구 과제가 삭제되었습니다.');
  },

  openPreviewActivity(actId) {
    this.previewActivityId = actId;
    this.isPreviewBarCollapsed = false;
    this.renderTeacherPreviewOverlay();
  },

  closePreviewActivity() {
    this.previewActivityId = null;
    document.body.classList.remove('immersive-open');
    const root = document.getElementById('immersive-root');
    if (root) root.innerHTML = '';
  },

  togglePreviewBar() {
    this.isPreviewBarCollapsed = !this.isPreviewBarCollapsed;
    const stage = document.getElementById('teacher-immersive-stage');
    if (stage) stage.classList.toggle('bar-collapsed', this.isPreviewBarCollapsed);
  },

  renderTeacherPreviewOverlay() {
    const root = document.getElementById('immersive-root');
    if (!root || !this.previewActivityId) return;

    const act = this.getActivities().find(a => a.id === this.previewActivityId);
    if (!act || !act.url) {
      this.closePreviewActivity();
      return;
    }

    document.body.classList.add('immersive-open');
    const embedUrl = App.buildEmbedUrl(act.url, AppState.currentUser);

    root.innerHTML = `
      <section id="teacher-immersive-stage" class="immersive-stage ${this.isPreviewBarCollapsed ? 'bar-collapsed' : ''}">
        <div class="immersive-floating-pill">
          <button type="button" class="immersive-pill-action" onclick="TeacherModule.closePreviewActivity()">← 닫기</button>
          <span style="opacity: 0.35;">|</span>
          <button type="button" class="immersive-pill-action" onclick="TeacherModule.togglePreviewBar()">상단바</button>
        </div>

        <header class="immersive-bar">
          <div class="immersive-bar-left">
            <button type="button" class="immersive-back-btn" onclick="TeacherModule.closePreviewActivity()">
              ${Icons.arrowLeft}
              <span>워크스페이스 복귀</span>
            </button>
            <span class="badge badge-neutral">교사 실행 모드</span>
            <span class="immersive-title">${App.escapeHtml(act.title)}</span>
          </div>
          <div class="immersive-bar-right">
            <button type="button" class="immersive-tool-btn" onclick="TeacherModule.reloadPreviewIframe()" title="최신 수정사항 새로고침">
              ${Icons.refresh}
              <span class="hide-xs">새로고침</span>
            </button>
            <a class="immersive-tool-btn" href="${App.escapeHtml(embedUrl)}" target="_blank" rel="noopener">
              <span class="hide-xs">새 탭 열기</span>
              ${Icons.external}
            </a>
            <button type="button" class="immersive-tool-btn" onclick="TeacherModule.togglePreviewBar()">
              ${Icons.minimize}
              <span class="hide-xs">바 숨김</span>
            </button>
          </div>
        </header>

        <div class="immersive-body">
          <iframe
            id="teacher-preview-iframe"
            class="immersive-iframe"
            src="${App.escapeHtml(embedUrl)}"
            title="${App.escapeHtml(act.title)}"
            allow="fullscreen; clipboard-write"
            onload="TeacherModule.onPreviewIframeLoaded(this)"
          ></iframe>
        </div>
      </section>
    `;
  },

  onPreviewIframeLoaded(iframe) {
    try {
      if (iframe && iframe.contentWindow && typeof CloudDB !== 'undefined') {
        const targetOrigin = CloudDB.getTargetOriginForUrl(iframe.src);
        if (!targetOrigin) return;
        iframe.contentWindow.postMessage({
          type: 'MATH_LMS_INIT_STUDENT',
          student: AppState.currentUser || {
            id: 'teacher_admin',
            name: '임종윤 교사',
            role: 'teacher'
          },
          customToken: null
        }, targetOrigin);
      }
    } catch (e) {}
  },

  reloadPreviewIframe() {
    const iframe = document.getElementById('teacher-preview-iframe');
    if (!iframe || !this.previewActivityId) return;
    const act = this.getActivities().find(a => String(a.id) === String(this.previewActivityId));
    if (act && act.url) {
      iframe.src = App.buildEmbedUrl(act.url, AppState.currentUser, true);
      App.toast('최신 탐구 화면으로 새로고침했습니다.');
    }
  },

  // 3. Submissions & Student Roster
  setRosterGradeFilter(grade) {
    this.rosterGradeFilter = grade;
    const contentArea = document.getElementById('teacher-main-view');
    if (contentArea) contentArea.innerHTML = this.renderAnalytics();
  },

  setRosterSearch(q) {
    this.rosterSearchQuery = q;
    this.renderRosterAndSubmissionsBodies();
  },

  getFilteredStudentsAndSubmissions() {
    const q = (this.rosterSearchQuery || '').trim().toLowerCase();
    let students = AppState.demoStudents || [];
    let submissions = (typeof CloudDB !== 'undefined' && CloudDB.getSubmissionsFromLocal)
      ? CloudDB.getSubmissionsFromLocal()
      : [];

    if (this.rosterGradeFilter !== 'all') {
      students = students.filter(s => String(s.grade) === this.rosterGradeFilter);
      submissions = submissions.filter(s => String(s.grade) === this.rosterGradeFilter);
    }

    if (q) {
      students = students.filter(s =>
        String(s.name || '').toLowerCase().includes(q) ||
        String(s.id || '').includes(q)
      );
      submissions = submissions.filter(s =>
        String(s.studentName || '').toLowerCase().includes(q) ||
        String(s.studentId || '').includes(q) ||
        String(s.activityTitle || '').toLowerCase().includes(q)
      );
    }

    return { students, submissions };
  },

  renderSubmissionsRows(submissions) {
    if (submissions.length === 0) {
      return `
        <tr>
          <td colspan="5" style="padding: 32px; text-align: center; color: var(--text-tertiary);">
            조건에 일치하는 제출 기록이 없습니다.
          </td>
        </tr>
      `;
    }
    return submissions.map(sub => `
      <tr>
        <td class="tabular-nums" style="font-size: 0.78rem; color: var(--text-tertiary); white-space: nowrap;">
          ${App.escapeHtml(sub.submittedAt || '-')}
        </td>
        <td style="white-space: nowrap;">
          <strong style="font-weight: 600;">${App.escapeHtml(sub.studentName)}</strong>
          <span class="tabular-nums" style="font-size: 0.76rem; color: var(--text-tertiary); margin-left: 4px;">(${App.escapeHtml(sub.studentId)})</span>
        </td>
        <td style="font-weight: 600; color: var(--text-primary);">
          ${App.escapeHtml(sub.activityTitle)}
        </td>
        <td style="max-width: 340px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text-secondary);">
          ${App.escapeHtml(sub.answerText || '-')}
        </td>
        <td class="tabular-nums" style="text-align: right;">
          <span class="badge badge-success">${Number(sub.score) || 100}점</span>
        </td>
      </tr>
    `).join('');
  },

  renderRosterRows(students) {
    if (students.length === 0) {
      return `
        <tr>
          <td colspan="5" style="padding: 32px; text-align: center; color: var(--text-tertiary);">
            조건에 일치하는 등록 학생이 없습니다.
          </td>
        </tr>
      `;
    }
    return students.map(s => `
      <tr>
        <td class="tabular-nums" style="font-family: var(--font-mono); font-weight: 600;">${App.escapeHtml(s.id)}</td>
        <td style="font-weight: 600;">${App.escapeHtml(s.name)}</td>
        <td>${App.escapeHtml(s.grade || '1')}학년 ${App.escapeHtml(s.classNum || '1')}반</td>
        <td class="tabular-nums" style="font-size: 0.8rem; color: var(--text-tertiary);">
          ${s.isRegistered === false ? '<span class="badge badge-neutral">가입 대기(명부)</span>' : App.escapeHtml(s.createdAt || '등록됨')}
        </td>
        <td style="text-align: right; white-space: nowrap;">
          <button type="button" class="btn btn-sm btn-secondary" onclick="ArchiveModule.resetStudentPassword('${App.escapeHtml(s.id)}', '${App.escapeHtml(s.name)}')">
            ${Icons.key}
            <span>비밀번호 초기화</span>
          </button>
        </td>
      </tr>
    `).join('');
  },

  renderRosterAndSubmissionsBodies() {
    const { students, submissions } = this.getFilteredStudentsAndSubmissions();
    const subBody = document.getElementById('analytics-submissions-tbody');
    const rosterBody = document.getElementById('analytics-roster-tbody');
    const subBadge = document.getElementById('analytics-sub-count');
    const rosterBadge = document.getElementById('analytics-roster-count');

    if (subBody) subBody.innerHTML = this.renderSubmissionsRows(submissions);
    if (rosterBody) rosterBody.innerHTML = this.renderRosterRows(students);
    if (subBadge) subBadge.textContent = `${submissions.length}건`;
    if (rosterBadge) rosterBadge.textContent = `${students.length}명`;
  },

  async handleToggleSignupOpen() {
    if (typeof CloudDB === 'undefined' || !CloudDB.setSignupOpen) return;
    const cur = !(CloudDB.signupConfig && CloudDB.signupConfig.signupOpen === false);
    const next = !cur;
    const res = await CloudDB.setSignupOpen(next);
    if (res && res.success) {
      App.toast(next ? '신규 학생 가입 창구가 열렸습니다. (명부 일치 학생만 가입 가능)' : '신규 학생 가입 창구가 닫혔습니다.');
      const mainView = document.getElementById('teacher-main-view');
      if (mainView) mainView.innerHTML = this.renderAnalytics();
    } else {
      App.toast((res && res.message) || '가입 설정 변경에 실패했습니다.', 'error');
    }
  },

  async handleBulkRosterPrompt() {
    const raw = prompt(
      '[학급 명부 사전 등록]\n한 줄에 한 명씩 "학번 이름" (또는 "학번,이름") 형식으로 붙여넣어 주세요.\n예:\n10101 홍길동\n20328 김철수',
      ''
    );
    if (!raw || !raw.trim()) return;
    const parsed = [];
    raw.split(/\r?\n/).forEach((line) => {
      const m = line.trim().match(/^([1-3][0-9]{4})[\s,\t]+(.+)$/);
      if (m) {
        parsed.push({ id: m[1], name: m[2].trim() });
      }
    });
    if (parsed.length === 0) {
      App.toast('인식된 "5자리학번 이름" 항목이 없습니다.', 'error');
      return;
    }
    const res = await CloudDB.upsertRosterStudents(parsed);
    if (res && res.success) {
      await App.syncCloudDatabase();
      const mainView = document.getElementById('teacher-main-view');
      if (mainView) mainView.innerHTML = this.renderAnalytics();
      App.toast(`명부 ${res.upsertedCount}명이 사전 등록되었습니다.`);
    } else {
      App.toast((res && res.message) || '명부 등록 중 오류가 발생했습니다.', 'error');
    }
  },

  renderAnalytics() {
    const { students, submissions } = this.getFilteredStudentsAndSubmissions();
    const isSignupOpen = !(typeof CloudDB !== 'undefined' && CloudDB.signupConfig && CloudDB.signupConfig.signupOpen === false);

    return `
      <div>
        <div class="page-header">
          <div>
            <div class="page-eyebrow">Firebase 서버 인증 연동</div>
            <h1 class="page-title">제출 현황 및 학생 명부</h1>
            <p class="page-desc">학생별 탐구 과제 제출 기록을 조회하고, 사전 등록 명부 기반 신규 가입 개폐 및 비밀번호를 관리합니다.</p>
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button type="button" class="btn ${isSignupOpen ? 'btn-primary' : 'btn-secondary'}" onclick="TeacherModule.handleToggleSignupOpen()">
              <span>신규 가입: ${isSignupOpen ? '허용 중 (ON)' : '닫힘 (OFF)'}</span>
            </button>
            <button type="button" class="btn btn-secondary" onclick="TeacherModule.handleBulkRosterPrompt()">
              ${Icons.plus}
              <span>명부 사전 등록</span>
            </button>
          </div>
        </div>

        <!-- Unified Filter & Search Toolbar -->
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 18px;">
          <div style="display: flex; gap: 6px; flex-wrap: wrap;">
            <button type="button" class="grade-tab-btn ${this.rosterGradeFilter === 'all' ? 'active' : ''}" onclick="TeacherModule.setRosterGradeFilter('all')">전체 학년</button>
            <button type="button" class="grade-tab-btn ${this.rosterGradeFilter === '1' ? 'active' : ''}" onclick="TeacherModule.setRosterGradeFilter('1')">1학년</button>
            <button type="button" class="grade-tab-btn ${this.rosterGradeFilter === '2' ? 'active' : ''}" onclick="TeacherModule.setRosterGradeFilter('2')">2학년</button>
            <button type="button" class="grade-tab-btn ${this.rosterGradeFilter === '3' ? 'active' : ''}" onclick="TeacherModule.setRosterGradeFilter('3')">3학년</button>
          </div>

          <div style="min-width: 240px; flex: 0 1 300px;">
            <input
              type="text"
              class="input-control"
              value="${App.escapeHtml(this.rosterSearchQuery)}"
              placeholder="이름, 학번 또는 과제명 검색"
              oninput="TeacherModule.setRosterSearch(this.value)"
            >
          </div>
        </div>

        <!-- Section 1: Submissions -->
        <div class="surface-card" style="padding: 0; overflow: hidden; margin-bottom: 24px;">
          <div style="padding: 16px 20px; border-bottom: 1px solid var(--border-subtle); display: flex; justify-content: space-between; align-items: center;">
            <strong style="font-size: 0.96rem;">탐구 과제 제출 기록</strong>
            <span id="analytics-sub-count" class="badge badge-neutral tabular-nums">${submissions.length}건</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width: 160px;">제출 일시</th>
                  <th style="width: 150px;">학생</th>
                  <th>과제명</th>
                  <th>작성 답안 / 수행 내용</th>
                  <th style="width: 85px; text-align: right;">점수</th>
                </tr>
              </thead>
              <tbody id="analytics-submissions-tbody">
                ${this.renderSubmissionsRows(submissions)}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 2: Student Roster -->
        <div class="surface-card" style="padding: 0; overflow: hidden;">
          <div style="padding: 16px 20px; border-bottom: 1px solid var(--border-subtle); display: flex; justify-content: space-between; align-items: center;">
            <strong style="font-size: 0.96rem;">등록 학생 명부</strong>
            <span id="analytics-roster-count" class="badge badge-neutral tabular-nums">${students.length}명</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width: 110px;">학번</th>
                  <th style="width: 130px;">성명</th>
                  <th>소속 학급</th>
                  <th>등록 일시</th>
                  <th style="width: 150px; text-align: right;">계정 관리</th>
                </tr>
              </thead>
              <tbody id="analytics-roster-tbody">
                ${this.renderRosterRows(students)}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }
};

window.TeacherModule = TeacherModule;
