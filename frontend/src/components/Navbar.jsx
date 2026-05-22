import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {

  return (

    <div className="navbar">

      <Link to="/">Login</Link>

      <Link to="/register">Register</Link>

      <Link to="/products">Products</Link>

      <Link to="/productin">Stock In</Link>

      <Link to="/productout">Stock Out</Link>

      <Link to="/reports">Reports</Link>

    </div>
  );
}

export default Navbar;