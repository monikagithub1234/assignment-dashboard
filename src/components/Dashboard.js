import React from 'react';
import ProfileTabs from './ProfileTabs';
import Gallery from './Gallery';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <div className="dashboard">
        {/* Left Half - Empty but responsive */}
        <div className="left-half">
          {/* Empty as per requirements */}
        </div>
        
        {/* Right Half - Widgets */}
        <div className="right-half">
          <ProfileTabs />
          <Gallery />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;