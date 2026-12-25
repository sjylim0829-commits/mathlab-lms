/**
 * MathLab LMS - External Web App Integration SDK (MathLMSBridge)
 * Used by math-app web applications to automatically connect with the LMS
 * and send student exploration results directly into the LMS Database.
 */

(function(window) {
  'use strict';

  var TRUSTED_LMS_PARENT_RE = /^https:\/\/(curlymath-lms\.(web|firebaseapp)\.app|redbook-math-lms\.(web|firebaseapp)\.app|(curlymath|mathlab-lms-9fdt(?:-[a-z0-9-]+)?|mathlab-lms-two)\.vercel\.app|sjylim0829-commits\.github\.io)$/i;

  function isTrustedParentOrigin(origin) {
    var clean = String(origin || '').trim();
    if (!clean || clean === 'null') return false;
    if (TRUSTED_LMS_PARENT_RE.test(clean)) return true;
    if (window.location && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(window.location.origin)) {
      return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(clean);
    }
    return false;
  }

  function detectParentOrigin() {
    if (typeof document !== 'undefined' && document.referrer) {
      try {
        var o = new URL(document.referrer).origin;
        if (isTrustedParentOrigin(o)) return o;
      } catch (_e) {}
    }
    return null;
  }

  var MathLMSBridge = {
    lmsOrigin: null,
    studentInfo: null,
    onStudentInfoCallback: null,

    /**
     * Initialize connection with the parent LMS iframe
     * @param {Object} options - { onStudentInfo: function(student) {}, lmsOrigin?: string }
     */
    init: function(options) {
      options = options || {};
      if (options.lmsOrigin && isTrustedParentOrigin(options.lmsOrigin)) {
        this.lmsOrigin = options.lmsOrigin;
      } else {
        this.lmsOrigin = detectParentOrigin();
      }
      if (typeof options.onStudentInfo === 'function') {
        this.onStudentInfoCallback = options.onStudentInfo;
      }

      var self = this;
      window.addEventListener('message', function(event) {
        if (!event.data || typeof event.data !== 'object') return;
        if (!isTrustedParentOrigin(event.origin) || event.source !== window.parent) return;

        var data = event.data;
        if (data.type === 'MATH_LMS_INIT_STUDENT' && data.student) {
          self.lmsOrigin = event.origin;
          self.studentInfo = data.student;
          if (self.onStudentInfoCallback) {
            self.onStudentInfoCallback(self.studentInfo);
          }
        }
      });

      this.requestStudentInfo();
    },

    /**
     * Request student credentials from parent LMS window
     */
    requestStudentInfo: function() {
      var target = this.lmsOrigin || detectParentOrigin();
      if (target && window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'MATH_LMS_REQUEST_STUDENT_INFO' }, target);
      }
    },

    /**
     * Submit student exploration data to LMS Database
     * @param {Object} data - { activityTitle, answerText, score, details }
     */
    submitResult: function(data) {
      if (!data || typeof data !== 'object') {
        console.error('[MathLMSBridge] Invalid submission data');
        return false;
      }

      var payload = {
        type: 'MATH_LMS_SUBMIT',
        activityTitle: data.activityTitle || document.title || '수학 탐구활동',
        answerText: data.answerText || '',
        score: typeof data.score === 'number' ? data.score : 100,
        details: data.details || {},
        submittedAt: new Date().toISOString()
      };

      var target = this.lmsOrigin || detectParentOrigin();
      if (target && window.parent && window.parent !== window) {
        window.parent.postMessage(payload, target);
        return true;
      }
      return false;
    }
  };

  window.MathLMSBridge = MathLMSBridge;
})(window);
