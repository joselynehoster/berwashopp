import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Import amapaji yawe hano kugira ngo aze gufungukira mu gace k'iburyo
// Niba amazina cyangwa inzira (paths) bitandukanye, ubizandukure neza:
import Products from './Products'; 
import ProductIn from './ProductIn';
import Reports from './Reports';
import ProductOut from './ProductOut';
function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    // Ifata umwanya wose w'ikirere cya screen
    <div className="flex h-screen bg-slate-50 text-slate-800 font-sans">
      
      {/* 1. SIDEBAR (Agace k'Ibumoso) - Ibara ry'umwijima ukeye */}
      <aside className="w-64 bg-slate-900 text-slate-200 flex flex-col justify-between shadow-xl">
        <div>
          {/* Izina ry'Iduka ryanditse neza ry shegitswe */}
          <div className="p-6 border-b border-slate-850">
            <h1 className="text-xl font-bold text-white tracking-wider text-center">
              BERWA SHOP
            </h1>
            <p className="text-xs text-emerald-400 text-center mt-1 font-medium tracking-wide">
              Management System
            </p>
          </div>

          {/* Imiryango ya Menu Zose */}
          <nav className="p-4 space-y-1.5 flex-1">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition duration-200 ${
                activeTab === 'overview' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-100'
              }`}
            >
              📊 Overview
            </button>

            <button 
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition duration-200 ${
                activeTab === 'products' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-100'
              }`}
            >
              📦 Products
            </button>

            <button 
              onClick={() => setActiveTab('productin')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition duration-200 ${
                activeTab === 'productin' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-100'
              }`}
            >
              📥 Product In
            </button>

            <button 
              onClick={() => setActiveTab('productout')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition duration-200 ${
                activeTab === 'productout' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-100'
              }`}
            >
              📤 Product Out
            </button>

            <button 
              onClick={() => setActiveTab('reports')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition duration-200 ${
                activeTab === 'reports' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-100'
              }`}
            >
              📈 Reports
            </button>
          </nav>
        </div>

        {/* Agace ka Buto ya Logout - Gashizwe hasi ku mpera ya Sidebar */}
        <div className="p-4 border-t border-slate-850">
          <button 
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 bg-red-650/10 hover:bg-red-600 text-red-400 hover:text-white font-semibold py-2.5 px-4 rounded-lg transition duration-250 cursor-pointer border border-red-500/20 hover:border-transparent text-sm"
          >
            🚪 Logout System
          </button>
        </div>
      </aside>

      {/* 2. MAIN CONTENT AREA (Agace k'Iburyo) - Gafungukiramo amapaji */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        
        {/* Top Header - Agasanduku k'isuku k'izuru */}
        <header className="bg-white border-b border-slate-200 py-4 px-8 flex justify-between items-center shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wide">
            {activeTab === 'overview' ? 'Control Panel Dashboard' : `${activeTab} Management`}
          </h2>
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
              Shopkeeper Active
            </span>
          </div>
        </header>

        {/* Agace Amapaji aza gufungukiramo (Dynamic Rendering) */}
        <div className="p-8">
          
          {/* OVERVIEW TAB - Ishyiraho ama-Cards meza y'Iteka (Widgets) */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-xl font-bold text-slate-800">Hello</h3>
                <p className="text-slate-500 text-sm mt-1">
Welcome to the main shopping cart of Berwa Shop. Use the left menu to make changes.</p>
              </div>

              {/* Grid Widgets Card */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div onClick={() => setActiveTab('products')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition duration-200 cursor-pointer">
                  <div className="text-2xl mb-2">📦</div>
                  <div className="text-sm font-medium text-slate-400">Total Products</div>
                  <div className="text-2xl font-bold text-slate-800 mt-1">Manage</div>
                </div>
                <div onClick={() => setActiveTab('productin')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition duration-200 cursor-pointer">
                  <div className="text-2xl mb-2">📥</div>
                  <div className="text-sm font-medium text-slate-400">Stock In Entries</div>
                  <div className="text-2xl font-bold text-slate-800 mt-1">Record</div>
                </div>
                <div onClick={() => setActiveTab('productout')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition duration-200 cursor-pointer">
                  <div className="text-2xl mb-2">📤</div>
                  <div className="text-sm font-medium text-slate-400">Stock Out Sales</div>
                  <div className="text-2xl font-bold text-slate-800 mt-1">Record</div>
                </div>
                <div onClick={() => setActiveTab('reports')} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition duration-200 cursor-pointer">
                  <div className="text-2xl mb-2">📊</div>
                  <div className="text-sm font-medium text-slate-400">System Reports</div>
                  <div className="text-2xl font-bold text-slate-800 mt-1">View</div>
                </div>
              </div>
            </div>
          )}

          {/* DYNAMIC PAGES RENDERING */}
          {activeTab === 'products' && <Products />}
          {activeTab === 'productin' && <ProductIn />}
          
          {activeTab === 'productout' && <ProductOut />}

          {activeTab === 'reports' && <Reports />}


        </div>
      </main>

    </div>
  );
}

export default Dashboard;

