import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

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
            </ul>
          </nav>
        </div>
      </aside>

      {/* Content Wrapper. Contains page content */}
      <div className="content-wrapper" style={{ minHeight: '100vh' }}>
        <div className="content-header">
          <div className="container-fluid">
            <div className="row mb-2">
              <div className="col-sm-6">
                <h1 className="m-0">Dashboard</h1>
              </div>
            </div>
          </div>
        </div>
        <section className="content">
          <div className="container-fluid">
            {/* Info Boxes */}
            <div className="row">
              <div className="col-lg-3 col-6">
                <div className="small-box bg-info">
                  <div className="inner">
                    <h3>150</h3>
                    <p>New Users</p>
                  </div>
                  <div className="icon">
                    <i className="fas fa-user-plus"></i>
                  </div>
                  <a href="#" className="small-box-footer">More info <i className="fas fa-arrow-circle-right"></i></a>
                </div>
              </div>
              <div className="col-lg-3 col-6">
                <div className="small-box bg-success">
                  <div className="inner">
                    <h3>53<sup style={{ fontSize: '20px' }}>%</sup></h3>
                    <p>Activity Rate</p>
                  </div>
                  <div className="icon">
                    <i className="fas fa-chart-line"></i>
                  </div>
                  <a href="#" className="small-box-footer">More info <i className="fas fa-arrow-circle-right"></i></a>
                </div>
              </div>
              <div className="col-lg-3 col-6">
                <div className="small-box bg-warning">
                  <div className="inner">
                    <h3>44</h3>
                    <p>Active Users</p>
                  </div>
                  <div className="icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <a href="#" className="small-box-footer">More info <i className="fas fa-arrow-circle-right"></i></a>
                </div>
              </div>
              <div className="col-lg-3 col-6">
                <div className="small-box bg-danger">
                  <div className="inner">
                    <h3>65</h3>
                    <p>Unique Visitors</p>
                  </div>
                  <div className="icon">
                    <i className="fas fa-chart-pie"></i>
                  </div>
                  <a href="#" className="small-box-footer">More info <i className="fas fa-arrow-circle-right"></i></a>
                </div>
              </div>
            </div>

            {/* Charts Row */}
            <div className="row">
              <div className="col-md-6">
                <div className="card">
                  <div className="card-header">
                    <h3 className="card-title">
                      <i className="fas fa-chart-bar mr-1"></i>
                      User Activity
                    </h3>
                  </div>
                  <div className="card-body">
                    <div className="chart" style={{ height: '300px', position: 'relative' }}>
                      {/* Add chart here */}
                      <div className="d-flex justify-content-center align-items-center h-100">
                        <p className="text-muted">Chart will be implemented here</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card">
                  <div className="card-header">
                    <h3 className="card-title">
                      <i className="fas fa-table mr-1"></i>
                      Latest Users
                    </h3>
                  </div>
                  <div className="card-body p-0">
                    <table className="table table-striped">
                      <thead>
                        <tr>
                          <th>Username</th>
                          <th>Role</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>admin</td>
                          <td>Administrator</td>
                          <td><span className="badge bg-success">Active</span></td>
                        </tr>
                        <tr>
                          <td>user1</td>
                          <td>User</td>
                          <td><span className="badge bg-warning">Pending</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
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
