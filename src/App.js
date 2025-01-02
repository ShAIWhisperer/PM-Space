import React from 'react';
import { Box, AppBar, Toolbar, Typography, Container, Grid, Paper, LinearProgress } from '@mui/material';
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell } from 'recharts';
import './App.css';

// Sample data for charts
const projectStatusData = [
  { name: 'Completed', value: 30 },
  { name: 'In Progress', value: 45 },
  { name: 'Pending', value: 25 },
];

const resourceData = [
  { name: 'Team A', allocation: 80 },
  { name: 'Team B', allocation: 65 },
  { name: 'Team C', allocation: 45 },
];

const recentUpdates = [
  { project: 'Website Redesign', update: 'New mockups approved' },
  { project: 'Mobile App', update: 'Beta testing started' },
  { project: 'CRM Integration', update: 'Phase 1 completed' },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

function App() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Project Management Dashboard
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={3}>
          {/* Quick Stats */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" gutterBottom>
                Active Projects
              </Typography>
              <Typography variant="h4">12</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" gutterBottom>
                Team Members
              </Typography>
              <Typography variant="h4">24</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" gutterBottom>
                Completion Rate
              </Typography>
              <Typography variant="h4">78%</Typography>
            </Paper>
          </Grid>

          {/* Charts */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Project Status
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
                Resource Allocation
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
                <Bar dataKey="allocation" fill="#8884d8" />
              </BarChart>
            </Paper>
          </Grid>

          {/* Recent Updates */}
          <Grid item xs={12}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Recent Updates
              </Typography>
              {recentUpdates.map((update, index) => (
                <Box key={index} sx={{ mb: 2 }}>
                  <Typography variant="subtitle1">{update.project}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {update.update}
                  </Typography>
                </Box>
              ))}
            </Paper>
          </Grid>

          {/* Project Health */}
          <Grid item xs={12}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Project Health
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1">Website Redesign</Typography>
                <LinearProgress variant="determinate" value={75} sx={{ height: 10, borderRadius: 5 }} />
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1">Mobile App Development</Typography>
                <LinearProgress variant="determinate" value={45} sx={{ height: 10, borderRadius: 5 }} />
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1">CRM Integration</Typography>
                <LinearProgress variant="determinate" value={90} sx={{ height: 10, borderRadius: 5 }} />
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default App;
