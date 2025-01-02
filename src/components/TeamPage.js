import React from 'react';
import { Box, Typography, Grid, Paper, Avatar, Chip } from '@mui/material';
import employeesData from '../data/company_employees.json';

const TeamPage = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Team Members
      </Typography>
      <Grid container spacing={3}>
        {employeesData.employees.map((employee) => (
          <Grid item xs={12} sm={6} md={4} key={employee.id}>
            <Paper sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ mr: 2 }}>
                  {employee.name.split(' ').map(n => n[0]).join('')}
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    {employee.name}
                  </Typography>
                  <Typography color="text.secondary" variant="body2">
                    {employee.role}
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ mt: 2 }}>
                <Chip 
                  label={employee.team} 
                  size="small" 
                  sx={{ mb: 1, mr: 1 }} 
                />
                <Typography variant="body2" color="text.secondary">
                  {employee.email}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Joined: {new Date(employee.joinDate).toLocaleDateString()}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default TeamPage;
