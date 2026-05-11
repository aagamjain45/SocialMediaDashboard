import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import RightSidebar from './RightSidebar';
import Topbar from './Topbar';
import './Layout.css';

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="app-wrapper">
      <div className="layout-container">
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={setIsSidebarOpen} />
        
        <div className="main-feed-wrapper">
          <Topbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
          <main className="page-content">
            <Outlet />
          </main>
        </div>
        
        <div className="right-sidebar-wrapper">
          <RightSidebar />
        </div>
      </div>
    </div>
  );
};

export default Layout;
