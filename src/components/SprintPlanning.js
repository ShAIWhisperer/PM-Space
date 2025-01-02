import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Stack,
  Button,
  Chip,
  LinearProgress,
  Grid,
  Card,
  CardContent,
  IconButton,
} from '@mui/material';
import {
  Add as AddIcon,
  PlayArrow as StartIcon,
  Stop as EndIcon,
  Timeline as TimelineIcon,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const SprintPlanning = ({ project }) => {
  if (!project) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6">No project data available</Typography>
      </Box>
    );
  }

  // Calculate burndown data
  const calculateBurndownData = (sprint) => {
    const totalPoints = (project?.epics || [])
      .flatMap(epic => epic.userStories || [])
      .filter(story => sprint.tasks.includes(story.id))
      .reduce((sum, story) => sum + (story.storyPoints || 0), 0);

    const completedPoints = (project?.epics || [])
      .flatMap(epic => epic.userStories || [])
      .filter(story => sprint.tasks.includes(story.id) && story.status === 'completed')
      .reduce((sum, story) => sum + (story.storyPoints || 0), 0);

    const idealBurndown = [];
    const actualBurndown = [];
    const days = (new Date(sprint.endDate) - new Date(sprint.startDate)) / (1000 * 60 * 60 * 24);
    
    for (let i = 0; i <= days; i++) {
      const date = new Date(sprint.startDate);
      date.setDate(date.getDate() + i);
      
      idealBurndown.push({
        date: date.toISOString().split('T')[0],
        points: totalPoints - (totalPoints / days) * i
      });
      
      actualBurndown.push({
        date: date.toISOString().split('T')[0],
        points: totalPoints - (completedPoints / days) * i
      });
    }

    return idealBurndown.map((ideal, index) => ({
      date: ideal.date,
      ideal: Math.round(ideal.points * 10) / 10,
      actual: Math.round(actualBurndown[index].points * 10) / 10
    }));
  };

  // Calculate sprint completion percentage
  const calculateSprintCompletion = (sprint) => {
    const totalTasks = sprint.tasks.length;
    const completedTasks = (project?.epics || [])
      .flatMap(epic => epic.userStories || [])
      .flatMap(story => story.tasks || [])
      .filter(task => sprint.tasks.includes(task.id) && task.status === 'completed')
      .length;

    return totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  };

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h6">Sprint Planning</Typography>
        <Button startIcon={<AddIcon />} variant="contained" size="small">
          Start New Sprint
        </Button>
      </Stack>

      {(project?.sprints || []).map((sprint) => (
        <Paper key={sprint.id} sx={{ p: 3, mb: 3 }}>
          <Stack spacing={3}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Stack direction="row" spacing={2} alignItems="center">
                <Typography variant="h6">{sprint.name}</Typography>
                <Chip 
                  label={new Date() > new Date(sprint.endDate) ? 'Completed' : 'Active'} 
                  color={new Date() > new Date(sprint.endDate) ? 'success' : 'primary'}
                />
              </Stack>
              <Stack direction="row" spacing={1}>
                <IconButton size="small" color="primary">
                  <StartIcon />
                </IconButton>
                <IconButton size="small" color="error">
                  <EndIcon />
                </IconButton>
              </Stack>
            </Stack>

            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="subtitle2" gutterBottom>Sprint Duration</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {new Date(sprint.startDate).toLocaleDateString()} - {new Date(sprint.endDate).toLocaleDateString()}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="subtitle2" gutterBottom>Story Points</Typography>
                    <Typography variant="h6">
                      {(project?.epics || [])
                        .flatMap(epic => epic.userStories || [])
                        .filter(story => sprint.tasks.includes(story.id))
                        .reduce((sum, story) => sum + (story.storyPoints || 0), 0)}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="subtitle2" gutterBottom>Completion</Typography>
                    <LinearProgress 
                      variant="determinate" 
                      value={calculateSprintCompletion(sprint)} 
                      sx={{ height: 8, borderRadius: 4 }}
                    />
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Box sx={{ height: 300 }}>
              <Typography variant="subtitle2" gutterBottom>Burndown Chart</Typography>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={calculateBurndownData(sprint)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="ideal" 
                    stroke="#8884d8" 
                    name="Ideal Burndown"
                    strokeDasharray="5 5"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    stroke="#82ca9d" 
                    name="Actual Burndown"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Stack>
        </Paper>
      ))}
    </Box>
  );
};

export default SprintPlanning;
