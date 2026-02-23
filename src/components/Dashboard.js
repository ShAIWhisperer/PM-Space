import React, { useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { CheckCircle2, AlertCircle, Clock, Users, Briefcase, Target, AlertTriangle, Link, XCircle } from 'lucide-react';

function Dashboard() {
  const projectData = {
    activeProjects: 12,
    completedProjects: 8,
    upcomingDeadlines: 5,
    teamMembers: 24
  };

  const projectStatus = [
    { name: 'On Track', value: 45 },
    { name: 'At Risk', value: 30 },
    { name: 'Delayed', value: 25 }
  ];

  const resourceAllocation = [
    { category: 'Frontend Development', allocated: 85, team: 'React Team' },
    { category: 'Backend Development', allocated: 75, team: 'Node.js Team' },
    { category: 'UI/UX Design', allocated: 65, team: 'Design Team' },
    { category: 'QA & Testing', allocated: 45, team: 'QA Team' },
    { category: 'DevOps', allocated: 55, team: 'Infrastructure Team' },
    { category: 'Documentation', allocated: 35, team: 'Technical Writers' }
  ];

  const activeProjects = [
    {
      name: 'E-Commerce Platform Redesign',
      progress: 75,
      status: 'on-track',
      risks: ['Third-party API integration delays', 'Performance optimization needed'],
      dependencies: ['Payment Gateway Integration', 'Inventory Management System'],
      team: 'React Team'
    },
    {
      name: 'Mobile App Development',
      progress: 45,
      status: 'at-risk',
      risks: ['Resource constraints', 'Technical debt accumulation'],
      dependencies: ['Backend API completion', 'Design System'],
      team: 'Mobile Dev Team'
    },
    {
      name: 'Cloud Migration',
      progress: 60,
      status: 'delayed',
      risks: ['Data security concerns', 'Legacy system compatibility'],
      dependencies: ['Security Audit', 'Network Infrastructure'],
      team: 'Infrastructure Team'
    }
  ];

  const COLORS = ['#4ecdc4', '#ffbe0b', '#ff6b6b'];
  const STATUS_ICONS = {
    'on-track': <CheckCircle2 className="status-icon success" />,
    'at-risk': <AlertTriangle className="status-icon warning" />,
    'delayed': <XCircle className="status-icon danger" />
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Project Management Dashboard</h1>
        <div className="quick-stats">
          <div className="stat-card">
            <Briefcase size={24} />
            <div>
              <h3>Active Projects</h3>
              <p>{projectData.activeProjects}</p>
            </div>
          </div>
          <div className="stat-card">
            <Clock size={24} />
            <div>
              <h3>Upcoming Deadlines</h3>
              <p>{projectData.upcomingDeadlines}</p>
            </div>
          </div>
          <div className="stat-card">
            <Users size={24} />
            <div>
              <h3>Team Members</h3>
              <p>{projectData.teamMembers}</p>
            </div>
          </div>
          <div className="stat-card">
            <Target size={24} />
            <div>
              <h3>Completed</h3>
              <p>{projectData.completedProjects}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Active Projects Overview</h3>
          <div className="projects-list">
            {activeProjects.map((project, index) => (
              <div key={index} className="project-item">
                <div className="project-header">
                  {STATUS_ICONS[project.status]}
                  <h4>{project.name}</h4>
                  <span className="team-badge">{project.team}</span>
                </div>
                <div className="project-progress">
                  <span>Progress: {project.progress}%</span>
                  <div className="progress-bar">
                    <div 
                      className="progress" 
                      style={{ 
                        width: `${project.progress}%`,
                        backgroundColor: project.status === 'delayed' ? '#ff6b6b' : 
                                      project.status === 'at-risk' ? '#ffbe0b' : '#4ecdc4'
                      }}
                    ></div>
                  </div>
                </div>
                <div className="project-details">
                  <div className="risks">
                    <h5>
                      <AlertTriangle size={16} />
                      Risks:
                    </h5>
                    <ul>
                      {project.risks.map((risk, idx) => (
                        <li key={idx}>{risk}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="dependencies">
                    <h5>
                      <Link size={16} />
                      Dependencies:
                    </h5>
                    <ul>
                      {project.dependencies.map((dep, idx) => (
                        <li key={idx}>{dep}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-card">
          <h3>Resource Allocation by Team</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={resourceAllocation} layout="vertical">
                <XAxis type="number" domain={[0, 100]} />
                <YAxis dataKey="category" type="category" />
                <Tooltip content={({ payload, label }) => 
                  payload?.length ? (
                    <div className="custom-tooltip">
                      <p>{label}</p>
                      <p>{`Team: ${payload[0].payload.team}`}</p>
                      <p>{`Allocation: ${payload[0].value}%`}</p>
                    </div>
                  ) : null
                }/>
                <Bar dataKey="allocated" fill="#4ecdc4" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="dashboard-card">
          <h3>Recent Updates</h3>
          <div className="updates-list">
            <div className="update-item">
              <CheckCircle2 className="status-icon success" />
              <div>
                <h4>Project Alpha Milestone Completed</h4>
                <p>Frontend development phase finished</p>
              </div>
            </div>
            <div className="update-item">
              <AlertCircle className="status-icon warning" />
              <div>
                <h4>Resource Allocation Alert</h4>
                <p>Testing team requires additional resources</p>
              </div>
            </div>
            <div className="update-item">
              <Clock className="status-icon info" />
              <div>
                <h4>Upcoming Deadline</h4>
                <p>Project Beta deployment in 3 days</p>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <h3>Project Health Indicators</h3>
          <div className="health-indicators">
            <div className="indicator">
              <div className="indicator-header">
                <span>Budget Status</span>
                <span className="badge success">On Track</span>
              </div>
              <div className="progress-bar">
                <div className="progress" style={{ width: '75%' }}></div>
              </div>
            </div>
            <div className="indicator">
              <div className="indicator-header">
                <span>Timeline Progress</span>
                <span className="badge warning">At Risk</span>
              </div>
              <div className="progress-bar">
                <div className="progress" style={{ width: '60%' }}></div>
              </div>
            </div>
            <div className="indicator">
              <div className="indicator-header">
                <span>Resource Utilization</span>
                <span className="badge info">85%</span>
              </div>
              <div className="progress-bar">
                <div className="progress" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard; 