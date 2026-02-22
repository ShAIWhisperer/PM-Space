import React, { useState } from 'react';
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  TextField,
  Stack,
  Paper,
  Grid,
  Chip,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Group as TeamIcon,
} from '@mui/icons-material';

const steps = ['Sprint Details', 'Team Capacity', 'Story Selection', 'Review & Confirm'];

const SprintPlanningWizard = ({ open, onClose, project, onCreateSprint }) => {
  const [activeStep, setActiveStep] = React.useState(0);
  const [sprintData, setSprintData] = useState({
    name: '',
    goal: '',
    startDate: '',
    endDate: '',
    teamCapacity: project?.assignedTo.map(member => ({
      member,
      availableHours: 32, // Default 32 hours per week
      allocation: 100,
    })),
    selectedStories: [],
    estimatedVelocity: 0,
  });

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleCreate = () => {
    onCreateSprint(sprintData);
    onClose();
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Stack spacing={3}>
            <TextField
              fullWidth
              label="Sprint Name"
              value={sprintData.name}
              onChange={(e) => setSprintData({ ...sprintData, name: e.target.value })}
              data-demo="wizard-sprint-name"
            />
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Sprint Goal"
              value={sprintData.goal}
              onChange={(e) => setSprintData({ ...sprintData, goal: e.target.value })}
            />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Start Date"
                  value={sprintData.startDate}
                  onChange={(e) => setSprintData({ ...sprintData, startDate: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="End Date"
                  value={sprintData.endDate}
                  onChange={(e) => setSprintData({ ...sprintData, endDate: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
            </Grid>
          </Stack>
        );

      case 1:
        return (
          <Stack spacing={3}>
            <Typography variant="subtitle1">Team Capacity Planning</Typography>
            {sprintData.teamCapacity.map((member, index) => (
              <Paper key={member.member.id} sx={{ p: 2 }}>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={4}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <TeamIcon color="action" />
                      <Typography>{member.member.name}</Typography>
                    </Stack>
                  </Grid>
                  <Grid item xs={4}>
                    <TextField
                      label="Available Hours"
                      type="number"
                      value={member.availableHours}
                      onChange={(e) => {
                        const newCapacity = [...sprintData.teamCapacity];
                        newCapacity[index].availableHours = parseInt(e.target.value);
                        setSprintData({ ...sprintData, teamCapacity: newCapacity });
                      }}
                    />
                  </Grid>
                  <Grid item xs={4}>
                    <TextField
                      label="Allocation %"
                      type="number"
                      value={member.allocation}
                      onChange={(e) => {
                        const newCapacity = [...sprintData.teamCapacity];
                        newCapacity[index].allocation = parseInt(e.target.value);
                        setSprintData({ ...sprintData, teamCapacity: newCapacity });
                      }}
                    />
                  </Grid>
                </Grid>
              </Paper>
            ))}
            <Card>
              <CardContent>
                <Typography variant="subtitle2" color="text.secondary">
                  Total Sprint Capacity
                </Typography>
                <Typography variant="h4">
                  {sprintData.teamCapacity.reduce(
                    (total, member) => total + (member.availableHours * member.allocation / 100),
                    0
                  )} hours
                </Typography>
              </CardContent>
            </Card>
          </Stack>
        );

      case 2:
        return (
          <Stack spacing={3}>
            <Typography variant="subtitle1">Select User Stories</Typography>
            {project?.epics.map(epic => (
              <Paper key={epic.id} sx={{ p: 2 }}>
                <Typography variant="subtitle2" color="primary" gutterBottom>
                  {epic.name}
                </Typography>
                <Stack spacing={2}>
                  {epic.userStories
                    .filter(story => story.status !== 'completed')
                    .map(story => (
                      <Card
                        key={story.id}
                        variant="outlined"
                        sx={{
                          cursor: 'pointer',
                          bgcolor: sprintData.selectedStories.includes(story.id) ? 'action.selected' : 'background.paper'
                        }}
                        onClick={() => {
                          const selected = sprintData.selectedStories.includes(story.id)
                            ? sprintData.selectedStories.filter(id => id !== story.id)
                            : [...sprintData.selectedStories, story.id];
                          setSprintData({ ...sprintData, selectedStories: selected });
                        }}
                      >
                        <CardContent>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography>{story.name}</Typography>
                            <Chip label={`${story.storyPoints} pts`} size="small" />
                          </Stack>
                        </CardContent>
                      </Card>
                    ))}
                </Stack>
              </Paper>
            ))}
            <Card>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography>Selected Story Points</Typography>
                  <Typography variant="h6">
                    {project?.epics
                      .flatMap(epic => epic.userStories)
                      .filter(story => sprintData.selectedStories.includes(story.id))
                      .reduce((sum, story) => sum + story.storyPoints, 0)} pts
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        );

      case 3:
        return (
          <Stack spacing={3}>
            <Typography variant="h6" gutterBottom>Sprint Summary</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Stack spacing={2}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Sprint Details
                      </Typography>
                      <Stack spacing={1}>
                        <Typography><strong>Name:</strong> {sprintData.name}</Typography>
                        <Typography><strong>Goal:</strong> {sprintData.goal}</Typography>
                        <Typography>
                          <strong>Duration:</strong> {sprintData.startDate} to {sprintData.endDate}
                        </Typography>
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Stack spacing={2}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Capacity & Scope
                      </Typography>
                      <Stack spacing={1}>
                        <Typography>
                          <strong>Team Capacity:</strong> {' '}
                          {sprintData.teamCapacity.reduce(
                            (total, member) => total + (member.availableHours * member.allocation / 100),
                            0
                          )} hours
                        </Typography>
                        <Typography>
                          <strong>Story Points:</strong> {' '}
                          {project?.epics
                            .flatMap(epic => epic.userStories)
                            .filter(story => sprintData.selectedStories.includes(story.id))
                            .reduce((sum, story) => sum + story.storyPoints, 0)} pts
                        </Typography>
                        <Typography>
                          <strong>Stories:</strong> {sprintData.selectedStories.length}
                        </Typography>
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Stack>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth data-demo="wizard-dialog">
      <DialogTitle>Create New Sprint</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          <Stepper activeStep={activeStep} data-demo="wizard-stepper">
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
          <Box sx={{ mt: 4 }} data-demo="wizard-content">
            {renderStepContent(activeStep)}
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button disabled={activeStep === 0} onClick={handleBack} data-demo="wizard-back-btn">
          Back
        </Button>
        {activeStep === steps.length - 1 ? (
          <Button variant="contained" onClick={handleCreate} data-demo="wizard-create-btn">
            Create Sprint
          </Button>
        ) : (
          <Button variant="contained" onClick={handleNext} data-demo="wizard-next-btn">
            Next
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default SprintPlanningWizard;
