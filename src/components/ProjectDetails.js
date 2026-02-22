import React from 'react';
import { useParams } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Grid, 
  Paper, 
  Chip, 
  LinearProgress,
  Stack,

  Tab,
  Tabs,
  Avatar,
  AvatarGroup,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Card,
  CardContent,
  Button,
  IconButton,
} from '@mui/material';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
} from '@mui/lab';
import {
  Warning,
  Error,
  CheckCircle,
  Schedule,

  Assignment as TaskIcon,
  BugReport as BugIcon,
  Group as TeamIcon,
  Timeline as TimelineIcon,
  Assessment,
  Assessment as RiskIcon,
  ViewKanban,
  ViewTimeline,
  DragIndicator,

  MoreVert,
  Add as AddIcon,
  Speed as SpeedIcon,
} from '@mui/icons-material';
import SprintPlanning from './SprintPlanning';
import projectsData from '../data/projects.json';

const ProjectDetails = () => {
  const { projectId } = useParams();
  const [activeTab, setActiveTab] = React.useState(0);

  const project = projectsData.projects.find(p => p.id === parseInt(projectId));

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


  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const renderOverview = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={8}>
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>Project Description</Typography>
          <Typography color="text.secondary" paragraph>
            {project?.description}
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <Chip label={`Priority: ${project?.priority}`} color="warning" />
            <Chip label={`Status: ${project?.status}`} icon={getStatusIcon(project?.status)} />
          </Stack>
        </Paper>

        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Progress</Typography>
          <Box sx={{ mb: 3 }}>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Overall Progress
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {project?.progress}%
              </Typography>
            </Stack>
            <LinearProgress 
              variant="determinate" 
              value={project?.progress || 0} 
              sx={{ height: 8, borderRadius: 5 }}
            />
          </Box>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography variant="body2" color="text.secondary">Start Date</Typography>
              <Typography variant="body1">{project?.startDate}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2" color="text.secondary">Deadline</Typography>
              <Typography variant="body1">{project?.deadline}</Typography>
            </Grid>
          </Grid>
        </Paper>
      </Grid>

      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>Team</Typography>
          <List>
            {project?.assignedTo.map((member) => (
              <ListItem key={member.id}>
                <ListItemIcon>
                  <Avatar>{member.name.charAt(0)}</Avatar>
                </ListItemIcon>
                <ListItemText 
                  primary={member.name}
                  secondary={member.role}
                />
              </ListItem>
            ))}
          </List>
        </Paper>

        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Project Metrics</Typography>
          <Stack spacing={2}>
            <Box>
              <Typography variant="body2" color="text.secondary">Budget Performance</Typography>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h6">{project?.budget}</Typography>
                <Chip 
                  label={`CPI: ${project?.metrics?.costPerformanceIndex.toFixed(2)}`}
                  color={project?.metrics?.costPerformanceIndex >= 1 ? "success" : "warning"}
                />
              </Stack>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">Schedule Performance</Typography>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="body1">Est. Completion: {project?.metrics?.estimatedCompletion}</Typography>
                <Chip 
                  label={`SPI: ${project?.metrics?.schedulePerformanceIndex.toFixed(2)}`}
                  color={project?.metrics?.schedulePerformanceIndex >= 1 ? "success" : "warning"}
                />
              </Stack>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">Team Velocity</Typography>
              <Stack direction="row" spacing={2} alignItems="center">
                <Typography variant="h6">{project?.metrics?.teamVelocity?.current} pts</Typography>
                <Typography variant="body2" color="text.secondary">
                  Trend: {project?.metrics?.teamVelocity?.trend}
                </Typography>
              </Stack>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">Quality Metrics</Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2">Code Quality</Typography>
                  <Typography variant="h6">{project?.metrics?.qualityMetrics?.codeQuality}%</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2">Test Coverage</Typography>
                  <Typography variant="h6">{project?.metrics?.qualityMetrics?.testCoverage}%</Typography>
                </Grid>
              </Grid>
            </Box>
          </Stack>
        </Paper>
      </Grid>
    </Grid>
  );

  const renderTasks = () => (
    <Grid container spacing={3}>
      {['not-started', 'in-progress', 'pending', 'completed'].map((status) => (
        <Grid item xs={12} md={6} lg={3} key={status}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ textTransform: 'capitalize' }}>
              {status.replace('-', ' ')}
            </Typography>
            <Stack spacing={2}>
              {(project?.tasks || [])
                .filter(task => task.status === status)
                .map(task => (
                  <Card key={task.id} variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle2">{task.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Assignee: {task.assignee}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Due: {task.dueDate}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
            </Stack>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );

  const renderTimeline = () => (
    <Paper sx={{ p: 3 }}>
      <Timeline>
        {(project?.updates || []).map((update) => (
          <TimelineItem key={update.id}>
            <TimelineSeparator>
              <TimelineDot color="primary" />
              <TimelineConnector />
            </TimelineSeparator>
            <TimelineContent>
              <Typography variant="subtitle2">{update.content}</Typography>
              <Typography variant="body2" color="text.secondary">
                by {update.author} on {update.date}
              </Typography>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </Paper>
  );

  const renderAgileBoard = () => (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h6">Sprint Board</Typography>
        <Button startIcon={<AddIcon />} variant="contained" size="small">
          Add Task
        </Button>
      </Stack>
      
      <Grid container spacing={2}>
        {['To Do', 'In Progress', 'Review', 'Done'].map((column) => (
          <Grid item xs={12} sm={6} md={3} key={column}>
            <Paper 
              sx={{ 
                p: 2,
                bgcolor: 'grey.50',
                height: '100%',
                minHeight: 400
              }}
            >
              <Stack spacing={2}>
                <Stack 
                  direction="row" 
                  justifyContent="space-between" 
                  alignItems="center"
                  sx={{ pb: 1, borderBottom: 1, borderColor: 'divider' }}
                >
                  <Typography variant="subtitle1" fontWeight="bold">
                    {column}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {(project?.epics || [])
                      .flatMap(epic => epic.userStories || [])
                      .flatMap(story => story.tasks || [])
                      .filter(task => {
                        switch(column) {
                          case 'To Do': return task.status === 'not-started';
                          case 'In Progress': return task.status === 'in-progress';
                          case 'Review': return task.status === 'pending';
                          case 'Done': return task.status === 'completed';
                          default: return false;
                        }
                      }).length
                    } tasks
                  </Typography>
                </Stack>

                <Stack spacing={1}>
                  {(project?.epics || []).map(epic => 
                    (epic.userStories || []).map(story =>
                      (story.tasks || [])
                        .filter(task => {
                          switch(column) {
                            case 'To Do': return task.status === 'not-started';
                            case 'In Progress': return task.status === 'in-progress';
                            case 'Review': return task.status === 'pending';
                            case 'Done': return task.status === 'completed';
                            default: return false;
                          }
                        })
                        .map(task => (
                          <Paper
                            key={task.id}
                            sx={{
                              p: 2,
                              cursor: 'pointer',
                              '&:hover': {
                                boxShadow: 2,
                                transform: 'translateY(-2px)'
                              }
                            }}
                          >
                            <Stack spacing={1}>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <DragIndicator 
                                  sx={{ 
                                    cursor: 'grab',
                                    color: 'text.secondary',
                                    fontSize: 20
                                  }} 
                                />
                                <Typography variant="body2">
                                  {task.name}
                                </Typography>
                              </Stack>
                              
                              <Stack 
                                direction="row" 
                                justifyContent="space-between"
                                alignItems="center"
                              >
                                <Chip
                                  size="small"
                                  label={task.priority}
                                  color={task.priority === 'high' ? 'error' : 'default'}
                                />
                                <Avatar
                                  sx={{ width: 24, height: 24, fontSize: '0.875rem' }}
                                >
                                  {task.assignee.charAt(0)}
                                </Avatar>
                              </Stack>

                              <Stack direction="row" spacing={1} alignItems="center">
                                <Typography variant="caption" color="text.secondary">
                                  {task.timeSpent}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  •
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {task.id}
                                </Typography>
                              </Stack>
                            </Stack>
                          </Paper>
                        ))
                    )
                  )}
                </Stack>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  const renderEpics = () => (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h6">Epics</Typography>
        <Button startIcon={<AddIcon />} variant="contained" size="small">
          New Epic
        </Button>
      </Stack>

      <Stack spacing={3}>
        {(project?.epics || []).map(epic => (
          <Paper key={epic.id} sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Stack direction="row" spacing={2} alignItems="center">
                  <Typography variant="h6" color="primary">
                    {epic.name}
                  </Typography>
                  <Chip 
                    size="small"
                    label={epic.status}
                    color={epic.status === 'completed' ? 'success' : 'primary'}
                  />
                </Stack>
                <IconButton size="small">
                  <MoreVert />
                </IconButton>
              </Stack>

              <Typography color="text.secondary">
                {epic.description}
              </Typography>

              <Box>
                <LinearProgress 
                  variant="determinate" 
                  value={epic.progress} 
                  sx={{ height: 6, borderRadius: 3 }}
                />
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                  Progress: {epic.progress}%
                </Typography>
              </Box>

              <Stack spacing={2}>
                {(epic.userStories || []).map(story => (
                  <Paper 
                    key={story.id} 
                    variant="outlined"
                    sx={{ p: 2 }}
                  >
                    <Stack spacing={2}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography variant="subtitle1">
                            {story.name}
                          </Typography>
                          <Chip 
                            size="small"
                            label={`${story.storyPoints} pts`}
                            color="primary"
                            variant="outlined"
                          />
                        </Stack>
                        <Chip 
                          size="small"
                          label={story.status}
                          color={story.status === 'completed' ? 'success' : 'default'}
                        />
                      </Stack>

                      <Typography variant="body2" color="text.secondary">
                        {story.description}
                      </Typography>

                      <Stack spacing={1}>
                        {(story.tasks || []).map(task => (
                          <Stack 
                            key={task.id}
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            sx={{ 
                              p: 1, 
                              borderRadius: 1,
                              bgcolor: 'grey.50'
                            }}
                          >
                            <Stack direction="row" spacing={1} alignItems="center">
                              {task.status === 'completed' ? 
                                <CheckCircle color="success" fontSize="small" /> :
                                <Schedule color="action" fontSize="small" />
                              }
                              <Typography variant="body2">
                                {task.name}
                              </Typography>
                            </Stack>
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Typography variant="caption" color="text.secondary">
                                {task.timeSpent}
                              </Typography>
                              <Avatar
                                sx={{ width: 24, height: 24, fontSize: '0.875rem' }}
                              >
                                {task.assignee.charAt(0)}
                              </Avatar>
                            </Stack>
                          </Stack>
                        ))}
                      </Stack>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Box>
  );

  const renderRisks = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Risks</Typography>
          <List>
            {(project?.risks || []).map((risk) => (
              <ListItem key={risk.id}>
                <ListItemIcon>
                  <RiskIcon color={risk.severity === 'high' ? 'error' : 'warning'} />
                </ListItemIcon>
                <ListItemText 
                  primary={risk.description}
                  secondary={`Mitigation: ${risk.mitigation}`}
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      </Grid>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Impediments</Typography>
          <List>
            {(project?.impediments || []).map((impediment) => (
              <ListItem key={impediment.id}>
                <ListItemIcon>
                  <BugIcon color="error" />
                </ListItemIcon>
                <ListItemText 
                  primary={impediment.description}
                  secondary={`Reported: ${impediment.reportedDate}`}
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      </Grid>
    </Grid>
  );

  if (!project) {
    const renderAgileBoard = () => (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h6">Sprint Board</Typography>
        <Button startIcon={<AddIcon />} variant="contained" size="small">
          Add Task
        </Button>
      </Stack>
      
      <Grid container spacing={2}>
        {['To Do', 'In Progress', 'Review', 'Done'].map((column) => (
          <Grid item xs={12} sm={6} md={3} key={column}>
            <Paper 
              sx={{ 
                p: 2,
                bgcolor: 'grey.50',
                height: '100%',
                minHeight: 400
              }}
            >
              <Stack spacing={2}>
                <Stack 
                  direction="row" 
                  justifyContent="space-between" 
                  alignItems="center"
                  sx={{ pb: 1, borderBottom: 1, borderColor: 'divider' }}
                >
                  <Typography variant="subtitle1" fontWeight="bold">
                    {column}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {project?.epics
                      .flatMap(epic => epic.userStories)
                      .flatMap(story => story.tasks)
                      .filter(task => {
                        switch(column) {
                          case 'To Do': return task.status === 'not-started';
                          case 'In Progress': return task.status === 'in-progress';
                          case 'Review': return task.status === 'pending';
                          case 'Done': return task.status === 'completed';
                          default: return false;
                        }
                      }).length
                    } tasks
                  </Typography>
                </Stack>

                <Stack spacing={1}>
                  {(project?.epics || []).map(epic => 
                    epic.userStories.map(story =>
                      story.tasks
                        .filter(task => {
                          switch(column) {
                            case 'To Do': return task.status === 'not-started';
                            case 'In Progress': return task.status === 'in-progress';
                            case 'Review': return task.status === 'pending';
                            case 'Done': return task.status === 'completed';
                            default: return false;
                          }
                        })
                        .map(task => (
                          <Paper
                            key={task.id}
                            sx={{
                              p: 2,
                              cursor: 'pointer',
                              '&:hover': {
                                boxShadow: 2,
                                transform: 'translateY(-2px)'
                              }
                            }}
                          >
                            <Stack spacing={1}>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <DragIndicator 
                                  sx={{ 
                                    cursor: 'grab',
                                    color: 'text.secondary',
                                    fontSize: 20
                                  }} 
                                />
                                <Typography variant="body2">
                                  {task.name}
                                </Typography>
                              </Stack>
                              
                              <Stack 
                                direction="row" 
                                justifyContent="space-between"
                                alignItems="center"
                              >
                                <Chip
                                  size="small"
                                  label={task.priority}
                                  color={task.priority === 'high' ? 'error' : 'default'}
                                />
                                <Avatar
                                  sx={{ width: 24, height: 24, fontSize: '0.875rem' }}
                                >
                                  {task.assignee.charAt(0)}
                                </Avatar>
                              </Stack>

                              <Stack direction="row" spacing={1} alignItems="center">
                                <Typography variant="caption" color="text.secondary">
                                  {task.timeSpent}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  •
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {task.id}
                                </Typography>
                              </Stack>
                            </Stack>
                          </Paper>
                        ))
                    )
                  )}
                </Stack>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  const renderEpics = () => (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h6">Epics</Typography>
        <Button startIcon={<AddIcon />} variant="contained" size="small">
          New Epic
        </Button>
      </Stack>

      <Stack spacing={3}>
        {project?.epics.map(epic => (
          <Paper key={epic.id} sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Stack direction="row" spacing={2} alignItems="center">
                  <Typography variant="h6" color="primary">
                    {epic.name}
                  </Typography>
                  <Chip 
                    size="small"
                    label={epic.status}
                    color={epic.status === 'completed' ? 'success' : 'primary'}
                  />
                </Stack>
                <IconButton size="small">
                  <MoreVert />
                </IconButton>
              </Stack>

              <Typography color="text.secondary">
                {epic.description}
              </Typography>

              <Box>
                <LinearProgress 
                  variant="determinate" 
                  value={epic.progress} 
                  sx={{ height: 6, borderRadius: 3 }}
                />
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                  Progress: {epic.progress}%
                </Typography>
              </Box>

              <Stack spacing={2}>
                {epic.userStories.map(story => (
                  <Paper 
                    key={story.id} 
                    variant="outlined"
                    sx={{ p: 2 }}
                  >
                    <Stack spacing={2}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography variant="subtitle1">
                            {story.name}
                          </Typography>
                          <Chip 
                            size="small"
                            label={`${story.storyPoints} pts`}
                            color="primary"
                            variant="outlined"
                          />
                        </Stack>
                        <Chip 
                          size="small"
                          label={story.status}
                          color={story.status === 'completed' ? 'success' : 'default'}
                        />
                      </Stack>

                      <Typography variant="body2" color="text.secondary">
                        {story.description}
                      </Typography>

                      <Stack spacing={1}>
                        {story.tasks.map(task => (
                          <Stack 
                            key={task.id}
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            sx={{ 
                              p: 1, 
                              borderRadius: 1,
                              bgcolor: 'grey.50'
                            }}
                          >
                            <Stack direction="row" spacing={1} alignItems="center">
                              {task.status === 'completed' ? 
                                <CheckCircle color="success" fontSize="small" /> :
                                <Schedule color="action" fontSize="small" />
                              }
                              <Typography variant="body2">
                                {task.name}
                              </Typography>
                            </Stack>
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Typography variant="caption" color="text.secondary">
                                {task.timeSpent}
                              </Typography>
                              <Avatar
                                sx={{ width: 24, height: 24, fontSize: '0.875rem' }}
                              >
                                {task.assignee.charAt(0)}
                              </Avatar>
                            </Stack>
                          </Stack>
                        ))}
                      </Stack>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Box>
  );

  return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h4">Project not found</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }} data-demo="project-details-page">
      {/* Project Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" gutterBottom>
            {project.name}
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <TeamIcon color="action" />
            <Typography color="text.secondary">
              {project.team}
            </Typography>
          </Stack>
        </Box>
        <AvatarGroup max={3}>
          {project.assignedTo.map((member) => (
            <Avatar key={member.id}>{member.name.charAt(0)}</Avatar>
          ))}
        </AvatarGroup>
      </Stack>

      {/* Navigation Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} data-demo="project-details-tabs">
          <Tab icon={<Assessment fontSize="small" />} label="Overview" data-demo="tab-overview" />
          <Tab icon={<TaskIcon />} label="Tasks" />
          <Tab icon={<TimelineIcon />} label="Timeline" />
          <Tab icon={<RiskIcon />} label="Risks & Issues" />
          <Tab icon={<ViewKanban />} label="Agile Board" data-demo="tab-agile-board" />
          <Tab icon={<ViewTimeline />} label="Epics" data-demo="tab-epics" />
          <Tab icon={<SpeedIcon />} label="Sprint Planning" data-demo="tab-sprint-planning" />
        </Tabs>
      </Box>

      {/* Tab Content */}
      <Box sx={{ mt: 3 }}>
        {activeTab === 0 && renderOverview()}
        {activeTab === 1 && renderTasks()}
        {activeTab === 2 && renderTimeline()}
        {activeTab === 3 && renderRisks()}
        {activeTab === 4 && renderAgileBoard()}
        {activeTab === 5 && renderEpics()}
        {activeTab === 6 && <SprintPlanning project={project} />}
      </Box>
    </Box>
  );
};

export default ProjectDetails;
