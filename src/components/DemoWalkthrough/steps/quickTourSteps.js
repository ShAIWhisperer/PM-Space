/**
 * Quick Tour — 7 steps covering the dashboard highlights.
 *
 * Each step has:
 *  - target:      CSS selector for the element to spotlight
 *  - title:       tooltip heading
 *  - description: tooltip body text
 *  - voiceover:   text spoken via TTS
 *  - duration:    minimum display time in ms (auto-advance after max(duration, voiceover))
 *  - navigate:    (optional) route to navigate to before this step
 *  - action:      (optional) async callback executed when the step starts
 */

const quickTourSteps = [
  {
    target: '[data-demo="dashboard-page"]',
    title: 'Welcome to the Dashboard',
    description:
      'This is your command center. Get a bird\'s-eye view of project health, team performance, quality, and business value — all in one place.',
    voiceover:
      'Welcome to the Project Management Dashboard! This is your command center where you can see everything at a glance.',
    duration: 5000,
    navigate: '/',
  },
  {
    target: '[data-demo="dashboard-stats"]',
    title: 'Key Metrics',
    description:
      'These cards show real-time KPIs: cost & schedule performance indices, team velocity, capacity utilization, code quality, and business value.',
    voiceover:
      'These metric cards give you real-time KPIs including cost performance, team velocity, code quality, and stakeholder satisfaction.',
    duration: 5000,
  },
  {
    target: '[data-demo="dashboard-charts"]',
    title: 'Visual Insights',
    description:
      'Interactive charts show project status distribution and team resource allocation so you can spot imbalances quickly.',
    voiceover:
      'Interactive charts show how projects are distributed across statuses and how team resources are allocated.',
    duration: 5000,
  },
  {
    target: '[data-demo="dashboard-updates"]',
    title: 'Recent Updates',
    description:
      'Stay in the loop with the latest project activity — successes, warnings, and issues surface automatically.',
    voiceover:
      'The Recent Updates section keeps you informed about the latest project activity, from successes to blockers.',
    duration: 4000,
  },
  {
    target: '[data-demo="nav-projects"]',
    title: 'Projects Page',
    description:
      'Click here to explore all active projects with powerful search, filtering, and sorting capabilities.',
    voiceover:
      'The Projects page lets you explore all active projects. Let me show you.',
    duration: 4000,
  },
  {
    target: '[data-demo="nav-team"]',
    title: 'Team Page',
    description:
      'View and search your entire team — filter by department, role, and more.',
    voiceover:
      'The Team page gives you a directory of all team members with filtering options.',
    duration: 4000,
  },
  {
    target: '[data-demo="nav-metrics"]',
    title: 'Metrics Dashboard',
    description:
      'Dive deeper into performance analytics, trends, and health indicators across the portfolio.',
    voiceover:
      'Finally, the Metrics dashboard offers deeper analytics across your entire portfolio. That wraps up the quick tour!',
    duration: 4000,
  },
];

export default quickTourSteps;
