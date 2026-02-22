import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Stack,
  Chip,
} from '@mui/material';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import projectsData from '../data/projects.json';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const MetricsDashboard = () => {
  // Prepare data for EVM comparison
  // Prepare data for EVM comparison
  const evmData = projectsData.projects.map(project => ({
    name: project.name,
    plannedValue: project.metrics?.earnedValue?.plannedValue || 0,
    earnedValue: project.metrics?.earnedValue?.earnedValue || 0,
    actualCost: project.metrics?.earnedValue?.actualCost || 0,
  }));

  // Prepare data for team health comparison
  const teamHealthData = projectsData.projects.map(project => ({
    name: project.name,
    satisfaction: project.metrics?.teamMetrics?.teamHealth?.satisfaction || 0,
    engagement: project.metrics?.teamMetrics?.teamHealth?.engagement || 0,
    morale: project.metrics?.teamMetrics?.teamHealth?.overallMorale || 0,
  }));

  // Prepare data for technical debt comparison
  const technicalDebtData = projectsData.projects.map(project => ({
    name: project.name,
    score: project.metrics?.qualityMetrics?.technicalDebt?.score || 0,
    issues: project.metrics?.qualityMetrics?.technicalDebt?.criticalIssues || 0,
    planned: project.metrics?.qualityMetrics?.technicalDebt?.plannedRefactoring || 0,
  }));

  // Prepare data for business value metrics
  const businessValueData = projectsData.projects.map(project => ({
    subject: project.name,
    satisfaction: project.metrics?.businessMetrics?.stakeholderSatisfaction || 0,
    alignment: project.metrics?.businessMetrics?.strategicAlignment || 0,
    value: project.metrics?.businessMetrics?.businessValueDelivered === 'High' ? 100 : 
           project.metrics?.businessMetrics?.businessValueDelivered === 'Medium' ? 66 : 33,
  }));

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Cross-Project Metrics Dashboard
      </Typography>

      <Grid container spacing={3}>
        {/* EVM Metrics */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Earned Value Management
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={evmData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="plannedValue" fill="#8884d8" name="Planned Value" />
                <Bar dataKey="earnedValue" fill="#82ca9d" name="Earned Value" />
                <Bar dataKey="actualCost" fill="#ffc658" name="Actual Cost" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Team Health Metrics */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Team Health Overview
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={teamHealthData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="name" />
                <PolarRadiusAxis />
                <Radar name="Satisfaction" dataKey="satisfaction" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                <Radar name="Engagement" dataKey="engagement" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                <Radar name="Morale" dataKey="morale" stroke="#ffc658" fill="#ffc658" fillOpacity={0.6} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Technical Debt */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Technical Debt Analysis
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={technicalDebtData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="score" stroke="#8884d8" name="Tech Debt Score" />
                <Line type="monotone" dataKey="issues" stroke="#82ca9d" name="Critical Issues" />
                <Line type="monotone" dataKey="planned" stroke="#ffc658" name="Planned Refactoring" />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Business Value */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Business Value Matrix
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={businessValueData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis />
                <Radar name="Stakeholder Satisfaction" dataKey="satisfaction" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                <Radar name="Strategic Alignment" dataKey="alignment" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                <Radar name="Business Value" dataKey="value" stroke="#ffc658" fill="#ffc658" fillOpacity={0.6} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Project Performance Summary */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Project Performance Summary
            </Typography>
            <Grid container spacing={2}>
              {projectsData.projects.map((project) => (
                <Grid item xs={12} md={4} key={project.id}>
                  <Paper variant="outlined" sx={{ p: 2 }}>
                    <Stack spacing={2}>
                      <Typography variant="subtitle1">{project.name}</Typography>
                      <Stack direction="row" spacing={1}>
                        <Chip 
                          label={`CPI: ${(project.metrics?.costPerformanceIndex || 0).toFixed(2)}`}
                          color={project.metrics?.costPerformanceIndex >= 1 ? "success" : "warning"}
                          size="small"
                        />
                        <Chip 
                          label={`SPI: ${(project.metrics?.schedulePerformanceIndex || 0).toFixed(2)}`}
                          color={project.metrics?.schedulePerformanceIndex >= 1 ? "success" : "warning"}
                          size="small"
                        />
                      </Stack>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Team Velocity: {project.metrics?.teamVelocity?.current || 0} ({project.metrics?.teamVelocity?.trend || 'n/a'})
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Risk Profile: {project.metrics?.businessMetrics?.riskProfile || 'n/a'}
                        </Typography>
                      </Box>
                    </Stack>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default MetricsDashboard;
