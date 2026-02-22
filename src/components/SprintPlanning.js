import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Stack,
  Button,
  LinearProgress,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  IconButton,
} from '@mui/material';
import {
  Add as AddIcon,
  Warning,
  CheckCircle,
  ArrowForward,
} from '@mui/icons-material';
import {
  CartesianGrid,
  Tooltip as ChartTooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
} from 'recharts';
import SprintPlanningWizard from './SprintPlanningWizard';

const SprintPlanning = ({ project }) => {
  const [isWizardOpen, setIsWizardOpen] = React.useState(false);

  if (!project) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6">No project data available</Typography>
      </Box>
    );
  }

  const handleCreateSprint = (sprintData) => {
    // TODO: Implement sprint creation logic
    console.log('Creating new sprint:', sprintData);
  };

  // Calculate velocity trend
  const calculateVelocityTrend = () => {
    return project.sprints
      .filter(sprint => sprint.velocity)
      .map(sprint => ({
        sprint: sprint.name,
        velocity: sprint.velocity,
        committed: sprint.storyPoints.committed,
        completed: sprint.storyPoints.completed,
      }));
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Stack spacing={1}>
            <Typography variant="h6">Sprint Planning</Typography>
            <Typography variant="body2" color="text.secondary">
              Track sprint progress and team velocity
            </Typography>
          </Stack>
          <Button
            startIcon={<AddIcon />}
            variant="contained"
            onClick={() => setIsWizardOpen(true)}
            data-demo="start-sprint-btn"
          >
            Start New Sprint
          </Button>
        </Stack>

        {/* Sprint Statistics */}
        <Grid container spacing={2} data-demo="sprint-metrics">
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Stack spacing={1}>
                  <Typography variant="subtitle2" color="text.secondary">Average Velocity</Typography>
                  <Stack direction="row" alignItems="baseline" spacing={1}>
                    <Typography variant="h4">
                      {Math.round(
                        (project?.sprints || [])
                          .filter(s => s.velocity)
                          .reduce((sum, s) => sum + s.velocity, 0) / 
                        (project?.sprints || []).filter(s => s.velocity).length
                      ) || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">pts/sprint</Typography>
                  </Stack>
                  <Box sx={{ mt: 1 }}>
                    <LinearProgress 
                      variant="determinate" 
                      value={80} 
                      sx={{ height: 4, borderRadius: 2 }}
                    />
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Stack spacing={1}>
                  <Typography variant="subtitle2" color="text.secondary">Completion Rate</Typography>
                  <Stack direction="row" alignItems="baseline" spacing={1}>
                    <Typography variant="h4">
                      {Math.round(
                        (project?.sprints || [])
                          .filter(s => s.completionRate)
                          .reduce((sum, s) => sum + s.completionRate, 0) / 
                        (project?.sprints || []).filter(s => s.completionRate).length
                      ) || 0}%
                    </Typography>
                  </Stack>
                  <Box sx={{ mt: 1 }}>
                    <LinearProgress 
                      variant="determinate" 
                      value={75} 
                      sx={{ height: 4, borderRadius: 2 }}
                      color="success"
                    />
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Stack spacing={1}>
                  <Typography variant="subtitle2" color="text.secondary">Total Story Points</Typography>
                  <Stack direction="row" alignItems="baseline" spacing={1}>
                    <Typography variant="h4">
                      {(project?.sprints || []).reduce((sum, s) => sum + (s.storyPoints?.completed || 0), 0)}
                    </Typography>
                    <Typography variant="body2" color="success.main">
                      +{project.sprints[project.sprints.length - 1].storyPoints.completed} last sprint
                    </Typography>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Stack spacing={1}>
                  <Typography variant="subtitle2" color="text.secondary">Sprint Success Rate</Typography>
                  <Stack direction="row" alignItems="baseline" spacing={1}>
                    <Typography variant="h4">
                      {Math.round(
                        ((project?.sprints || [])
                          .filter(s => s.status === 'completed' && s.completionRate >= 80).length /
                        (project?.sprints || []).filter(s => s.status === 'completed').length) * 100
                      ) || 0}%
                    </Typography>
                  </Stack>
                  <Box sx={{ mt: 1 }}>
                    <LinearProgress 
                      variant="determinate" 
                      value={90} 
                      sx={{ height: 4, borderRadius: 2 }}
                      color="warning"
                    />
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Sprint Capacity & Team Availability */}
        <Grid container spacing={3} sx={{ mt: 1 }}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Sprint Capacity</Typography>
              <Stack spacing={2}>
                <Box>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2" color="text.secondary">Team Capacity</Typography>
                    <Typography variant="body2">
                      {project.sprints?.[project.sprints.length - 1]?.metrics?.actualHours || 0} / {project.sprints?.[project.sprints.length - 1]?.metrics?.teamCapacity || 0} hours
                    </Typography>
                  </Stack>
                  <LinearProgress 
                    variant="determinate" 
                    value={((project.sprints?.[project.sprints.length - 1]?.metrics?.actualHours || 0) / (project.sprints?.[project.sprints.length - 1]?.metrics?.teamCapacity || 1)) * 100}
                    sx={{ height: 8, borderRadius: 4, mt: 1 }}
                  />
                </Box>
                <Box>
                  <Typography variant="subtitle2" gutterBottom>Team Members Availability</Typography>
                  <Grid container spacing={1}>
                    {project.assignedTo.map((member) => (
                      <Grid item xs={6} key={member.id}>
                        <Paper variant="outlined" sx={{ p: 1 }}>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Avatar sx={{ width: 24, height: 24 }}>{member.name.charAt(0)}</Avatar>
                            <Box>
                              <Typography variant="body2">{member.name}</Typography>
                              <Typography variant="caption" color="text.secondary">{member.role}</Typography>
                            </Box>
                          </Stack>
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Stack>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Sprint Health</Typography>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="subtitle2" gutterBottom>Story Point Distribution</Typography>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Completed', value: project.sprints?.[project.sprints.length - 1]?.storyPoints?.completed || 0 },
                          { name: 'Remaining', value: (project.sprints?.[project.sprints.length - 1]?.storyPoints?.committed || 0) - (project.sprints?.[project.sprints.length - 1]?.storyPoints?.completed || 0) }
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        fill="#8884d8"
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell fill="#82ca9d" />
                        <Cell fill="#8884d8" />
                      </Pie>
                      <ChartTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
                <Box>
                  <Typography variant="subtitle2" gutterBottom>Sprint Metrics</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Paper variant="outlined" sx={{ p: 1 }}>
                        <Typography variant="caption" color="text.secondary">Bug Rate</Typography>
                        <Typography variant="h6">
                          {((project.sprints?.[project.sprints.length - 1]?.metrics?.bugs || 0) / (project.sprints?.[project.sprints.length - 1]?.metrics?.completedTasks || 1) * 100).toFixed(1)}%
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={6}>
                      <Paper variant="outlined" sx={{ p: 1 }}>
                        <Typography variant="caption" color="text.secondary">Completion Rate</Typography>
                        <Typography variant="h6">
                          {project.sprints?.[project.sprints.length - 1]?.completionRate || 0}%
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </Box>
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* Velocity Trend Chart */}
        <Paper sx={{ p: 3, mt: 3 }} data-demo="velocity-chart">
          <Typography variant="h6" gutterBottom>Velocity Trend</Typography>
          <Box sx={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={calculateVelocityTrend()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="sprint" />
                <YAxis />
                <ChartTooltip />
                <Legend />
                <Bar dataKey="committed" fill="#8884d8" name="Committed Points" />
                <Bar dataKey="completed" fill="#82ca9d" name="Completed Points" />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </Paper>
      </Box>

      <SprintPlanningWizard 
        open={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        project={project}
        onCreateSprint={handleCreateSprint}
      />
    </Box>
  );
};

export default SprintPlanning;
