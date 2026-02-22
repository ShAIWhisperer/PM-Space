import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  Card,
  CardContent,
  CardActionArea,
  Typography,
  Stack,
  Chip,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Folder as FolderIcon,
  Speed as SprintIcon,
} from '@mui/icons-material';

const DEMO_FLOWS = [
  {
    id: 'quickTour',
    title: 'Quick Tour',
    description:
      'A quick overview of the dashboard, key metrics, charts, recent updates, and navigation links.',
    steps: 7,
    icon: <DashboardIcon sx={{ fontSize: 40, color: '#1976d2' }} />,
    duration: '~2 min',
  },
  {
    id: 'projectExplorer',
    title: 'Project Explorer',
    description:
      'Browse projects, search and filter, open a project card, and explore detail tabs including Agile Board and Epics.',
    steps: 8,
    icon: <FolderIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
    duration: '~3 min',
  },
  {
    id: 'sprintPlanning',
    title: 'Sprint Planning',
    description:
      'Navigate to sprint planning, review metrics and velocity charts, then walk through the 4-step sprint creation wizard.',
    steps: 9,
    icon: <SprintIcon sx={{ fontSize: 40, color: '#ed6c02' }} />,
    duration: '~3 min',
  },
];

export default function DemoSelector({ open, onClose, onSelectFlow }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      sx={{ '& .MuiDialog-paper': { zIndex: 200 } }}
      slotProps={{ backdrop: { sx: { zIndex: 199 } } }}
    >
      <DialogTitle>
        <Typography variant="h5" fontWeight="bold">
          Interactive Walkthrough
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Choose a guided demo to explore the dashboard's features
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 0.5 }}>
          {DEMO_FLOWS.map((flow) => (
            <Grid item xs={12} md={4} key={flow.id}>
              <Card
                variant="outlined"
                sx={{
                  height: '100%',
                  transition: 'box-shadow 0.2s, transform 0.2s',
                  '&:hover': { boxShadow: 4, transform: 'translateY(-2px)' },
                }}
              >
                <CardActionArea
                  onClick={() => onSelectFlow(flow.id)}
                  sx={{ height: '100%', p: 0 }}
                >
                  <CardContent>
                    <Stack spacing={2} alignItems="center" textAlign="center">
                      {flow.icon}
                      <Typography variant="h6">{flow.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {flow.description}
                      </Typography>
                      <Stack direction="row" spacing={1}>
                        <Chip label={`${flow.steps} steps`} size="small" />
                        <Chip label={flow.duration} size="small" variant="outlined" />
                      </Stack>
                    </Stack>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
      </DialogActions>
    </Dialog>
  );
}
