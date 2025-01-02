import React from 'react';
import { Box, Typography, Grid, Paper, Chip, LinearProgress } from '@mui/material';
import { Warning, Error, CheckCircle } from '@mui/icons-material';

const projectsData = [
  {
    id: 1,
    name: "User Authentication System",
    description: "Implementing secure user authentication and authorization",
    status: "on-track",
    progress: 75,
    team: "Backend Team",
    deadline: "2024-03-30"
  },
  {
    id: 2,
    name: "Payment Gateway Integration",
    description: "Integration with multiple payment providers",
    status: "at-risk",
    progress: 45,
    team: "Frontend Team",
    deadline: "2024-04-15"
  },
  {
    id: 3,
    name: "Data Migration Tool",
    description: "Tool for seamless data migration between systems",
    status: "blocked",
    progress: 90,
    team: "DevOps Team",
    deadline: "2024-03-20"
  }
  // ... more projects can be added here
];

const getStatusIcon = (status) => {
  switch (status) {
    case 'on-track':
      return <CheckCircle sx={{ color: 'success.main' }} />;
    case 'at-risk':
      return <Warning sx={{ color: 'warning.main' }} />;
    case 'blocked':
      return <Error sx={{ color: 'error.main' }} />;
    default:
      return null;
  }
};

const ProjectsPage = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Active Projects
      </Typography>
      <Grid container spacing={3}>
        {projectsData.map((project) => (
          <Grid item xs={12} md={6} lg={4} key={project.id}>
            <Paper sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>
                  {project.name}
                </Typography>
                {getStatusIcon(project.status)}
              </Box>
              <Typography color="text.secondary" paragraph>
                {project.description}
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" gutterBottom>
                  Progress
                </Typography>
                <LinearProgress 
                  variant="determinate" 
                  value={project.progress} 
                  sx={{ height: 8, borderRadius: 5 }}
                />
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Chip label={project.team} size="small" />
                <Typography variant="body2" color="text.secondary">
                  Due: {project.deadline}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProjectsPage;
