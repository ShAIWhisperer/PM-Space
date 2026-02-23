/**
 * DemoWalkthrough — main orchestrator for the MVC PM Dashboard.
 *
 * State machine that manages step execution, spotlight/cursor/tooltip positioning,
 * voiceover, and cross-page navigation via sessionStorage.
 */
var DemoWalkthrough = (function () {
  var SPEED_OPTIONS = [
    { label: '0.5x', value: 0.5 },
    { label: '1x', value: 1 },
    { label: '1.5x', value: 1.5 },
    { label: '2x', value: 2 }
  ];

  var SESSION_KEY = 'demoWalkthroughState';

  // DOM elements (created once)
  var backdropEl = null;
  var spotlightEl = null;
  var cursorEl = null;
  var tooltipEl = null;

  // State
  var activeFlow = null;
  var steps = [];
  var currentStepIndex = 0;
  var speed = 1;
  var isAutoAdvancing = true;
  var cancelled = false;
  var executedStep = -1;
  var running = false;

  /* ============================
     Session storage persistence
     ============================ */
  function saveState() {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({
      activeFlow: activeFlow,
      currentStepIndex: currentStepIndex,
      speed: speed
    }));
  }

  function loadState() {
    try {
      var raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function clearState() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  /* ============================
     Utility: delay promise
     ============================ */
  function delay(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  /* ============================
     Utility: wait for element
     ============================ */
  function waitForElement(selector, timeout) {
    timeout = timeout || 5000;
    return new Promise(function (resolve, reject) {
      var el = document.querySelector(selector);
      if (el) return resolve(el);
      var elapsed = 0;
      var timer = setInterval(function () {
        elapsed += 100;
        var found = document.querySelector(selector);
        if (found) { clearInterval(timer); resolve(found); }
        else if (elapsed >= timeout) { clearInterval(timer); reject(new Error('Not found: ' + selector)); }
      }, 100);
    });
  }

  /* ============================
     URL matching
     ============================ */
  function currentPathMatches(target) {
    if (!target) return true;
    var current = window.location.pathname.replace(/\/+$/, '').toLowerCase();
    var wanted = target.replace(/\/+$/, '').toLowerCase();
    return current === wanted;
  }

  /* ============================
     DOM creation
     ============================ */
  function createOverlayElements() {
    if (backdropEl) return;

    backdropEl = document.createElement('div');
    backdropEl.className = 'demo-backdrop';
    document.body.appendChild(backdropEl);

    spotlightEl = document.createElement('div');
    spotlightEl.className = 'demo-spotlight';
    spotlightEl.style.display = 'none';
    document.body.appendChild(spotlightEl);

    cursorEl = document.createElement('div');
    cursorEl.className = 'demo-cursor';
    cursorEl.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none">' +
      '<path d="M4 2L20 12L12 13L9 21L4 2Z" fill="#FFD700" stroke="#333" stroke-width="1.5"/></svg>';
    document.body.appendChild(cursorEl);

    tooltipEl = document.createElement('div');
    tooltipEl.className = 'demo-tooltip';
    tooltipEl.style.display = 'none';
    document.body.appendChild(tooltipEl);
  }

  function removeOverlayElements() {
    [backdropEl, spotlightEl, cursorEl, tooltipEl].forEach(function (el) {
      if (el && el.parentNode) el.parentNode.removeChild(el);
    });
    backdropEl = spotlightEl = cursorEl = tooltipEl = null;
  }

  /* ============================
     Tooltip rendering
     ============================ */
  function renderTooltip(step, stepIndex, totalSteps) {
    if (!tooltipEl) return;
    var progressPct = ((stepIndex + 1) / totalSteps) * 100;
    var speedLabel = speed + 'x';

    tooltipEl.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">' +
        '<strong style="font-size:1rem">' + step.title + '</strong>' +
        '<button class="btn btn-sm btn-link text-muted p-0 demo-btn-skip-x" title="Skip">' +
          '<i class="bi bi-x-lg"></i>' +
        '</button>' +
      '</div>' +
      '<p class="text-muted small mb-2">' + step.description + '</p>' +
      '<div class="demo-progress"><div class="demo-progress-bar" style="width:' + progressPct + '%"></div></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px">' +
        '<small class="text-muted">' + (stepIndex + 1) + ' / ' + totalSteps + '</small>' +
        '<div style="display:flex;align-items:center;gap:4px">' +
          '<span class="demo-speed-chip demo-btn-speed"><i class="bi bi-speedometer2"></i> ' + speedLabel + '</span>' +
          '<button class="btn btn-sm btn-outline-secondary demo-btn-back" ' + (stepIndex === 0 ? 'disabled' : '') + '>' +
            '<i class="bi bi-chevron-left"></i>' +
          '</button>' +
          '<button class="btn btn-sm btn-outline-secondary demo-btn-next">' +
            '<i class="bi bi-chevron-right"></i>' +
          '</button>' +
          '<button class="btn btn-sm btn-outline-danger demo-btn-skip">' +
            '<i class="bi bi-skip-forward me-1"></i>Skip' +
          '</button>' +
        '</div>' +
      '</div>';

    // Bind controls
    var skipXBtn = tooltipEl.querySelector('.demo-btn-skip-x');
    var skipBtn = tooltipEl.querySelector('.demo-btn-skip');
    var nextBtn = tooltipEl.querySelector('.demo-btn-next');
    var backBtn = tooltipEl.querySelector('.demo-btn-back');
    var speedBtn = tooltipEl.querySelector('.demo-btn-speed');

    if (skipXBtn) skipXBtn.addEventListener('click', handleSkip);
    if (skipBtn) skipBtn.addEventListener('click', handleSkip);
    if (nextBtn) nextBtn.addEventListener('click', handleNext);
    if (backBtn) backBtn.addEventListener('click', handleBack);
    if (speedBtn) speedBtn.addEventListener('click', cycleSpeed);
  }

  /* ============================
     Tooltip positioning
     ============================ */
  function positionTooltip(rect) {
    if (!tooltipEl || !rect) return;
    var pad = 16;
    var tooltipWidth = 380;
    var tooltipHeight = 220;

    var top, left;

    // Prefer below
    if (rect.bottom + pad + tooltipHeight < window.innerHeight) {
      top = rect.bottom + pad;
    } else if (rect.top - pad - tooltipHeight > 0) {
      top = rect.top - pad - tooltipHeight;
    } else {
      top = Math.max(pad, window.innerHeight / 2 - tooltipHeight / 2);
    }

    // Prefer right-aligned with element
    left = rect.left;
    if (left + tooltipWidth > window.innerWidth - pad) {
      left = window.innerWidth - pad - tooltipWidth;
    }
    if (left < pad) left = pad;

    tooltipEl.style.top = top + 'px';
    tooltipEl.style.left = left + 'px';
    tooltipEl.style.display = '';
  }

  /* ============================
     Spotlight + Cursor positioning
     ============================ */
  function positionSpotlight(rect, isDialog) {
    if (!spotlightEl) return;
    var padding = 8;

    spotlightEl.style.top = (rect.top - padding) + 'px';
    spotlightEl.style.left = (rect.left - padding) + 'px';
    spotlightEl.style.width = (rect.width + padding * 2) + 'px';
    spotlightEl.style.height = (rect.height + padding * 2) + 'px';
    spotlightEl.style.display = '';
    spotlightEl.className = 'demo-spotlight' + (isDialog ? ' demo-spotlight--dialog' : '');
  }

  function positionCursor(rect, isDialog) {
    if (!cursorEl) return;
    cursorEl.style.top = (rect.top + rect.height / 2) + 'px';
    cursorEl.style.left = (rect.right + 10) + 'px';
    cursorEl.className = 'demo-cursor' + (isDialog ? ' demo-cursor--dialog' : '');
  }

  /* ============================
     Cleanup element z-index
     ============================ */
  function cleanupActiveElement() {
    var active = document.querySelector('[data-demo-active="true"]');
    if (active) {
      active.style.zIndex = '';
      active.removeAttribute('data-demo-active');
    }
  }

  /* ============================
     Step execution
     ============================ */
  function executeStep() {
    if (!running) return;
    if (currentStepIndex >= steps.length) { end(); return; }
    if (executedStep === currentStepIndex) return;

    var step = steps[currentStepIndex];
    cancelled = false;
    executedStep = currentStepIndex;

    // Navigation check — if step requires a different page, navigate
    if (step.navigateTo && !currentPathMatches(step.navigateTo)) {
      saveState();
      window.location.href = step.navigateTo;
      return; // page will reload
    }

    (async function runStep() {
      // Fire action (e.g. typing, clicking) concurrently
      if (step.action) {
        step.action().catch(function () {});
      }

      // Wait for target element
      var el;
      try {
        el = await waitForElement(step.target, 5000);
      } catch (e) {
        // Target not found — show tooltip centered
        if (spotlightEl) spotlightEl.style.display = 'none';
        renderTooltip(step, currentStepIndex, steps.length);
        positionTooltip({
          top: window.innerHeight / 3,
          bottom: window.innerHeight / 3 + 100,
          left: window.innerWidth / 3,
          right: window.innerWidth / 3 + 200,
          width: 200,
          height: 100
        });
        return;
      }

      // Scroll into view
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      await delay(400);

      // Read position after scroll settles
      await new Promise(function (resolve) {
        requestAnimationFrame(function () {
          var rect = el.getBoundingClientRect();
          positionSpotlight(rect, step.isDialog);
          positionCursor(rect, step.isDialog);

          // Update tooltip class for dialog z-index
          if (tooltipEl) {
            tooltipEl.className = 'demo-tooltip' + (step.isDialog ? ' demo-tooltip--dialog' : '');
          }

          renderTooltip(step, currentStepIndex, steps.length);
          positionTooltip(rect);
          resolve();
        });
      });

      // Set z-index on element
      el.style.zIndex = step.isDialog ? '10101' : '101';
      el.setAttribute('data-demo-active', 'true');

      // Auto-advance: wait for both timer and voiceover
      if (isAutoAdvancing && !cancelled) {
        var timerDuration = (step.duration || 4000) / speed;
        var timerPromise = delay(timerDuration);
        var voicePromise = DemoVoiceover.speak(step.voiceover, speed);

        await Promise.all([timerPromise, voicePromise]);

        // Clean up element z-index
        el.style.zIndex = '';
        el.removeAttribute('data-demo-active');

        if (!cancelled && executedStep === currentStepIndex) {
          if (currentStepIndex < steps.length - 1) {
            currentStepIndex++;
            saveState();
            executedStep = -1;
            executeStep();
          } else {
            end();
          }
        }
      }
    })();
  }

  /* ============================
     Controls
     ============================ */
  function handleNext() {
    DemoVoiceover.cancel();
    cleanupActiveElement();
    executedStep = -1;
    if (currentStepIndex < steps.length - 1) {
      currentStepIndex++;
      saveState();
      executeStep();
    } else {
      end();
    }
  }

  function handleBack() {
    if (currentStepIndex <= 0) return;
    DemoVoiceover.cancel();
    cleanupActiveElement();
    executedStep = -1;

    currentStepIndex--;
    var step = steps[currentStepIndex];

    // If previous step is on a different page, navigate
    if (step.navigateTo && !currentPathMatches(step.navigateTo)) {
      saveState();
      window.location.href = step.navigateTo;
      return;
    }

    saveState();
    executeStep();
  }

  function handleSkip() {
    cancelled = true;
    DemoVoiceover.cancel();
    cleanupActiveElement();

    // If we're in a dialog (wizard), close it
    var wizardModal = document.getElementById('sprintWizardModal');
    if (wizardModal) {
      var bsModal = bootstrap.Modal.getInstance(wizardModal);
      if (bsModal) bsModal.hide();
    }

    end();
  }

  function cycleSpeed() {
    var idx = SPEED_OPTIONS.findIndex(function (o) { return o.value === speed; });
    speed = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length].value;
    saveState();
    // Re-render tooltip to show updated speed
    if (steps[currentStepIndex] && tooltipEl) {
      renderTooltip(steps[currentStepIndex], currentStepIndex, steps.length);
    }
  }

  /* ============================
     Resize handler
     ============================ */
  function handleResize() {
    if (!running || currentStepIndex >= steps.length) return;
    var step = steps[currentStepIndex];
    if (!step) return;
    var el = document.querySelector(step.target);
    if (!el) return;
    var rect = el.getBoundingClientRect();
    positionSpotlight(rect, step.isDialog);
    positionCursor(rect, step.isDialog);
    positionTooltip(rect);
  }

  /* ============================
     Start / End / Resume
     ============================ */
  function start(flowId) {
    if (!DemoSteps[flowId]) {
      console.warn('DemoWalkthrough: unknown flow', flowId);
      return;
    }
    activeFlow = flowId;
    steps = DemoSteps[flowId];
    currentStepIndex = 0;
    speed = 1;
    isAutoAdvancing = true;
    cancelled = false;
    executedStep = -1;
    running = true;

    saveState();
    createOverlayElements();
    window.addEventListener('resize', handleResize);
    executeStep();
  }

  function end() {
    running = false;
    cancelled = true;
    DemoVoiceover.cancel();
    cleanupActiveElement();
    clearState();
    removeOverlayElements();
    window.removeEventListener('resize', handleResize);
  }

  function resume() {
    var state = loadState();
    if (!state || !state.activeFlow) return;
    if (!DemoSteps[state.activeFlow]) { clearState(); return; }

    activeFlow = state.activeFlow;
    steps = DemoSteps[state.activeFlow];
    currentStepIndex = state.currentStepIndex || 0;
    speed = state.speed || 1;
    isAutoAdvancing = true;
    cancelled = false;
    executedStep = -1;
    running = true;

    createOverlayElements();
    window.addEventListener('resize', handleResize);
    executeStep();
  }

  /* ============================
     Auto-resume on page load
     ============================ */
  document.addEventListener('DOMContentLoaded', function () {
    // Small delay to let page scripts initialize (charts, filters, wizard)
    setTimeout(function () {
      resume();
    }, 300);
  });

  return {
    start: start,
    end: end,
    resume: resume
  };
})();
