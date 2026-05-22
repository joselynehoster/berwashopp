import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ProductIn() {
  const [products, setProducts] = useState([]);
  const [ProductCode, setProductCode] = useState('');
  
  // KOSORA HANO: Izina rya state twari twise Date twarihinduye turigira inputDate
  const [inputDate, setInputDate] = useState(''); 
  
  const [Quantity, setQuantity] = useState('');
  const [Uniqueprice, setUniqueprice] = useState(''); 
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 1. KUREBA PRODUCTS KURI DATABASE
  const fetchProduct = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/product');
      setProducts(res.data);
    } catch (err) {
      console.error("Error loading products:", err);
      setError("Failed to load products from database.");
    }
  };

  useEffect(() => {
    fetchProduct();
    // Gufata itariki y'uyu munsi cleanly ukoresheje sisitemu isanzwe
    const today = new window.Date().toISOString().split('T')[0];
    setInputDate(today);
  }, []);

  // 2. OHOREZA STOCK IN KURI BACKEND
  const saveProductIn = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const TotalPrice = Number(Quantity) * Number(Uniqueprice);

    try {
      await axios.post('http://localhost:5000/api/productin', {
        ProductCode,
        Date: inputDate, // Hano rero rwiswe inputDate aho kwitwa Date
        Quantity: Number(Quantity),
        Uniqueprice: Number(Uniqueprice), 
        TotalPrice: TotalPrice
      });

      setSuccess('Stock In saved successfully!');
      
      // Guhanagura amapaji (inputs) iyo bikonze
      setProductCode('');
      setQuantity('');
      setUniqueprice('');
    } catch (err) {
      console.error("Error saving stock:", err);
      setError(err.response?.data?.message || 'Error saving stock to the database.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-6">
      
      {/* Mutwe w'Agasanduku */}
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-xl font-bold text-slate-800 tracking-wide flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
          Stock In Entry (Product In)
        </h2>
        <p className="text-sm text-slate-500 mt-1">Record incoming inventory items to the central database.</p>
      </div>

      {/* Ubutumwa bw'Ikosa cyangwa Intsinzi */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm font-medium">
          ⚠️ {error}
        </div>
      )}
      {success && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-600 px-4 py-3 rounded-lg text-sm font-medium">
          ✅ {success}
        </div>
      )}

      {/* Ifishi (Form) */}
      <form onSubmit={saveProductIn} className="space-y-5">
        
        {/* Umurongo wa 1: Product Selection & Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Guhitamo Igicuruzwa */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Select Product</label>
            <select
              value={ProductCode}
              onChange={(e) => setProductCode(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-2.5 text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 cursor-pointer text-sm font-medium"
              required
            >
              <option value="">-- Choose Product --</option>
              {products.map((product) => (
                <option key={product.ProductCode} value={product.ProductCode}>
                  {product.ProductName} ({product.ProductCode})
                </option>
              ))}
            </select>
          </div>

          {/* Agasanduku k'Itariki */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Date (Itariki)</label>
            <input
              type="date"
              value={inputDate} // Uhindure hano hasi hakahura neza
              onChange={(e) => setInputDate(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-2.5 text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 text-sm font-medium cursor-pointer"
              required
            />
          </div>

        </div>

        {/* Umurongo wa 2: Quantity & Price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Quantity */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Quantity ()</label>
            <input
              type="number"
              placeholder="0"
              value={Quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 text-sm"
              min="1"
              required
            />
          </div>

          {/* Uniqueprice */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Unique Price (RWF)</label>
            <input
              type="number"
              placeholder="0.00"
              value={Uniqueprice}
              onChange={(e) => setUniqueprice(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-200 text-sm"
              min="0"
              step="any"
              required
            />
          </div>

        </div>

        {/* Kwerekana Igiteranyo */}
        {Quantity && Uniqueprice && (
          <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 flex justify-between items-center text-sm shadow-inner">
            <span className="text-slate-400 font-medium">Calculated Total Value:</span>
            <span className="text-lg font-bold text-emerald-400 tracking-wide">
              {(Number(Quantity) * Number(Uniqueprice)).toLocaleString()} RWF
            </span>
          </div>
        )}

        {/* Buto yo Kubika */}
        <div className="pt-2">
          <button 
            type="submit"
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-6 rounded-lg transition duration-200 shadow-md transform active:scale-[0.98] text-sm cursor-pointer"
          >
            📥 Save Stock In
          </button>
        </div>

      </form>

    </div>
  );
}

export default ProductIn;
