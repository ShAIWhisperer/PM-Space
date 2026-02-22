import { waitForElement, simulateTypingAnimated, delay } from '../demoUtils';

/**
 * Project Explorer — 8 steps exploring project browsing and detail views.
 */

const projectExplorerSteps = [
  {
    target: '[data-demo="projects-page"]',
    title: 'Projects Overview',
    description:
      'Browse all active projects in a clean grid layout. Each card shows status, progress, team, priority, and milestones.',
    voiceover:
      'Welcome to the Projects page. Here you can browse all active projects at a glance.',
    duration: 4000,
    navigate: '/projects',
  },
  {
    target: '[data-demo="projects-search"]',
    title: 'Smart Search',
    description:
      'Type to search across project names, descriptions, and tags. Watch as results filter in real time.',
    voiceover:
      'The search bar lets you find projects instantly. Let me type a query for you.',
    duration: 3000,
    action: async () => {
      try {
        const input = await waitForElement('[data-demo="projects-search"] input');
        await delay(500);
        await simulateTypingAnimated(input, 'Auth');
      } catch (e) {
        console.warn('Demo: search typing failed', e);
      }
    },
  },
  {
    target: '[data-demo="projects-filters"]',
    title: 'Powerful Filters',
    description:
      'Narrow results by status, team, priority, or sort order. Combine filters for precise views.',
    voiceover:
      'You can also filter by status, team, and priority to narrow down exactly what you need.',
    duration: 4000,
    action: async () => {
      // Clear the search so all projects are visible for the next step
      try {
        const input = await waitForElement('[data-demo="projects-search"] input');
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
        if (setter) {
          setter.call(input, '');
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
      } catch (e) {
        console.warn('Demo: clear search failed', e);
      }
    },
  },
  {
    target: '[data-demo="project-card-first"]',
    title: 'Project Card',
    description:
      'Each card is packed with info — status icon, progress bar, team, deadline, assigned members, tags, and milestones. Click to dive in.',
    voiceover:
      'Each project card gives you a rich summary. Click any card to see the full details.',
    duration: 4000,
    action: async () => {
      // Click the first project card to navigate to details
      await delay(3500);
      try {
        const card = await waitForElement('[data-demo="project-card-first"]');
        card.click();
      } catch (e) {
        console.warn('Demo: card click failed', e);
      }
    },
  },
  {
    target: '[data-demo="project-details-page"]',
    title: 'Project Details',
    description:
      'The detail view has seven tabs covering every aspect of project management — from overview to sprint planning.',
    voiceover:
      'The project detail view gives you seven tabs covering every aspect of management.',
    duration: 4000,
  },
  {
    target: '[data-demo="tab-agile-board"]',
    title: 'Agile Board',
    description:
      'A kanban-style board with To Do, In Progress, Review, and Done columns. Drag and drop to update task status.',
    voiceover:
      'The Agile Board tab shows a kanban board for managing tasks across workflow stages.',
    duration: 4000,
    action: async () => {
      try {
        const tab = await waitForElement('[data-demo="tab-agile-board"]');
        tab.click();
      } catch (e) {
        console.warn('Demo: tab click failed', e);
      }
    },
  },
  {
    target: '[data-demo="tab-epics"]',
    title: 'Epics View',
    description:
      'See the big picture: epics break down into user stories and tasks with progress tracking at every level.',
    voiceover:
      'The Epics tab shows the hierarchical breakdown: epics to user stories to individual tasks.',
    duration: 4000,
    action: async () => {
      try {
        const tab = await waitForElement('[data-demo="tab-epics"]');
        tab.click();
      } catch (e) {
        console.warn('Demo: tab click failed', e);
      }
    },
  },
  {
    target: '[data-demo="project-details-tabs"]',
    title: 'Explore All Tabs',
    description:
      'Overview, Tasks, Timeline, Risks, Agile Board, Epics, and Sprint Planning — everything you need in one place.',
    voiceover:
      'Feel free to explore all the tabs. That concludes the Project Explorer demo!',
    duration: 4000,
  },
];

export default projectExplorerSteps;
