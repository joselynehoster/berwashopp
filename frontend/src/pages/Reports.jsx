import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Reports() {
  const [stockin, setStockin] = useState({});
  const [stockout, setStockout] = useState({});

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const inRes = await axios.get('http://localhost:5000/api/reports');
      const outRes = await axios.get('http://localhost:5000/api/reports');

      setStockin(inRes.data[0] || {});
      setStockout(outRes.data[0] || {});
    } catch (err) {
      console.log(err);
    }
  };

  // Local helper calculations for the summary overview box
  const totalInValue = stockin.TotalAmount || 0;
  const totalOutValue = stockout.TotalAmount || 0;
  const netRevenue = totalOutValue - totalInValue;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Component Title Banner */}
      <div className="border-b border-slate-700 pb-4">
        <h2 className="text-2xl font-bold text-white tracking-wide flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-purple-500"></span>
          Business Performance Reports
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Monitor your cumulative store expenditures, total layout revenues, and stock turnover metrics.
        </p>
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* STOCK IN CARD */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-950/40 to-slate-800 px-5 py-4 border-b border-slate-700 flex items-center justify-between">
            <h3 className="text-md font-bold text-emerald-400 tracking-wide uppercase">Stock In Overview</h3>
            <span className="text-xs font-semibold bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/20">
              Inflow
            </span>
          </div>
          
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-slate-700/40">
              <span className="text-slate-400 text-sm">Total Quantity Received</span>
              <span className="text-xl font-bold text-slate-200">
                {(stockin.TotalQuantity || 0).toLocaleString()} pcs
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2">
              <span className="text-slate-400 text-sm">Total Investment Amount</span>
              <span className="text-xl font-extrabold text-slate-100">
                {(stockin.TotalAmount || 0).toLocaleString()} <span className="text-xs text-slate-500 font-normal">RWF</span>
              </span>
            </div>
          </div>
        </div>

        {/* STOCK OUT CARD */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-amber-950/40 to-slate-800 px-5 py-4 border-b border-slate-700 flex items-center justify-between">
            <h3 className="text-md font-bold text-amber-500 tracking-wide uppercase">Stock Out Overview</h3>
            <span className="text-xs font-semibold bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-full border border-amber-500/20">
              Outflow
            </span>
          </div>
          
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-slate-700/40">
              <span className="text-slate-400 text-sm">Total Quantity Dispatched</span>
              <span className="text-xl font-bold text-slate-200">
                {(stockout.TotalQuantity || 0).toLocaleString()} pcs
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2">
              <span className="text-slate-400 text-sm">Total Revenue Generated</span>
              <span className="text-xl font-extrabold text-slate-100">
                {(stockout.TotalAmount || 0).toLocaleString()} <span className="text-xs text-slate-500 font-normal">RWF</span>
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* DYNAMIC SHOP HEALTH SUMMARY PANEL */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-md font-semibold text-slate-200">Net Flow Analysis</h4>
          <p className="text-xs text-slate-400 mt-0.5">Calculated ledger variance between shop earnings and cost investments.</p>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-400 block uppercase tracking-wider font-medium">Net Position</span>
          <p className={`text-2xl font-black mt-0.5 ${netRevenue >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {netRevenue >= 0 ? '+' : ''}{netRevenue.toLocaleString()} RWF
          </p>
        </div>
      </div>

    </div>
  );
}

export default Reports;