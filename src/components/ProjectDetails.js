import React from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Paper, 
  Chip, 
  LinearProgress,
  Stack,
  Divider,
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
  Flag as FlagIcon,
  Assignment as TaskIcon,
  BugReport as BugIcon,
  Group as TeamIcon,
  Timeline as TimelineIcon,
  Assessment,
  Assessment as RiskIcon,
  Done as DoneIcon,
} from '@mui/icons-material';

const ProjectDetails = ({ projectId }) => {
  const [activeTab, setActiveTab] = React.useState(0);

  // Mock data - In real app, this would come from props or API
  const project = {
    id: 1,
    name: "User Authentication System",
    description: "Implementing secure user authentication and authorization system with OAuth2 integration and multi-factor authentication support.",
    status: "on-track",
    progress: 75,
    team: "Backend Team",
    deadline: "2024-03-30",
    priority: "high",
    startDate: "2024-01-15",
    budget: "$50,000",
    assignedTo: [
      { id: 1, name: "Sarah Johnson", role: "Lead Developer", avatar: null },
      { id: 2, name: "Michael Chen", role: "Security Specialist", avatar: null },
      { id: 3, name: "Emily Davis", role: "QA Engineer", avatar: null }
    ],
    tasks: [
      { id: 1, name: "Design Authentication Flow", status: "completed", assignee: "Sarah Johnson", dueDate: "2024-02-01" },
      { id: 2, name: "Implement OAuth2", status: "in-progress", assignee: "Michael Chen", dueDate: "2024-02-15" },
      { id: 3, name: "Set up 2FA", status: "pending", assignee: "Sarah Johnson", dueDate: "2024-03-01" },
      { id: 4, name: "Security Testing", status: "not-started", assignee: "Emily Davis", dueDate: "2024-03-15" }
    ],
    milestones: [
      { id: 1, name: "Requirements Analysis", completed: true, date: "2024-01-20" },
      { id: 2, name: "API Design", completed: true, date: "2024-02-05" },
      { id: 3, name: "Implementation", completed: false, date: "2024-03-15" },
      { id: 4, name: "Testing", completed: false, date: "2024-03-25" }
    ],
    risks: [
      { id: 1, description: "Security vulnerabilities in third-party libraries", severity: "high", mitigation: "Regular security audits and dependency updates" },
      { id: 2, description: "Performance impact on existing systems", severity: "medium", mitigation: "Load testing and optimization" }
    ],
    dependencies: [
      { id: 1, name: "Backend API", status: "available" },
      { id: 2, name: "Identity Provider", status: "pending" }
    ],
    impediments: [
      { id: 1, description: "Awaiting security clearance for cloud deployment", status: "active", reportedDate: "2024-02-10" }
    ],
    updates: [
      { id: 1, date: "2024-02-20", content: "Security audit completed successfully", author: "Michael Chen" },
      { id: 2, date: "2024-02-18", content: "OAuth2 integration 75% complete", author: "Sarah Johnson" }
    ]
  };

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

  const getTaskStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'in-progress':
        return 'primary';
      case 'pending':
        return 'warning';
      default:
        return 'default';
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
            {project.description}
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <Chip label={`Priority: ${project.priority}`} color="warning" />
            <Chip label={`Status: ${project.status}`} icon={getStatusIcon(project.status)} />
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
                {project.progress}%
              </Typography>
            </Stack>
            <LinearProgress 
              variant="determinate" 
              value={project.progress} 
              sx={{ height: 8, borderRadius: 5 }}
            />
          </Box>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Typography variant="body2" color="text.secondary">Start Date</Typography>
              <Typography variant="body1">{project.startDate}</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2" color="text.secondary">Deadline</Typography>
              <Typography variant="body1">{project.deadline}</Typography>
            </Grid>
          </Grid>
        </Paper>
      </Grid>

      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>Team</Typography>
          <List>
            {project.assignedTo.map((member) => (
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
          <Typography variant="h6" gutterBottom>Quick Stats</Typography>
          <Stack spacing={2}>
            <Box>
              <Typography variant="body2" color="text.secondary">Budget</Typography>
              <Typography variant="h6">{project.budget}</Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">Tasks</Typography>
              <Typography variant="h6">
                {project.tasks.filter(t => t.status === 'completed').length} / {project.tasks.length}
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">Active Risks</Typography>
              <Typography variant="h6">{project.risks.length}</Typography>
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
              {project.tasks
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
        {project.updates.map((update) => (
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

  const renderRisks = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>Risks</Typography>
          <List>
            {project.risks.map((risk) => (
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
            {project.impediments.map((impediment) => (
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

  return (
    <Box sx={{ p: 3 }}>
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
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab icon={<Assessment fontSize="small" />} label="Overview" />
          <Tab icon={<TaskIcon />} label="Tasks" />
          <Tab icon={<TimelineIcon />} label="Timeline" />
          <Tab icon={<RiskIcon />} label="Risks & Issues" />
        </Tabs>
      </Box>

      {/* Tab Content */}
      <Box sx={{ mt: 3 }}>
        {activeTab === 0 && renderOverview()}
        {activeTab === 1 && renderTasks()}
        {activeTab === 2 && renderTimeline()}
        {activeTab === 3 && renderRisks()}
      </Box>
    </Box>
  );
};

export default ProjectDetails;
