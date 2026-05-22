import React from 'react';

import {
  Link,
  Outlet,
  useNavigate
} from 'react-router-dom';

function Layout() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem('token');

    navigate('/');
  };

  return (

    <div className="layout">

      {/* SIDEBAR */}

      <div className="sidebar">

        <h2>BERWA SHOP</h2>

        <Link to="/dashboard/products">
          Products
        </Link>

        <Link to="/dashboard/productin">
          Product In
        </Link>

        <Link to="/dashboard/productout">
          Product Out
        </Link>

        <Link to="/dashboard/reports">
          Reports
        </Link>

        <button onClick={logout}>
          Logout
        </button>

      </div>

      {/* CONTENT */}

      <div className="content">

        <Outlet />

      </div>

    </div>
  );
}

export default Layout;