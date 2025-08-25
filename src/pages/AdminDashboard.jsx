import React, { useState, useEffect } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(() => {
    const isAuth = localStorage.getItem('isAuth') === 'true';
    const storedUser = localStorage.getItem('user');
    
    if (!isAuth || !storedUser) {
      return { username: 'Admin', role: 'Administrator' };
    }
    
    try {
      return JSON.parse(storedUser);
    } catch {
      return { username: 'Admin', role: 'Administrator' };
    }
  });
  
  useEffect(() => {
    // Check authentication
    const isAuth = localStorage.getItem('isAuth') === 'true';
    if (!isAuth) {
      navigate('/login', { replace: true });
      return;
    }

    // Initialize AdminLTE
    const initializeAdminLTE = () => {
      try {
        if (window.$ && window.$.AdminLTE) {
          window.$.AdminLTE.Layout._jQueryInterface.call(document.querySelector('.wrapper'));
          window.$.AdminLTE.PushMenu._jQueryInterface.call(document.querySelector('[data-widget="pushmenu"]'));
          window.$.AdminLTE.Treeview._jQueryInterface.call(document.querySelector('[data-widget="treeview"]'));
        }
      } catch (error) {
        console.error('Error initializing AdminLTE:', error);
      }
    };

    // Try to initialize immediately if jQuery is ready
    if (window.$ && window.$.AdminLTE) {
      initializeAdminLTE();
      return;
    }

    // Otherwise, wait for jQuery and AdminLTE to load
    const checkAdminLTE = setInterval(() => {
      if (window.$ && window.$.AdminLTE) {
        clearInterval(checkAdminLTE);
        initializeAdminLTE();
      }
    }, 100);

    return () => {
      clearInterval(checkAdminLTE);
    };
  }, []);

  const handleLogout = () => {
    // Clear all auth data
    localStorage.clear(); // Clear all storage to ensure complete logout
    setUserData(null); // Clear user data from state
    
    // Navigate to login page with replace to prevent back navigation
    navigate('/login', { replace: true });
  };

  if (!userData) {
    return null;
  }

  return (
    <div className="wrapper sidebar-mini layout-fixed">
      {/* Main Header */}
      <nav className="main-header navbar navbar-expand navbar-white navbar-light">
        <ul className="navbar-nav">
          <li className="nav-item">
            <a className="nav-link" data-widget="pushmenu" href="#" role="button"><i className="fas fa-bars"></i></a>
          </li>
          <li className="nav-item d-none d-sm-inline-block">
            <a href="#" className="nav-link">Home</a>
          </li>
        </ul>
        <ul className="navbar-nav ml-auto">
          <li className="nav-item dropdown">
            <a className="nav-link" data-toggle="dropdown" href="#" role="button">
              <i className="fas fa-user-circle fa-lg"></i>
            </a>
            <div className="dropdown-menu dropdown-menu-right">
              <span className="dropdown-item dropdown-header">{userData.username}</span>
              <div className="dropdown-divider"></div>
              <a href="#" className="dropdown-item">
                <i className="fas fa-user-cog mr-2"></i> Profile
              </a>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item text-danger" onClick={handleLogout}>
                <i className="fas fa-sign-out-alt mr-2"></i> Logout
              </button>
            </div>
          </li>
        </ul>
      </nav>

      {/* Main Sidebar Container */}
      <aside className="main-sidebar sidebar-dark-primary elevation-4">
        {/* Brand Logo */}
        <a href="/" className="brand-link">
          <img src="https://adminlte.io/themes/v3/dist/img/AdminLTELogo.png" alt="AdminLTE Logo" className="brand-image img-circle elevation-3" style={{ opacity: '.8' }} />
          <span className="brand-text font-weight-light">CEP Dashboard</span>
        </a>

        {/* Sidebar */}
        <div className="sidebar os-host os-theme-light os-host-overflow os-host-overflow-y os-host-resize-disabled os-host-transition os-host-scrollbar-horizontal-hidden">
          {/* Sidebar user panel */}
          <div className="user-panel mt-3 pb-3 mb-3 d-flex">
            <div className="image">
              <img src="https://adminlte.io/themes/v3/dist/img/user2-160x160.jpg" className="img-circle elevation-2" alt="User" />
            </div>
            <div className="info">
              <a href="#" className="d-block">{userData.username}</a>
            </div>
          </div>

          {/* Sidebar Menu */}
          <nav className="mt-2">
            <ul className="nav nav-pills nav-sidebar flex-column nav-child-indent" data-widget="treeview" role="menu" data-accordion="false">
              <li className="nav-item">
                <a href="#" className="nav-link active">
                  <i className="nav-icon fas fa-tachometer-alt"></i>
                  <p>Dashboard</p>
                </a>
              </li>
              <li className="nav-item">
                <a href="#" className="nav-link">
                  <i className="nav-icon fas fa-users"></i>
                  <p>
                    User Management
                    <i className="fas fa-angle-left right"></i>
                  </p>
                </a>
                <ul className="nav nav-treeview">
                  <li className="nav-item">
                    <a href="#" className="nav-link">
                      <i className="far fa-circle nav-icon"></i>
                      <p>All Users</p>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="#" className="nav-link">
                      <i className="far fa-circle nav-icon"></i>
                      <p>Add New User</p>
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <a href="#" className="nav-link">
                  <i className="nav-icon fas fa-cogs"></i>
                  <p>
                    Settings
                    <i className="fas fa-angle-left right"></i>
                  </p>
                </a>
                <ul className="nav nav-treeview">
                  <li className="nav-item">
                    <a href="#" className="nav-link">
                      <i className="far fa-circle nav-icon"></i>
                      <p>General</p>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="#" className="nav-link">
                      <i className="far fa-circle nav-icon"></i>
                      <p>Security</p>
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <a href="/admin/upload-order" className="nav-link">
                  <i className="nav-icon fas fa-file-upload"></i>
                  <p>Upload Order (CSV)</p>
                </a>
              </li>
              <li className="nav-item">
                <a href="/admin/mock-upload" className="nav-link">
                  <i className="nav-icon fas fa-file-upload"></i>
                  <p>Upload (Mock)</p>
                </a>
              </li>
              <li className="nav-item">
                <a href="/admin/mock-assign" className="nav-link">
                  <i className="nav-icon fas fa-user"></i>
                  <p>Assign Riders (Mock)</p>
                </a>
              </li>
              <li className="nav-item">
                <a href="/admin/mock-monitor" className="nav-link">
                  <i className="nav-icon fas fa-map"></i>
                  <p>Monitor (Mock)</p>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      {/* Content Wrapper. Contains page content */}
      <div className="content-wrapper" style={{ minHeight: '100vh' }}>
        <Outlet />
      </div>

      {/* Main Footer */}
      <footer className="main-footer">
        <strong>Copyright © 2025 <a href="#">CEP Dashboard</a>.</strong>
        All rights reserved.
        <div className="float-right d-none d-sm-inline-block">
          <b>Version</b> 1.0.0
        </div>
      </footer>
    </div>
  );
}
