/**
 * curlymath — Student Activity Archive & NEIS 세특 (세부능력 및 특기사항) Builder
 */

const ArchiveModule = {
  selectedStudentId: null,
  selectedGradeFilter: 'all',
  selectedClassFilter: 'all',
  searchTerm: '',
  selectedTone: 'academic',

  initFilters() {
    this.selectedGradeFilter = 'all';
    this.selectedClassFilter = 'all';
    this.searchTerm = '';
  },

  computeNeisByteLength(str) {
    // NEIS uses 3 bytes per Korean character, 1 byte per ASCII/newline
    let bytes = 0;
    const text = String(str || '');
    for (let i = 0; i < text.length; i++) {
      bytes += text.charCodeAt(i) > 127 ? 3 : 1;
    }
    return bytes;
  },

  getFilteredStudents() {
    let list = AppState.demoStudents || [];

    if (this.selectedGradeFilter !== 'all') {
      list = list.filter(s => String(s.grade) === String(this.selectedGradeFilter));
    }

    if (this.selectedClassFilter !== 'all') {
      list = list.filter(s => String(s.classNum) === String(this.selectedClassFilter));
    }

    if (this.searchTerm && this.searchTerm.trim() !== '') {
      const q = this.searchTerm.trim().toLowerCase();
      list = list.filter(s =>
        String(s.name || '').toLowerCase().includes(q) ||
        String(s.id || '').includes(q)
      );
    }

    return list;
  },

  setGradeFilter(grade) {
    this.selectedGradeFilter = grade;
    this.renderStudentListOnly();
  },

  setClassFilter(classNum) {
    this.selectedClassFilter = classNum;
    this.renderStudentListOnly();
  },

  setSearchTerm(term) {
    this.searchTerm = term;
    this.renderStudentListOnly();
  },

  selectStudent(studentId) {
    this.selectedStudentId = studentId;
    const mainView = document.getElementById('teacher-main-view');
    if (mainView && TeacherModule.activeTab === 'archive-seteuk') {
      mainView.innerHTML = this.renderView();
    }
  },

  renderStudentListButtons(filteredList) {
    if (filteredList.length === 0) {
      return `
        <div style="text-align: center; padding: 28px 12px; color: var(--text-tertiary); font-size: 0.84rem;">
          조건에 일치하는 학생이 없습니다.
        </div>
      `;
    }

    return filteredList.map(st => {
      const isActive = String(st.id) === String(this.selectedStudentId);
      return `
        <button type="button" class="student-select-btn ${isActive ? 'active' : ''}" onclick="ArchiveModule.selectStudent('${App.escapeHtml(st.id)}')">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px;">
            <span style="font-weight: 600; font-size: 0.88rem; color: var(--text-primary);">
              ${App.escapeHtml(st.name)}
              <span style="font-size: 0.76rem; color: var(--text-tertiary); font-weight: 500;">
                ${App.escapeHtml(st.grade || '2')}-${App.escapeHtml(st.classNum || '1')}
              </span>
            </span>
            <span class="tabular-nums" style="font-size: 0.75rem; color: var(--text-secondary); font-family: var(--font-mono);">
              ${App.escapeHtml(st.id)}
            </span>
          </div>
        </button>
      `;
    }).join('');
  },

  renderStudentListOnly() {
    const container = document.getElementById('archive-student-selector-list');
    const headerTitle = document.getElementById('archive-student-count-header');
    const filteredList = this.getFilteredStudents();

    if (headerTitle) {
      const gradeTxt = this.selectedGradeFilter === 'all' ? '전체 학년' : `${this.selectedGradeFilter}학년`;
      const classTxt = this.selectedClassFilter === 'all' ? '전체 반' : `${this.selectedClassFilter}반`;
      headerTitle.textContent = `학생 목록 (${gradeTxt} · ${classTxt} · ${filteredList.length}명)`;
    }

    if (container) {
      container.innerHTML = this.renderStudentListButtons(filteredList);
    }
  },

  getStudentSubmissionsFor(stObj) {
    if (!stObj) return [];
    const allSubmissions = (typeof CloudDB !== 'undefined' && CloudDB.getSubmissionsFromLocal)
      ? CloudDB.getSubmissionsFromLocal()
      : [];
    return allSubmissions
      .filter(sub => String(sub.studentId).trim() === String(stObj.id).trim())
      .map(s => ({
        date: s.submittedAt ? String(s.submittedAt).split(' ')[0] : '-',
        title: s.activityTitle || '수학 탐구 과제',
        score: Number(s.score) || 100,
        formula: s.answerText || '탐구 수행 완료'
      }));
  },

  renderView() {
    const students = AppState.demoStudents || [];
    if (!this.selectedStudentId && students.length > 0) {
      this.selectedStudentId = students[0].id;
    }

    const filteredList = this.getFilteredStudents();
    const stObj = students.find(s => String(s.id) === String(this.selectedStudentId)) || (students.length > 0 ? students[0] : null);
    const realSubmissions = this.getStudentSubmissionsFor(stObj);

    const actCount = realSubmissions.length;
    const totalScore = realSubmissions.reduce((acc, cur) => acc + (Number(cur.score) || 100), 0);
    const avgScore = actCount > 0 ? Math.round(totalScore / actCount) : 0;

    const seteukText = stObj
      ? this.buildCustomSeteukText(stObj, realSubmissions, this.selectedTone)
      : '좌측 목록에서 학생을 선택하면 수행 기록을 바탕으로 세특 초안이 생성됩니다.';

    const byteCount = this.computeNeisByteLength(seteukText);

    return `
      <div>
        <div class="page-header">
          <div>
            <div class="page-eyebrow">학생별 수행 이력 아카이브</div>
            <h1 class="page-title">학생 기록 및 세특 작성</h1>
            <p class="page-desc">탐구 과제 제출 이력을 바탕으로 학교생활기록부 세부능력 및 특기사항 초안을 생성·편집합니다.</p>
          </div>
          <button type="button" class="btn btn-secondary" onclick="ArchiveModule.exportAllSeteuk()">
            ${Icons.download}
            <span>필터 학생 전체 CSV 내보내기</span>
          </button>
        </div>

        <div class="archive-grid">
          <!-- Left: Student Filter & Selector -->
          <div class="surface-card compact">
            <div id="archive-student-count-header" style="font-size: 0.85rem; font-weight: 700; color: var(--text-primary); margin-bottom: 10px;">
              학생 목록 (전체 학년 · 전체 반 · ${filteredList.length}명)
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px;">
              <select class="input-control" style="padding: 6px 8px; min-height: 34px; font-size: 0.82rem;" onchange="ArchiveModule.setGradeFilter(this.value)">
                <option value="all" ${this.selectedGradeFilter === 'all' ? 'selected' : ''}>전체 학년</option>
                <option value="1" ${this.selectedGradeFilter === '1' ? 'selected' : ''}>1학년</option>
                <option value="2" ${this.selectedGradeFilter === '2' ? 'selected' : ''}>2학년</option>
                <option value="3" ${this.selectedGradeFilter === '3' ? 'selected' : ''}>3학년</option>
              </select>

              <select class="input-control" style="padding: 6px 8px; min-height: 34px; font-size: 0.82rem;" onchange="ArchiveModule.setClassFilter(this.value)">
                <option value="all" ${this.selectedClassFilter === 'all' ? 'selected' : ''}>전체 반</option>
                ${[1, 2, 3, 4, 5, 6, 7, 8].map(c => `
                  <option value="${c}" ${String(this.selectedClassFilter) === String(c) ? 'selected' : ''}>${c}반</option>
                `).join('')}
              </select>
            </div>

            <div style="margin-bottom: 10px;">
              <input
                type="text"
                class="input-control"
                style="padding: 6px 10px; min-height: 34px; font-size: 0.82rem;"
                value="${App.escapeHtml(this.searchTerm)}"
                placeholder="이름 또는 학번 검색"
                oninput="ArchiveModule.setSearchTerm(this.value)"
              >
            </div>

            <div id="archive-student-selector-list" style="display: flex; flex-direction: column; gap: 5px; max-height: 520px; overflow-y: auto;">
              ${this.renderStudentListButtons(filteredList)}
            </div>
          </div>

          <!-- Right: Student Detail & Seteuk Editor -->
          <div style="display: flex; flex-direction: column; gap: 16px;">
            <!-- Student Summary Header -->
            <div class="surface-card" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
              <div>
                <div style="font-size: 0.76rem; color: var(--text-tertiary); font-weight: 600;">선택된 학생</div>
                <div style="display: flex; align-items: center; gap: 10px; margin-top: 2px; flex-wrap: wrap;">
                  <h2 style="font-size: 1.25rem; font-weight: 700;">
                    ${stObj ? App.escapeHtml(stObj.name) : '학생 미선택'}
                  </h2>
                  ${stObj ? `
                    <span class="badge badge-neutral tabular-nums">${App.escapeHtml(stObj.grade || '2')}학년 ${App.escapeHtml(stObj.classNum || '1')}반 · ${App.escapeHtml(stObj.id)}</span>
                    <button type="button" class="btn btn-sm btn-secondary" onclick="ArchiveModule.resetStudentPassword('${App.escapeHtml(stObj.id)}', '${App.escapeHtml(stObj.name)}')">
                      ${Icons.key}
                      <span>비밀번호 초기화</span>
                    </button>
                  ` : ''}
                </div>
              </div>

              <div style="display: flex; gap: 18px;" class="tabular-nums">
                <div>
                  <div style="font-size: 0.75rem; color: var(--text-tertiary);">제출 횟수</div>
                  <div style="font-size: 1.2rem; font-weight: 700;">${actCount}회</div>
                </div>
                <div>
                  <div style="font-size: 0.75rem; color: var(--text-tertiary);">평균 성취도</div>
                  <div style="font-size: 1.2rem; font-weight: 700;">${avgScore}점</div>
                </div>
              </div>
            </div>

            <!-- Seteuk Builder -->
            <div class="surface-card">
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 12px;">
                <strong style="font-size: 0.96rem;">교과 세부능력 및 특기사항 초안</strong>
                <div style="display: flex; gap: 6px;">
                  <button type="button" class="btn btn-sm btn-secondary" onclick="ArchiveModule.generateSeteuk()">
                    ${Icons.refresh}
                    <span>초안 다시 생성</span>
                  </button>
                  <button type="button" class="btn btn-sm btn-primary" onclick="ArchiveModule.copySeteuk()">
                    ${Icons.copy}
                    <span>나이스(NEIS) 복사</span>
                  </button>
                </div>
              </div>

              <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px;">
                <button type="button" class="tone-btn ${this.selectedTone === 'academic' ? 'active' : ''}" onclick="ArchiveModule.setTone('academic')">
                  논리·학구형
                </button>
                <button type="button" class="tone-btn ${this.selectedTone === 'creative' ? 'active' : ''}" onclick="ArchiveModule.setTone('creative')">
                  창의·탐구형
                </button>
                <button type="button" class="tone-btn ${this.selectedTone === 'self' ? 'active' : ''}" onclick="ArchiveModule.setTone('self')">
                  자기주도·성장형
                </button>
              </div>

              <textarea
                id="seteuk-output-text"
                class="input-control"
                rows="5"
                oninput="ArchiveModule.updateSeteukText(this.value)"
              >${App.escapeHtml(seteukText)}</textarea>

              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 0.78rem; color: var(--text-tertiary);">
                <span>문구를 직접 편집한 뒤 복사할 수 있습니다.</span>
                <span id="seteuk-char-count" class="tabular-nums">${seteukText.length}자 · ${byteCount} / 1500 Bytes</span>
              </div>
            </div>

            <!-- Submission Timeline -->
            <div class="surface-card" style="padding: 0; overflow: hidden;">
              <div style="padding: 14px 20px; border-bottom: 1px solid var(--border-subtle);">
                <strong style="font-size: 0.92rem;">수행 근거 기록 (${realSubmissions.length}건)</strong>
              </div>
              ${realSubmissions.length === 0 ? `
                <div style="padding: 28px 20px; text-align: center; color: var(--text-tertiary); font-size: 0.85rem;">
                  제출된 수학 탐구 과제 기록이 아직 없습니다.
                </div>
              ` : `
                <div class="table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th style="width: 110px;">일자</th>
                        <th>과제명</th>
                        <th>작성 답안 / 수식</th>
                        <th style="width: 80px; text-align: right;">점수</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${realSubmissions.map(sub => `
                        <tr>
                          <td class="tabular-nums" style="font-size: 0.78rem; color: var(--text-tertiary);">${App.escapeHtml(sub.date)}</td>
                          <td style="font-weight: 600;">${App.escapeHtml(sub.title)}</td>
                          <td style="max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--text-secondary);">
                            ${App.escapeHtml(sub.formula)}
                          </td>
                          <td class="tabular-nums" style="text-align: right;">
                            <span class="badge badge-success">${sub.score}점</span>
                          </td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              `}
            </div>
          </div>
        </div>
      </div>
    `;
  },

  buildCustomSeteukText(stObj, subs, tone) {
    if (!stObj) return '';
    const name = stObj.name;
    const grade = stObj.grade || 2;

    if (!subs || subs.length === 0) {
      return `${name} 학생은 아직 제출된 탐구 과제 기록이 없습니다. 탐구 과제를 수행·제출하면 활동명과 작성 수식을 반영한 세특 문구가 생성됩니다.`;
    }

    const activityTitles = Array.from(new Set(subs.map(s => s.title))).join(', ');
    const latestFormula = subs[0] ? subs[0].formula : '';

    if (tone === 'creative') {
      return `중학교 ${grade}학년 수학 탐구 수업에서 도형 및 함수의 동적 변화를 직관적으로 파악하고 일반화하는 역량을 보임. '${activityTitles}' 활동에서 '${latestFormula}' 등의 관계를 이끌어내며 시각적 조작 결과를 대수적 표현과 연결함. 조건 변화에 따른 불변의 성질을 스스로 탐색하고 검증하는 탐구 태도가 돋보임.`;
    }
    if (tone === 'self') {
      return `수학 탐구 과제에 꾸준히 참여하며 단계별 문제 해결 과정을 끝까지 완수하는 자기주도적 학습 태도를 지님. '${activityTitles}' 과제를 수행하며 '${latestFormula}' 등의 풀이 과정을 체계적으로 정리하고 오답 원인을 스스로 점검하여 교정함. 지속적인 실습과 성찰을 통해 개념 이해의 정확도를 높여 나감.`;
    }
    return `수학적 개념과 성질을 논리적으로 분석하고 기호와 수식으로 정확하게 표현하는 태도가 우수함. '${activityTitles}' 탐구 활동에 참여하여 '${latestFormula}' 등의 핵심 식과 성질을 유도하고 단계별 확인 문항을 논리적으로 해결함. 학습한 수학적 원리를 문제 상황에 적용하여 근거를 명확히 서술함.`;
  },

  setTone(tone) {
    this.selectedTone = tone;
    const mainView = document.getElementById('teacher-main-view');
    if (mainView && TeacherModule.activeTab === 'archive-seteuk') {
      mainView.innerHTML = this.renderView();
    }
  },

  generateSeteuk() {
    const students = AppState.demoStudents || [];
    const stObj = students.find(s => String(s.id) === String(this.selectedStudentId));
    const realSubmissions = this.getStudentSubmissionsFor(stObj);
    const text = stObj ? this.buildCustomSeteukText(stObj, realSubmissions, this.selectedTone) : '';

    const outputEl = document.getElementById('seteuk-output-text');
    if (outputEl) {
      outputEl.value = text;
      this.updateSeteukText(text);
      App.toast('세특 초안을 다시 생성했습니다.');
    }
  },

  updateSeteukText(val) {
    const countEl = document.getElementById('seteuk-char-count');
    if (countEl) {
      const bytes = this.computeNeisByteLength(val);
      countEl.textContent = `${val.length}자 · ${bytes} / 1500 Bytes`;
    }
  },

  async copySeteuk() {
    const outputEl = document.getElementById('seteuk-output-text');
    if (!outputEl) return;
    const text = outputEl.value;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        outputEl.select();
        document.execCommand('copy');
      }
      App.toast('클립보드에 복사되었습니다. 나이스(NEIS)에 붙여넣으세요.');
    } catch (e) {
      outputEl.select();
      document.execCommand('copy');
      App.toast('클립보드에 복사되었습니다.');
    }
  },

  exportAllSeteuk() {
    const filtered = this.getFilteredStudents();
    if (filtered.length === 0) {
      App.toast('내보낼 학생 데이터가 없습니다.', 'error');
      return;
    }

    const escapeCsv = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
    const rows = [['학번', '성명', '학년', '반', '제출횟수', '세특초안'].map(escapeCsv).join(',')];

    filtered.forEach(st => {
      const subs = this.getStudentSubmissionsFor(st);
      const draft = this.buildCustomSeteukText(st, subs, this.selectedTone);
      rows.push([
        st.id,
        st.name,
        st.grade || '',
        st.classNum || '',
        subs.length,
        draft
      ].map(escapeCsv).join(','));
    });

    const csvContent = '\uFEFF' + rows.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `curlymath_세특초안_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    App.toast(`${filtered.length}명의 세특 CSV 파일을 다운로드했습니다.`);
  },

  async resetStudentPassword(studentId, studentName) {
    if (!studentId) return;

    const newPw = prompt(`[비밀번호 초기화]\n대상: ${studentName} (${studentId})\n새 비밀번호(4자 이상)를 입력하세요:`, '');
    if (newPw === null) return;

    const cleanPw = newPw.trim();
    if (cleanPw.length < 4) {
      App.toast('새 비밀번호는 4자 이상으로 입력해 주세요.', 'error');
      return;
    }

    const res = await CloudDB.resetStudentPassword(studentId, cleanPw, studentName);
    if (res && res.success) {
      App.toast(`${studentName} (${studentId}) 학생 비밀번호가 안전하게 초기화되었습니다.`);
      const mainView = document.getElementById('teacher-main-view');
      if (mainView) mainView.innerHTML = TeacherModule.renderActiveTabView();
    } else {
      App.toast(res ? res.message : '비밀번호 초기화 중 오류가 발생했습니다.', 'error');
    }
  }
};

window.ArchiveModule = ArchiveModule;
