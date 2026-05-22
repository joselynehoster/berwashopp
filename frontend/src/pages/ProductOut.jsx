import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ProductOut() {
  const [products, setProducts] = useState([]);
  const [ProductCode, setProductCode] = useState('');
  const [inputDate, setInputDate] = useState('');
  const [Quantity, setQuantity] = useState('');
  const [Uniqueprice, setUniqueprice] = useState(''); // p ni intoya nk'uko backend yawe ibyifuza
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 1. KUREBA PRODUCTS KURI DATABASE KUGIRA NGO UMUNTU AZIHITAMO MURI MENU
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
    // Gushyiraho itariki y'uyu munsi mu buryo bwa automatique mu masanduku
    const today = new window.Date().toISOString().split('T')[0];
    setInputDate(today);
  }, []);

  // 2. OHOREZA STOCK OUT (SALES) KURI BACKEND
  const saveProductOut = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Kubara TotalPrice neza muri Frontend nk'imibare (Numbers)
    const TotalPrice = Number(Quantity) * Number(Uniqueprice);

    try {
      // BIHURE 100% N'AMAZINA ARI MURI REQ.BODY YA BACKEND YAWE:
      await axios.post('http://localhost:5000/api/productout', {
        ProductCode,
        Date: inputDate,
        Quantity: Number(Quantity),
        Uniqueprice: Number(Uniqueprice), // p ni intoya hano
        TotalPrice: TotalPrice
      });

      setSuccess('Sales record (Stock Out) saved successfully!');
      
      // Guhanagura mu masanduku (inputs) iyo bikonze neza
      setProductCode('');
      setQuantity('');
      setUniqueprice('');
    } catch (err) {
      console.error("Error saving sales:", err);
      setError(err.response?.data?.message || 'Error saving transaction to the database.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-6">
      
      {/* Mutwe w'Agasanduku */}
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-xl font-bold text-slate-800 tracking-wide flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-500"></span>
          Stock Out Entry (Sales / Ibyagurishijwe)
        </h2>
        <p className="text-sm text-slate-500 mt-1">Record outgoing store sales or product movements to the central database.</p>
      </div>

      {/* Ubutumwa bw'Ikosa cyangwa Intsinzi */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm font-medium">
          ⚠️ {error}
        </div>
      )}
      {success && (
        <div className="bg-blue-50 border border-blue-200 text-blue-600 px-4 py-3 rounded-lg text-sm font-medium">
          ✅ {success}
        </div>
      )}

      {/* Ifishi (Form) */}
      <form onSubmit={saveProductOut} className="space-y-5">
        
        {/* Umurongo wa 1: Product Selection & Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Guhitamo Igicuruzwa */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">Select Product Sold</label>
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
            <label className="text-sm font-semibold text-slate-700">Date of Sale (Itariki)</label>
            <input
              type="date"
              value={inputDate}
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
            <label className="text-sm font-semibold text-slate-700">Quantity Sold (Umubare)</label>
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
            <label className="text-sm font-semibold text-slate-700">Selling Price per Unit (RWF)</label>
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

        {/* Kwerekana Igiteranyo cy'Ibyagurishijwe (Live Sales Calculation Panel) */}
        {Quantity && Uniqueprice && (
          <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 flex justify-between items-center text-sm shadow-inner">
            <span className="text-slate-400 font-medium">Calculated Sales Value:</span>
            <span className="text-lg font-bold text-blue-400 tracking-wide">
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
            📤 Save Sales Record
          </button>
        </div>

      </form>

    </div>
  );
}

export default ProductOut;
