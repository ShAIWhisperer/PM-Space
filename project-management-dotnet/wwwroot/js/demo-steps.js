/**
 * Demo step definitions for the MVC PM Dashboard.
 *
 * Each step has:
 *  - target:      CSS selector for the element to spotlight
 *  - title:       tooltip heading
 *  - description: tooltip body text
 *  - voiceover:   text spoken via TTS
 *  - duration:    minimum display time in ms
 *  - navigateTo:  (optional) URL path — orchestrator navigates if current path doesn't match
 *  - action:      (optional) async callback executed when the step starts
 *  - isDialog:    (optional) if true, uses elevated z-index for modal elements
 */

/* ---- Utilities ---- */
function _demoWaitForElement(selector, timeout) {
  timeout = timeout || 5000;
  return new Promise(function (resolve, reject) {
    var el = document.querySelector(selector);
    if (el) return resolve(el);
    var interval = 100;
    var elapsed = 0;
    var timer = setInterval(function () {
      elapsed += interval;
      var found = document.querySelector(selector);
      if (found) { clearInterval(timer); resolve(found); }
      else if (elapsed >= timeout) { clearInterval(timer); reject(new Error('Element not found: ' + selector)); }
    }, interval);
  });
}

function _demoDelay(ms) {
  return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

function _demoSimulateTyping(element, text, charDelay) {
  charDelay = charDelay || 60;
  return new Promise(function (resolve) {
    var i = 0;
    function typeNext() {
      if (i > text.length) { resolve(); return; }
      element.value = text.slice(0, i);
      element.dispatchEvent(new Event('input', { bubbles: true }));
      i++;
      if (i <= text.length) {
        setTimeout(typeNext, charDelay);
      } else {
        resolve();
      }
    }
    typeNext();
  });
}

/* ============================================================
   1. Quick Tour — 7 steps covering dashboard highlights
   ============================================================ */
var quickTourSteps = [
  {
    target: '[data-demo="dashboard-page"]',
    title: 'Welcome to the Dashboard',
    description: "This is your command center. Get a bird's-eye view of project health, team performance, quality, and business value — all in one place.",
    voiceover: 'Welcome to the Project Management Dashboard! This is your command center where you can see everything at a glance.',
    duration: 5000,
    navigateTo: '/'
  },
  {
    target: '[data-demo="dashboard-stats"]',
    title: 'Key Metrics',
    description: 'These cards show real-time KPIs: cost & schedule performance indices, team velocity, capacity utilization, code quality, and business value.',
    voiceover: 'These metric cards give you real-time KPIs including cost performance, team velocity, code quality, and stakeholder satisfaction.',
    duration: 5000
  },
  {
    target: '[data-demo="dashboard-charts"]',
    title: 'Visual Insights',
    description: 'Interactive charts show project status distribution and team resource allocation so you can spot imbalances quickly.',
    voiceover: 'Interactive charts show how projects are distributed across statuses and how team resources are allocated.',
    duration: 5000
  },
  {
    target: '[data-demo="dashboard-updates"]',
    title: 'Recent Updates',
    description: 'Stay in the loop with the latest project activity — successes, warnings, and issues surface automatically.',
    voiceover: 'The Recent Updates section keeps you informed about the latest project activity, from successes to blockers.',
    duration: 4000
  },
  {
    target: '[data-demo="nav-projects"]',
    title: 'Projects Page',
    description: 'Click here to explore all active projects with powerful search, filtering, and sorting capabilities.',
    voiceover: 'The Projects page lets you explore all active projects. Let me show you.',
    duration: 4000
  },
  {
    target: '[data-demo="nav-team"]',
    title: 'Team Page',
    description: 'View and search your entire team — filter by department, role, and more.',
    voiceover: 'The Team page gives you a directory of all team members with filtering options.',
    duration: 4000
  },
  {
    target: '[data-demo="nav-metrics"]',
    title: 'Metrics Dashboard',
    description: 'Dive deeper into performance analytics, trends, and health indicators across the portfolio.',
    voiceover: 'Finally, the Metrics dashboard offers deeper analytics across your entire portfolio. That wraps up the quick tour!',
    duration: 4000
  }
];

/* ============================================================
   2. Project Explorer — 8 steps exploring projects and details
   ============================================================ */
var projectExplorerSteps = [
  {
    target: '[data-demo="projects-page"]',
    title: 'Projects Overview',
    description: 'Browse all active projects in a clean grid layout. Each card shows status, progress, team, priority, and milestones.',
    voiceover: 'Welcome to the Projects page. Here you can browse all active projects at a glance.',
    duration: 4000,
    navigateTo: '/Projects'
  },
  {
    target: '[data-demo="projects-search"]',
    title: 'Smart Search',
    description: 'Type to search across project names, descriptions, and tags. Watch as results filter in real time.',
    voiceover: 'The search bar lets you find projects instantly. Let me type a query for you.',
    duration: 3000,
    action: function () {
      return _demoWaitForElement('[data-demo="projects-search"]').then(function (input) {
        return _demoDelay(500).then(function () {
          return _demoSimulateTyping(input, 'Auth');
        });
      }).catch(function (e) { console.warn('Demo: search typing failed', e); });
    }
  },
  {
    target: '[data-demo="projects-filters"]',
    title: 'Powerful Filters',
    description: 'Narrow results by status, team, priority, or sort order. Combine filters for precise views.',
    voiceover: 'You can also filter by status, team, and priority to narrow down exactly what you need.',
    duration: 4000,
    action: function () {
      return _demoWaitForElement('[data-demo="projects-search"]').then(function (input) {
        input.value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }).catch(function (e) { console.warn('Demo: clear search failed', e); });
    }
  },
  {
    target: '[data-demo="project-card-first"]',
    title: 'Project Card',
    description: 'Each card is packed with info — status icon, progress bar, team, deadline, assigned members, tags, and milestones. Click to dive in.',
    voiceover: 'Each project card gives you a rich summary. Click any card to see the full details.',
    duration: 4000
  },
  {
    target: '[data-demo="project-details-page"]',
    title: 'Project Details',
    description: 'The detail view has seven tabs covering every aspect of project management — from overview to sprint planning.',
    voiceover: 'The project detail view gives you seven tabs covering every aspect of management.',
    duration: 4000,
    navigateTo: '/Projects/Details/1'
  },
  {
    target: '[data-demo="tab-agile-board"]',
    title: 'Agile Board',
    description: 'A kanban-style board with To Do, In Progress, Review, and Done columns. Drag and drop to update task status.',
    voiceover: 'The Agile Board tab shows a kanban board for managing tasks across workflow stages.',
    duration: 4000,
    action: function () {
      return _demoWaitForElement('[data-demo="tab-agile-board"]').then(function (tab) {
        tab.click();
      }).catch(function (e) { console.warn('Demo: tab click failed', e); });
    }
  },
  {
    target: '[data-demo="tab-epics"]',
    title: 'Epics View',
    description: 'See the big picture: epics break down into user stories and tasks with progress tracking at every level.',
    voiceover: 'The Epics tab shows the hierarchical breakdown: epics to user stories to individual tasks.',
    duration: 4000,
    action: function () {
      return _demoWaitForElement('[data-demo="tab-epics"]').then(function (tab) {
        tab.click();
      }).catch(function (e) { console.warn('Demo: tab click failed', e); });
    }
  },
  {
    target: '[data-demo="project-details-tabs"]',
    title: 'Explore All Tabs',
    description: 'Overview, Tasks, Timeline, Risks, Agile Board, Epics, and Sprint Planning — everything you need in one place.',
    voiceover: 'Feel free to explore all the tabs. That concludes the Project Explorer demo!',
    duration: 4000
  }
];

/* ============================================================
   3. Sprint Planning — 9 steps through metrics and the wizard
   ============================================================ */
var sprintPlanningSteps = [
  {
    target: '[data-demo="project-details-page"]',
    title: 'Navigating to Sprint Planning',
    description: "First, let's open a project and head to the Sprint Planning tab.",
    voiceover: 'Let me navigate to a project so we can explore Sprint Planning.',
    duration: 3000,
    navigateTo: '/Projects/Details/1',
    action: function () {
      return _demoDelay(1000).then(function () {
        return _demoWaitForElement('[data-demo="tab-sprint-planning"]');
      }).then(function (tab) {
        tab.click();
      }).catch(function (e) { console.warn('Demo: sprint tab click failed', e); });
    }
  },
  {
    target: '[data-demo="tab-sprint-planning"]',
    title: 'Sprint Planning Tab',
    description: 'This tab holds all sprint-related data — metrics, capacity, health, velocity trends, and the sprint creation wizard.',
    voiceover: 'The Sprint Planning tab is your one-stop shop for sprint management.',
    duration: 4000
  },
  {
    target: '[data-demo="sprint-metrics"]',
    title: 'Sprint Metrics',
    description: 'Four key metrics at a glance: average velocity, completion rate, total story points delivered, and sprint success rate.',
    voiceover: 'These metric cards show velocity, completion rate, total story points, and sprint success rate.',
    duration: 5000
  },
  {
    target: '[data-demo="velocity-chart"]',
    title: 'Velocity Trend',
    description: 'Track committed vs. completed story points across sprints. Spot trends and forecast capacity.',
    voiceover: 'The velocity chart compares committed versus completed points across sprints, helping you forecast capacity.',
    duration: 5000
  },
  {
    target: '[data-demo="start-sprint-btn"]',
    title: 'Start a New Sprint',
    description: 'This button launches the sprint creation wizard — a 4-step flow to plan your next sprint.',
    voiceover: 'This button launches the sprint creation wizard. Let me open it for you on the next step.',
    duration: 4000
  },
  {
    target: '[data-demo="wizard-stepper"]',
    title: 'Wizard Step 1 — Sprint Details',
    description: 'Name your sprint, set a goal, and pick start/end dates. The stepper shows your progress through all four steps.',
    voiceover: 'Step one: enter the sprint name, goal, and date range. The stepper tracks your progress.',
    duration: 5000,
    isDialog: true,
    action: function () {
      return _demoWaitForElement('[data-demo="start-sprint-btn"]').then(function (btn) {
        btn.click();
      }).then(function () {
        return _demoDelay(600);
      }).then(function () {
        return _demoWaitForElement('[data-demo="wizard-sprint-name"]');
      }).then(function (nameInput) {
        nameInput.value = 'Sprint 5 - Demo';
        nameInput.dispatchEvent(new Event('input', { bubbles: true }));
      }).catch(function (e) { console.warn('Demo: wizard open/type failed', e); });
    }
  },
  {
    target: '[data-demo="wizard-content"]',
    title: 'Wizard Step 2 — Team Capacity',
    description: 'Set available hours and allocation percentage for each team member. Total capacity is calculated automatically.',
    voiceover: 'Step two is team capacity planning. Set hours and allocation for each member.',
    duration: 5000,
    isDialog: true,
    action: function () {
      return _demoDelay(500).then(function () {
        return _demoWaitForElement('[data-demo="wizard-next-btn"]');
      }).then(function (nextBtn) {
        nextBtn.click();
      }).catch(function (e) { console.warn('Demo: wizard next failed', e); });
    }
  },
  {
    target: '[data-demo="wizard-content"]',
    title: 'Wizard Step 3 — Story Selection',
    description: 'Pick user stories from your epics to include in the sprint. Story points are tallied as you select.',
    voiceover: 'Step three: select user stories for the sprint. Points are tallied in real time.',
    duration: 5000,
    isDialog: true,
    action: function () {
      return _demoDelay(500).then(function () {
        return _demoWaitForElement('[data-demo="wizard-next-btn"]');
      }).then(function (nextBtn) {
        nextBtn.click();
      }).catch(function (e) { console.warn('Demo: wizard next failed', e); });
    }
  },
  {
    target: '[data-demo="wizard-content"]',
    title: 'Wizard Step 4 — Review & Confirm',
    description: "Review the sprint summary before creating it. You'll see the name, goal, dates, capacity, and selected scope.",
    voiceover: 'Finally, review everything and click Create Sprint. That concludes the Sprint Planning demo!',
    duration: 5000,
    isDialog: true,
    action: function () {
      return _demoDelay(500).then(function () {
        return _demoWaitForElement('[data-demo="wizard-next-btn"]');
      }).then(function (nextBtn) {
        nextBtn.click();
      }).catch(function (e) { console.warn('Demo: wizard next failed', e); });
    }
  }
];

/* Exported lookup */
var DemoSteps = {
  quickTour: quickTourSteps,
  projectExplorer: projectExplorerSteps,
  sprintPlanning: sprintPlanningSteps
};
