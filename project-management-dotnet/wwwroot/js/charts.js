// ========== Dashboard Charts ==========
function initDashboardCharts() {
    // Project Status Pie Chart
    var statusCtx = document.getElementById('projectStatusChart');
    if (statusCtx) {
        new Chart(statusCtx, {
            type: 'pie',
            data: {
                labels: ['Completed', 'In Progress', 'Planning'],
                datasets: [{
                    data: [30, 45, 25],
                    backgroundColor: ['#00C49F', '#0088FE', '#FFBB28']
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    // Resource Allocation Bar Chart
    var resourceCtx = document.getElementById('resourceAllocationChart');
    if (resourceCtx) {
        new Chart(resourceCtx, {
            type: 'bar',
            data: {
                labels: ['Frontend Team', 'Backend Team', 'DevOps Team', 'QA Team', 'Design Team'],
                datasets: [{
                    label: 'Current Allocation %',
                    data: [85, 75, 60, 70, 90],
                    backgroundColor: '#8884d8'
                }]
            },
            options: {
                responsive: true,
                scales: { y: { beginAtZero: true, max: 100 } },
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
}

// ========== Metrics Charts ==========
function initMetricsCharts(data) {
    var projects = data.projects;
    var labels = projects.map(function(p) { return p.name; });

    // EVM Bar Chart
    var evmCtx = document.getElementById('evmChart');
    if (evmCtx) {
        new Chart(evmCtx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    { label: 'Planned Value', data: projects.map(function(p) { return p.plannedValue; }), backgroundColor: '#8884d8' },
                    { label: 'Earned Value', data: projects.map(function(p) { return p.earnedValue; }), backgroundColor: '#82ca9d' },
                    { label: 'Actual Cost', data: projects.map(function(p) { return p.actualCost; }), backgroundColor: '#ffc658' }
                ]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    // Team Health Radar
    var healthCtx = document.getElementById('teamHealthChart');
    if (healthCtx) {
        new Chart(healthCtx, {
            type: 'radar',
            data: {
                labels: labels,
                datasets: [
                    { label: 'Satisfaction', data: projects.map(function(p) { return p.satisfaction; }), borderColor: '#8884d8', backgroundColor: 'rgba(136,132,216,0.3)' },
                    { label: 'Engagement', data: projects.map(function(p) { return p.engagement; }), borderColor: '#82ca9d', backgroundColor: 'rgba(130,202,157,0.3)' },
                    { label: 'Morale', data: projects.map(function(p) { return p.morale; }), borderColor: '#ffc658', backgroundColor: 'rgba(255,198,88,0.3)' }
                ]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    // Technical Debt Line Chart
    var debtCtx = document.getElementById('techDebtChart');
    if (debtCtx) {
        new Chart(debtCtx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    { label: 'Tech Debt Score', data: projects.map(function(p) { return p.techDebtScore; }), borderColor: '#8884d8', fill: false, tension: 0.3 },
                    { label: 'Critical Issues', data: projects.map(function(p) { return p.criticalIssues; }), borderColor: '#82ca9d', fill: false, tension: 0.3 },
                    { label: 'Planned Refactoring', data: projects.map(function(p) { return p.plannedRefactoring; }), borderColor: '#ffc658', fill: false, tension: 0.3 }
                ]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    // Business Value Radar
    var bizCtx = document.getElementById('businessValueChart');
    if (bizCtx) {
        new Chart(bizCtx, {
            type: 'radar',
            data: {
                labels: labels,
                datasets: [
                    { label: 'Stakeholder Satisfaction', data: projects.map(function(p) { return p.stakeholderSatisfaction; }), borderColor: '#8884d8', backgroundColor: 'rgba(136,132,216,0.3)' },
                    { label: 'Strategic Alignment', data: projects.map(function(p) { return p.strategicAlignment; }), borderColor: '#82ca9d', backgroundColor: 'rgba(130,202,157,0.3)' },
                    { label: 'Business Value', data: projects.map(function(p) { return p.businessValue; }), borderColor: '#ffc658', backgroundColor: 'rgba(255,198,88,0.3)' }
                ]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
}

// ========== Sprint Charts ==========
function initSprintCharts(data) {
    // Sprint Health Doughnut
    var healthCtx = document.getElementById('sprintHealthChart');
    if (healthCtx) {
        new Chart(healthCtx, {
            type: 'doughnut',
            data: {
                labels: ['Completed', 'Remaining'],
                datasets: [{
                    data: [data.healthCompleted, data.healthRemaining],
                    backgroundColor: ['#82ca9d', '#8884d8']
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    // Velocity Trend Bar Chart
    var velCtx = document.getElementById('velocityChart');
    if (velCtx) {
        new Chart(velCtx, {
            type: 'bar',
            data: {
                labels: data.velocity.map(function(v) { return v.sprint; }),
                datasets: [
                    { label: 'Committed Points', data: data.velocity.map(function(v) { return v.committed; }), backgroundColor: '#8884d8' },
                    { label: 'Completed Points', data: data.velocity.map(function(v) { return v.completed; }), backgroundColor: '#82ca9d' }
                ]
            },
            options: {
                responsive: true,
                scales: { y: { beginAtZero: true } },
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
}

// ========== Project Filters ==========
function initProjectFilters() {
    var search = document.getElementById('projectSearch');
    var statusFilter = document.getElementById('statusFilter');
    var teamFilter = document.getElementById('teamFilter');
    var priorityFilter = document.getElementById('priorityFilter');
    var sortBy = document.getElementById('sortBy');
    var toggleSort = document.getElementById('toggleSort');
    var sortOrder = 'asc';

    function applyFilters() {
        var cards = document.querySelectorAll('.project-card');
        var query = search.value.toLowerCase();
        var status = statusFilter.value;
        var team = teamFilter.value;
        var priority = priorityFilter.value;
        var visible = 0;

        // Convert to array for sorting
        var cardsArray = Array.from(cards);

        // Sort
        var sortField = sortBy.value;
        cardsArray.sort(function(a, b) {
            var valA, valB;
            switch (sortField) {
                case 'name':
                    valA = a.dataset.name;
                    valB = b.dataset.name;
                    return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
                case 'deadline':
                    valA = a.dataset.deadline;
                    valB = b.dataset.deadline;
                    return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
                case 'progress':
                    valA = parseInt(a.dataset.progress);
                    valB = parseInt(b.dataset.progress);
                    return sortOrder === 'asc' ? valA - valB : valB - valA;
                case 'priority':
                    var order = { critical: 3, high: 2, medium: 1, low: 0 };
                    valA = order[a.dataset.priority] || 0;
                    valB = order[b.dataset.priority] || 0;
                    return sortOrder === 'asc' ? valA - valB : valB - valA;
                default:
                    return 0;
            }
        });

        // Re-append in sorted order
        var grid = document.getElementById('projectGrid');
        cardsArray.forEach(function(card) { grid.appendChild(card); });

        // Filter
        cardsArray.forEach(function(card) {
            var matchSearch = card.dataset.name.includes(query) ||
                              card.dataset.description.includes(query) ||
                              card.dataset.tags.includes(query);
            var matchStatus = status === 'all' || card.dataset.status === status;
            var matchTeam = team === 'all' || card.dataset.team === team;
            var matchPriority = priority === 'all' || card.dataset.priority === priority;

            if (matchSearch && matchStatus && matchTeam && matchPriority) {
                card.style.display = '';
                visible++;
            } else {
                card.style.display = 'none';
            }
        });

        document.getElementById('projectCount').textContent = visible;
    }

    if (search) search.addEventListener('input', applyFilters);
    if (statusFilter) statusFilter.addEventListener('change', applyFilters);
    if (teamFilter) teamFilter.addEventListener('change', applyFilters);
    if (priorityFilter) priorityFilter.addEventListener('change', applyFilters);
    if (sortBy) sortBy.addEventListener('change', applyFilters);
    if (toggleSort) {
        toggleSort.addEventListener('click', function() {
            sortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
            toggleSort.querySelector('i').className = sortOrder === 'asc' ? 'bi bi-sort-down' : 'bi bi-sort-up';
            applyFilters();
        });
    }
}

// ========== Team Filters ==========
function initTeamFilters() {
    var search = document.getElementById('teamSearch');
    var teamFilter = document.getElementById('teamTeamFilter');
    var roleFilter = document.getElementById('teamRoleFilter');
    var sortBy = document.getElementById('teamSortBy');
    var toggleSort = document.getElementById('teamToggleSort');
    var sortOrder = 'asc';

    function applyFilters() {
        var cards = document.querySelectorAll('.team-card');
        var query = search.value.toLowerCase();
        var team = teamFilter.value;
        var role = roleFilter.value;
        var visible = 0;

        var cardsArray = Array.from(cards);

        // Sort
        var sortField = sortBy.value;
        cardsArray.sort(function(a, b) {
            var valA, valB;
            switch (sortField) {
                case 'name':
                    valA = a.dataset.name; valB = b.dataset.name;
                    return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
                case 'role':
                    valA = a.dataset.roleLower; valB = b.dataset.roleLower;
                    return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
                case 'team':
                    valA = a.dataset.team.toLowerCase(); valB = b.dataset.team.toLowerCase();
                    return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
                case 'joinDate':
                    valA = a.dataset.joindate; valB = b.dataset.joindate;
                    return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
                default: return 0;
            }
        });

        var grid = document.getElementById('teamGrid');
        cardsArray.forEach(function(card) { grid.appendChild(card); });

        cardsArray.forEach(function(card) {
            var matchSearch = card.dataset.name.includes(query) ||
                              card.dataset.email.includes(query) ||
                              card.dataset.roleLower.includes(query);
            var matchTeam = team === 'all' || card.dataset.team === team;
            var matchRole = role === 'all' || card.dataset.role === role;

            if (matchSearch && matchTeam && matchRole) {
                card.style.display = '';
                visible++;
            } else {
                card.style.display = 'none';
            }
        });

        document.getElementById('teamCount').textContent = visible;
    }

    if (search) search.addEventListener('input', applyFilters);
    if (teamFilter) teamFilter.addEventListener('change', applyFilters);
    if (roleFilter) roleFilter.addEventListener('change', applyFilters);
    if (sortBy) sortBy.addEventListener('change', applyFilters);
    if (toggleSort) {
        toggleSort.addEventListener('click', function() {
            sortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
            toggleSort.querySelector('i').className = sortOrder === 'asc' ? 'bi bi-sort-down' : 'bi bi-sort-up';
            applyFilters();
        });
    }
}

// ========== Sprint Wizard ==========
function initSprintWizard() {
    var currentStep = 0;
    var totalSteps = 4;
    var backBtn = document.getElementById('wizardBack');
    var nextBtn = document.getElementById('wizardNext');
    var selectedStories = [];

    function showStep(step) {
        for (var i = 0; i < totalSteps; i++) {
            var panel = document.getElementById('wizardStep' + i);
            if (panel) {
                panel.classList.toggle('d-none', i !== step);
            }
            var stepEl = document.querySelector('.wizard-step[data-step="' + i + '"]');
            if (stepEl) {
                stepEl.classList.toggle('active', i <= step);
                stepEl.classList.toggle('completed', i < step);
            }
        }
        if (backBtn) backBtn.disabled = step === 0;
        if (nextBtn) nextBtn.textContent = step === totalSteps - 1 ? 'Create Sprint' : 'Next';

        // Populate review step
        if (step === 3) {
            var nameEl = document.getElementById('reviewName');
            var goalEl = document.getElementById('reviewGoal');
            var durationEl = document.getElementById('reviewDuration');
            var capacityEl = document.getElementById('reviewCapacity');
            var pointsEl = document.getElementById('reviewPoints');
            var countEl = document.getElementById('reviewStoryCount');

            if (nameEl) nameEl.textContent = document.getElementById('sprintName').value;
            if (goalEl) goalEl.textContent = document.getElementById('sprintGoal').value;
            if (durationEl) durationEl.textContent = document.getElementById('sprintStartDate').value + ' to ' + document.getElementById('sprintEndDate').value;
            if (capacityEl) capacityEl.textContent = document.getElementById('totalCapacity').textContent;
            if (pointsEl) pointsEl.textContent = document.getElementById('selectedPoints').textContent;
            if (countEl) countEl.textContent = selectedStories.length;
        }
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (currentStep < totalSteps - 1) {
                currentStep++;
                showStep(currentStep);
            } else {
                // Create sprint - close modal
                var modal = bootstrap.Modal.getInstance(document.getElementById('sprintWizardModal'));
                if (modal) modal.hide();
                currentStep = 0;
                showStep(0);
            }
        });
    }

    if (backBtn) {
        backBtn.addEventListener('click', function() {
            if (currentStep > 0) {
                currentStep--;
                showStep(currentStep);
            }
        });
    }

    // Reset wizard when modal opens
    var modalEl = document.getElementById('sprintWizardModal');
    if (modalEl) {
        modalEl.addEventListener('show.bs.modal', function() {
            currentStep = 0;
            selectedStories = [];
            showStep(0);
        });
    }

    // Capacity calculation
    document.addEventListener('input', function(e) {
        if (e.target.classList.contains('capacity-hours') || e.target.classList.contains('capacity-alloc')) {
            var total = 0;
            var rows = document.querySelectorAll('#wizardStep1 .card.border');
            rows.forEach(function(row) {
                var hours = parseFloat(row.querySelector('.capacity-hours').value) || 0;
                var alloc = parseFloat(row.querySelector('.capacity-alloc').value) || 0;
                total += hours * alloc / 100;
            });
            var el = document.getElementById('totalCapacity');
            if (el) el.textContent = total + ' hours';
        }
    });

    // Story selection
    document.querySelectorAll('.story-card').forEach(function(card) {
        card.addEventListener('click', function() {
            var storyId = card.dataset.storyId;
            var idx = selectedStories.indexOf(storyId);
            if (idx >= 0) {
                selectedStories.splice(idx, 1);
                card.classList.remove('border-primary', 'bg-light');
            } else {
                selectedStories.push(storyId);
                card.classList.add('border-primary', 'bg-light');
            }

            // Update total points
            var total = 0;
            selectedStories.forEach(function(id) {
                var el = document.querySelector('.story-card[data-story-id="' + id + '"]');
                if (el) total += parseInt(el.dataset.points) || 0;
            });
            var pointsEl = document.getElementById('selectedPoints');
            if (pointsEl) pointsEl.textContent = total + ' pts';
        });
    });
}
