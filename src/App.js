import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Container, Grid, Paper, LinearProgress, Chip, Stack, Button } from '@mui/material';
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell } from 'recharts';
import { Warning, Error, CheckCircle, Schedule, PlayCircleOutline as TourIcon } from '@mui/icons-material';
import projectsData from './data/projects.json';
import ProjectsPage from './components/ProjectsPage';
import TeamPage from './components/TeamPage';
import ProjectDetails from './components/ProjectDetails';
import MetricsDashboard from './components/MetricsDashboard';
import {
  DemoSelector,
  DemoWalkthrough,
  quickTourSteps,
  projectExplorerSteps,
  sprintPlanningSteps,
} from './components/DemoWalkthrough';
import './App.css';

// Sample data for charts with realistic team names
const projectStatusData = [
  { name: 'Completed', value: 30 },
  { name: 'In Progress', value: 45 },
  { name: 'Planning', value: 25 },
];

const resourceData = [
  { name: 'Frontend Team', allocation: 85, capacity: 100 },
  { name: 'Backend Team', allocation: 75, capacity: 100 },
  { name: 'DevOps Team', allocation: 60, capacity: 100 },
  { name: 'QA Team', allocation: 70, capacity: 100 },
  { name: 'Design Team', allocation: 90, capacity: 100 },
];

const recentUpdates = [
  { 
    project: 'User Authentication System', 
    update: 'Security audit completed',
    type: 'success',
    date: '2024-02-20'
  },
  { 
    project: 'Payment Gateway Integration', 
    update: 'API integration in progress',
    type: 'warning',
    date: '2024-02-19'
  },
  { 
    project: 'Data Migration Tool', 
    update: 'Performance bottleneck identified',
    type: 'error',
    date: '2024-02-18'
  },
];

const projectHealth = [
  {
    name: 'User Authentication System',
    progress: 75,
    risks: ['Security vulnerabilities', 'Performance impact'],
    dependencies: ['Backend API', 'Identity Provider'],
    blockers: [],
    status: 'on-track'
  },
  {
    name: 'Payment Gateway Integration',
    progress: 45,
    risks: ['API rate limits'],
    dependencies: ['External Payment API', 'Security Module'],
    blockers: ['Awaiting API credentials'],
    status: 'at-risk'
  },
  {
    name: 'Data Migration Tool',
    progress: 90,
    risks: ['Data integrity'],
    dependencies: ['Database Schema', 'Backup System'],
    blockers: ['Performance optimization needed'],
    status: 'blocked'
  }
];

const COLORS = ['#00C49F', '#0088FE', '#FFBB28'];

const getStatusIcon = (status) => {
  switch (status) {
    case 'on-track':
      return <CheckCircle sx={{ color: 'success.main' }} />;
    case 'at-risk':
      return <Warning sx={{ color: 'warning.main' }} />;
    case 'blocked':
      return <Error sx={{ color: 'error.main' }} />;
    default:
      return <Schedule />;
  }
};

const DashboardPage = () => {
  return (
    <Box data-demo="dashboard-page">
      <Grid container spacing={3}>
        {/* Quick Stats */}
        <Grid container spacing={3} sx={{ mb: 3 }} data-demo="dashboard-stats">
          <Grid item xs={12} md={3}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" gutterBottom>
                Project Health
              </Typography>
              <Stack spacing={1}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Cost Performance</Typography>
                  <Typography variant="h4">{projectsData.projects[0].metrics.costPerformanceIndex.toFixed(2)}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Schedule Performance</Typography>
                  <Typography variant="h4">{projectsData.projects[0].metrics.schedulePerformanceIndex.toFixed(2)}</Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>
          <Grid item xs={12} md={3}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" gutterBottom>
                Team Performance
              </Typography>
              <Stack spacing={1}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Team Velocity</Typography>
                  <Typography variant="h4">{projectsData.projects[0].metrics.teamVelocity.current}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Capacity Utilization</Typography>
                  <Typography variant="h4">{projectsData.projects[0].metrics.teamMetrics.capacityUtilization}%</Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>
          <Grid item xs={12} md={3}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" gutterBottom>
                Quality Metrics
              </Typography>
              <Stack spacing={1}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Code Quality</Typography>
                  <Typography variant="h4">{projectsData.projects[0].metrics.qualityMetrics.codeQuality}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Test Coverage</Typography>
                  <Typography variant="h4">{projectsData.projects[0].metrics.qualityMetrics.testCoverage}%</Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>
          <Grid item xs={12} md={3}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" gutterBottom>
                Business Value
              </Typography>
              <Stack spacing={1}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Stakeholder Satisfaction</Typography>
                  <Typography variant="h4">{projectsData.projects[0].metrics.businessMetrics.stakeholderSatisfaction}%</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Value Delivered</Typography>
                  <Typography variant="h4">{projectsData.projects[0].metrics.businessMetrics.businessValueDelivered}</Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* Charts */}
        <Grid item xs={12} md={6} data-demo="dashboard-charts">
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Project Status Overview
            </Typography>
            <PieChart width={400} height={300}>
              <Pie
                data={projectStatusData}
                cx={200}
                cy={150}
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {projectStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Team Resource Allocation
            </Typography>
            <BarChart
              width={400}
              height={300}
              data={resourceData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="allocation" fill="#8884d8" name="Current Allocation %" />
            </BarChart>
          </Paper>
        </Grid>

        {/* Recent Updates */}
        <Grid item xs={12} data-demo="dashboard-updates">
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Recent Updates
            </Typography>
            {recentUpdates.map((update, index) => (
              <Box key={index} sx={{ mb: 2, p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="subtitle1">{update.project}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {update.update}
                    </Typography>
                  </Box>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography variant="caption" color="text.secondary">
                      {update.date}
                    </Typography>
                    <Chip 
                      label={update.type} 
                      color={update.type === 'success' ? 'success' : update.type === 'warning' ? 'warning' : 'error'}
                      size="small"
                    />
                  </Stack>
                </Stack>
              </Box>
            ))}
          </Paper>
        </Grid>

        {/* Project Health */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Project Health & Tracking
            </Typography>
            {projectHealth.map((project, index) => (
              <Box key={index} sx={{ mb: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                  <Typography variant="subtitle1">{project.name}</Typography>
                  {getStatusIcon(project.status)}
                </Stack>
                <LinearProgress 
                  variant="determinate" 
                  value={project.progress} 
                  sx={{ 
                    height: 10, 
                    borderRadius: 5,
                    mb: 1,
                    backgroundColor: project.status === 'blocked' ? 'error.light' : 
                                   project.status === 'at-risk' ? 'warning.light' : 'default'
                  }} 
                />
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item xs={12} md={4}>
                    <Typography variant="body2" color="text.secondary">Risks:</Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {project.risks.map((risk, idx) => (
                        <Chip key={idx} label={risk} size="small" color="error" variant="outlined" />
                      ))}
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Typography variant="body2" color="text.secondary">Dependencies:</Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {project.dependencies.map((dep, idx) => (
                        <Chip key={idx} label={dep} size="small" color="primary" variant="outlined" />
                      ))}
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Typography variant="body2" color="text.secondary">Blockers:</Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {project.blockers.map((blocker, idx) => (
                        <Chip key={idx} label={blocker} size="small" color="warning" variant="outlined" />
                      ))}
                    </Stack>
                  </Grid>
                </Grid>
              </Box>
            ))}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

const DEMO_FLOWS = {
  quickTour: quickTourSteps,
  projectExplorer: projectExplorerSteps,
  sprintPlanning: sprintPlanningSteps,
};

function App() {
  const [isDemoSelectorOpen, setIsDemoSelectorOpen] = useState(false);
  const [activeDemoFlow, setActiveDemoFlow] = useState(null);

  const handleSelectFlow = (flowId) => {
    setIsDemoSelectorOpen(false);
    setActiveDemoFlow(flowId);
  };

  const handleDemoEnd = () => {
    setActiveDemoFlow(null);
  };

  return (
    <Router>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Project Management Dashboard
            </Typography>
            <Button
              color="inherit"
              startIcon={<TourIcon />}
              onClick={() => setIsDemoSelectorOpen(true)}
              sx={{ mr: 2 }}
              data-demo="nav-tour"
            >
              Tour
            </Button>
            <Button color="inherit" component={Link} to="/" data-demo="nav-dashboard">
              Dashboard
            </Button>
            <Button color="inherit" component={Link} to="/projects" data-demo="nav-projects">
              Projects
            </Button>
            <Button color="inherit" component={Link} to="/team" data-demo="nav-team">
              Team
            </Button>
            <Button color="inherit" component={Link} to="/metrics" data-demo="nav-metrics">
              Metrics
            </Button>
          </Toolbar>
        </AppBar>
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:projectId" element={<ProjectDetails />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/metrics" element={<MetricsDashboard />} />
          </Routes>
        </Container>
      </Box>

      <DemoSelector
        open={isDemoSelectorOpen}
        onClose={() => setIsDemoSelectorOpen(false)}
        onSelectFlow={handleSelectFlow}
      />

      {activeDemoFlow && DEMO_FLOWS[activeDemoFlow] && (
        <DemoWalkthrough
          steps={DEMO_FLOWS[activeDemoFlow]}
          onEnd={handleDemoEnd}
        />
      )}
    </Router>
  );
}

export default App;
