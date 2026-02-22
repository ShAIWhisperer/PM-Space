import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Paper, 
  Chip, 
  LinearProgress, 
  TextField, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel, 
  Stack, 
  IconButton, 
  Tooltip, 
  Divider, 
  Button 
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { 
  Warning, 
  Error, 
  CheckCircle, 
  Schedule,

  Sort as SortIcon,
  Group as GroupIcon,
  DateRange as DateRangeIcon,
  Assignment as AssignmentIcon,
  Add as AddIcon
} from '@mui/icons-material';

import projectsData from '../data/projects.json';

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

const getPriorityColor = (priority) => {
  switch (priority) {
    case 'critical':
      return 'error';
    case 'high':
      return 'warning';
    case 'medium':
      return 'info';
    default:
      return 'default';
  }
};

const ProjectsPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [teamFilter, setTeamFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('deadline');
  const [sortOrder, setSortOrder] = useState('asc');

  // Get unique values for filters
  const teams = [...new Set(projectsData.projects.map(project => project.team))];
  const statuses = [...new Set(projectsData.projects.map(project => project.status))];
  const priorities = [...new Set(projectsData.projects.map(project => project.priority))];

  // Filter and sort projects
  const filteredProjects = projectsData.projects
    .filter(project => {
      const matchesSearch = 
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (project.tags || []).some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
      const matchesTeam = teamFilter === 'all' || project.team === teamFilter;
      const matchesPriority = priorityFilter === 'all' || project.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesTeam && matchesPriority;
    })
    .sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'deadline':
          comparison = new Date(a.deadline) - new Date(b.deadline);
          break;
        case 'progress':
          comparison = a.progress - b.progress;
          break;
        case 'priority':
          const priorityOrder = { critical: 3, high: 2, medium: 1, low: 0 };
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
        default:
          comparison = 0;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <Box sx={{ p: 3 }} data-demo="projects-page">
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h4">
          Active Projects ({filteredProjects.length})
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          color="primary"
        >
          New Project
        </Button>
      </Stack>

      {/* Filters and Search */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 4 }} data-demo="projects-filters">
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ minWidth: 200 }}
          data-demo="projects-search"
        />
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter}
            label="Status"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="all">All Statuses</MenuItem>
            {statuses.map(status => (
              <MenuItem key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Team</InputLabel>
          <Select
            value={teamFilter}
            label="Team"
            onChange={(e) => setTeamFilter(e.target.value)}
          >
            <MenuItem value="all">All Teams</MenuItem>
            {teams.map(team => (
              <MenuItem key={team} value={team}>{team}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Priority</InputLabel>
          <Select
            value={priorityFilter}
            label="Priority"
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <MenuItem value="all">All Priorities</MenuItem>
            {priorities.map(priority => (
              <MenuItem key={priority} value={priority}>
                {priority.charAt(0).toUpperCase() + priority.slice(1)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Sort By</InputLabel>
          <Select
            value={sortBy}
            label="Sort By"
            onChange={(e) => setSortBy(e.target.value)}
          >
            <MenuItem value="name">Name</MenuItem>
            <MenuItem value="deadline">Deadline</MenuItem>
            <MenuItem value="progress">Progress</MenuItem>
            <MenuItem value="priority">Priority</MenuItem>
          </Select>
        </FormControl>
        <Tooltip title={`Sort ${sortOrder === 'asc' ? 'Descending' : 'Ascending'}`}>
          <IconButton onClick={toggleSortOrder}>
            <SortIcon />
          </IconButton>
        </Tooltip>
      </Stack>

      {/* Projects Grid */}
      <Grid container spacing={3}>
        {filteredProjects.map((project, index) => (
          <Grid item xs={12} md={6} key={project.id}>
            <Paper
              onClick={() => navigate(`/projects/${project.id}`)}
              {...(index === 0 ? { 'data-demo': 'project-card-first' } : {})}
              sx={{
                p: 3,
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4
                }
              }}
            >
              <Stack spacing={2}>
                {/* Header */}
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ color: 'primary.main' }}>
                    {project.name}
                  </Typography>
                  {getStatusIcon(project.status)}
                </Stack>

                {/* Description */}
                <Typography color="text.secondary">
                  {project.description}
                </Typography>

                {/* Progress */}
                <Box>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      Progress
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {project.progress}%
                    </Typography>
                  </Stack>
                  <LinearProgress 
                    variant="determinate" 
                    value={project.progress} 
                    sx={{ 
                      height: 8, 
                      borderRadius: 5,
                      backgroundColor: project.status === 'blocked' ? 'error.light' : 
                                     project.status === 'at-risk' ? 'warning.light' : 'default'
                    }} 
                  />
                </Box>

                <Divider />

                {/* Project Details */}
                <Stack spacing={1}>
                  {/* Team & Priority */}
                  <Stack direction="row" spacing={1}>
                    <Chip 
                      icon={<GroupIcon />}
                      label={project.team} 
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                    <Chip 
                      label={project.priority}
                      size="small"
                      color={getPriorityColor(project.priority)}
                    />
                  </Stack>

                  {/* Deadline */}
                  <Stack direction="row" spacing={1} alignItems="center">
                    <DateRangeIcon color="action" fontSize="small" />
                    <Typography variant="body2" color="text.secondary">
                      Due: {new Date(project.deadline).toLocaleDateString()}
                    </Typography>
                  </Stack>

                  {/* Assigned Team Members */}
                  <Stack direction="row" spacing={1} alignItems="center">
                    <AssignmentIcon color="action" fontSize="small" />
                    <Typography variant="body2" color="text.secondary">
                      Assigned to: {project.assignedTo.map(member => member.name).join(', ')}
                    </Typography>
                  </Stack>
                </Stack>

                {/* Tags */}
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {project.tags && project.tags.map((tag, index) => (
                    <Chip 
                      key={index}
                      label={tag}
                      size="small"
                      variant="outlined"
                      sx={{ mt: 1 }}
                    />
                  ))}
                </Stack>

                {/* Milestones */}
                <Box>
                  <Typography variant="subtitle2" gutterBottom>
                    Milestones
                  </Typography>
                  <Stack spacing={1}>
                    {project.milestones.map((milestone, index) => (
                      <Stack 
                        key={index}
                        direction="row" 
                        spacing={1} 
                        alignItems="center"
                      >
                        <Chip
                          size="small"
                          icon={milestone.completed ? <CheckCircle /> : <Schedule />}
                          label={milestone.name}
                          color={milestone.completed ? "success" : "default"}
                          variant="outlined"
                        />
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProjectsPage;
