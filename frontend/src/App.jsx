import React from 'react';

import {BrowserRouter,Routes,Route} from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import ProductIn from './pages/ProductIn';
import ProductOut from './pages/ProductOut';
import Reports from './pages/Reports';
import Layout from './pages/Layout';

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* LOGIN FIRST */}
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* OTHER PAGES */}
        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/productin"
          element={<ProductIn />}
        />

        <Route
          path="/productout"
          element={<ProductOut />}
        />

        <Route
          path="/reports"
          element={<Reports />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;