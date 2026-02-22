import { waitForElement, delay } from '../demoUtils';

/**
 * Sprint Planning — 9 steps walking through sprint metrics and the wizard.
 */

const sprintPlanningSteps = [
  {
    target: '[data-demo="project-details-page"]',
    title: 'Navigating to Sprint Planning',
    description:
      'First, let\'s open a project and head to the Sprint Planning tab.',
    voiceover:
      'Let me navigate to a project so we can explore Sprint Planning.',
    duration: 3000,
    navigate: '/projects/1',
    action: async () => {
      await delay(1000);
      try {
        const tab = await waitForElement('[data-demo="tab-sprint-planning"]');
        tab.click();
      } catch (e) {
        console.warn('Demo: sprint tab click failed', e);
      }
    },
  },
  {
    target: '[data-demo="tab-sprint-planning"]',
    title: 'Sprint Planning Tab',
    description:
      'This tab holds all sprint-related data — metrics, capacity, health, velocity trends, and the sprint creation wizard.',
    voiceover:
      'The Sprint Planning tab is your one-stop shop for sprint management.',
    duration: 4000,
  },
  {
    target: '[data-demo="sprint-metrics"]',
    title: 'Sprint Metrics',
    description:
      'Four key metrics at a glance: average velocity, completion rate, total story points delivered, and sprint success rate.',
    voiceover:
      'These metric cards show velocity, completion rate, total story points, and sprint success rate.',
    duration: 5000,
  },
  {
    target: '[data-demo="velocity-chart"]',
    title: 'Velocity Trend',
    description:
      'Track committed vs. completed story points across sprints. Spot trends and forecast capacity.',
    voiceover:
      'The velocity chart compares committed versus completed points across sprints, helping you forecast capacity.',
    duration: 5000,
  },
  {
    target: '[data-demo="start-sprint-btn"]',
    title: 'Start a New Sprint',
    description:
      'This button launches the sprint creation wizard — a 4-step flow to plan your next sprint.',
    voiceover:
      'This button launches the sprint creation wizard. Let me open it for you on the next step.',
    duration: 4000,
  },
  {
    target: '[data-demo="wizard-stepper"]',
    title: 'Wizard Step 1 — Sprint Details',
    description:
      'Name your sprint, set a goal, and pick start/end dates. The stepper shows your progress through all four steps.',
    voiceover:
      'Step one: enter the sprint name, goal, and date range. The stepper tracks your progress.',
    duration: 5000,
    isDialog: true,
    action: async () => {
      // Open the wizard dialog first
      try {
        const btn = await waitForElement('[data-demo="start-sprint-btn"]');
        btn.click();
      } catch (e) {
        console.warn('Demo: start sprint click failed', e);
      }
      await delay(600);
      // Type a sprint name for demonstration
      try {
        const nameInput = await waitForElement('[data-demo="wizard-sprint-name"] input');
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
        if (setter) {
          setter.call(nameInput, 'Sprint 5 - Demo');
          nameInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
      } catch (e) {
        console.warn('Demo: sprint name typing failed', e);
      }
    },
  },
  {
    target: '[data-demo="wizard-content"]',
    title: 'Wizard Step 2 — Team Capacity',
    description:
      'Set available hours and allocation percentage for each team member. Total capacity is calculated automatically.',
    voiceover:
      'Step two is team capacity planning. Set hours and allocation for each member.',
    duration: 5000,
    isDialog: true,
    action: async () => {
      await delay(500);
      try {
        const nextBtn = await waitForElement('[data-demo="wizard-next-btn"]');
        nextBtn.click();
      } catch (e) {
        console.warn('Demo: wizard next failed', e);
      }
    },
  },
  {
    target: '[data-demo="wizard-content"]',
    title: 'Wizard Step 3 — Story Selection',
    description:
      'Pick user stories from your epics to include in the sprint. Story points are tallied as you select.',
    voiceover:
      'Step three: select user stories for the sprint. Points are tallied in real time.',
    duration: 5000,
    isDialog: true,
    action: async () => {
      await delay(500);
      try {
        const nextBtn = await waitForElement('[data-demo="wizard-next-btn"]');
        nextBtn.click();
      } catch (e) {
        console.warn('Demo: wizard next failed', e);
      }
    },
  },
  {
    target: '[data-demo="wizard-content"]',
    title: 'Wizard Step 4 — Review & Confirm',
    description:
      'Review the sprint summary before creating it. You\'ll see the name, goal, dates, capacity, and selected scope.',
    voiceover:
      'Finally, review everything and click Create Sprint. That concludes the Sprint Planning demo!',
    duration: 5000,
    isDialog: true,
    action: async () => {
      await delay(500);
      try {
        const nextBtn = await waitForElement('[data-demo="wizard-next-btn"]');
        nextBtn.click();
      } catch (e) {
        console.warn('Demo: wizard next failed', e);
      }
    },
  },
];

export default sprintPlanningSteps;
