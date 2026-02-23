/**
 * DemoSelector — Bootstrap 5 modal for choosing a demo flow.
 * Renders 3 cards inside the #demoSelectorModal.
 */
var DemoSelector = (function () {
  var DEMO_FLOWS = [
    {
      id: 'quickTour',
      title: 'Quick Tour',
      description: 'A quick overview of the dashboard, key metrics, charts, recent updates, and navigation links.',
      steps: 7,
      icon: 'bi-speedometer2',
      iconColor: '#0d6efd',
      duration: '~2 min'
    },
    {
      id: 'projectExplorer',
      title: 'Project Explorer',
      description: 'Browse projects, search and filter, open a project card, and explore detail tabs including Agile Board and Epics.',
      steps: 8,
      icon: 'bi-folder',
      iconColor: '#198754',
      duration: '~3 min'
    },
    {
      id: 'sprintPlanning',
      title: 'Sprint Planning',
      description: 'Navigate to sprint planning, review metrics and velocity charts, then walk through the 4-step sprint creation wizard.',
      steps: 9,
      icon: 'bi-speedometer',
      iconColor: '#fd7e14',
      duration: '~3 min'
    }
  ];

  var modalInstance = null;

  function getModal() {
    var el = document.getElementById('demoSelectorModal');
    if (!el) return null;
    if (!modalInstance) {
      modalInstance = new bootstrap.Modal(el);
    }
    return modalInstance;
  }

  function buildCards() {
    var container = document.getElementById('demoSelectorCards');
    if (!container) return;
    container.innerHTML = '';

    DEMO_FLOWS.forEach(function (flow) {
      var col = document.createElement('div');
      col.className = 'col-md-4';

      col.innerHTML =
        '<div class="card demo-selector-card h-100 text-center" data-flow="' + flow.id + '">' +
          '<div class="card-body d-flex flex-column align-items-center gap-2 p-4">' +
            '<i class="bi ' + flow.icon + '" style="font-size:2.5rem;color:' + flow.iconColor + '"></i>' +
            '<h6 class="mb-1">' + flow.title + '</h6>' +
            '<p class="text-muted small mb-2">' + flow.description + '</p>' +
            '<div class="d-flex gap-1">' +
              '<span class="badge bg-secondary">' + flow.steps + ' steps</span>' +
              '<span class="badge border text-muted">' + flow.duration + '</span>' +
            '</div>' +
          '</div>' +
        '</div>';

      col.querySelector('.demo-selector-card').addEventListener('click', function () {
        hide();
        DemoWalkthrough.start(flow.id);
      });

      container.appendChild(col);
    });
  }

  function show() {
    buildCards();
    var m = getModal();
    if (m) m.show();
  }

  function hide() {
    var m = getModal();
    if (m) m.hide();
  }

  return { show: show, hide: hide };
})();
