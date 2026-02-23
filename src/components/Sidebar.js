import React from 'react';
import { Home, Briefcase, Users, BarChart2, Settings } from 'lucide-react';

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">
        <h2>ProjectHub</h2>
      </div>
      <nav>
        <ul>
          <li className="active">
            <Home size={20} />
            <span>Dashboard</span>
          </li>
          <li>
            <Briefcase size={20} />
            <span>Projects</span>
          </li>
          <li>
            <Users size={20} />
            <span>Teams</span>
          </li>
          <li>
            <BarChart2 size={20} />
            <span>Analytics</span>
          </li>
          <li>
            <Settings size={20} />
            <span>Settings</span>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar; 