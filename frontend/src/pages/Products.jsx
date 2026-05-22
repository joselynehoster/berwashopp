import React, { useEffect, useState } from 'react';
import axios from 'axios'; // Koresha izina rya axios isanzwe gusa


function Products() {
  const [products, setProducts] = useState([]);
  const [ProductCode, setProductCode] = useState('');
  const [ProductName, setProductName] = useState('');
  
  // Imiziro (States) yo gushakisha no guhindura amakuru
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingCode, setEditingCode] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 1. KUREBA PRODUCTS KURI BACKEND (GET)
  const fetchProduct = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/product');
      setProducts(res.data);
    } catch (err) {
      console.error("Error loading products:", err);
      // Niba database nta kintu kirimo (404), twifashisha array nsa ngo isura idapfa
      if (err.response?.status === 404) {
        setProducts([]);
      }
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  // 2. KUBIKA CYANGWA GUHINDURA (POST / PUT)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (isEditing) {
        // KOSORA HANO: Bihure neza na PUT route y'iyi backend (Yohereza ProductName gusa)
        await axios.put(`http://localhost:5000/api/product/${editingCode}`, { 
          ProductName 
        });
        setSuccess('Product updated successfully!');
      } else {
        // Bihure neza na POST route y'iyi backend (Yohereza byombi)
        await axios.post('http://localhost:5000/api/product', { 
          ProductCode, 
          ProductName 
        });
        setSuccess('Product saved successfully!');
      }

      // Guhanagura amapaji (inputs) no guhamagara urutonde rushya
      setProductCode('');
      setProductName('');
      setIsEditing(false);
      setEditingCode('');
      fetchProduct();
    } catch (err) {
      console.error("Error processing product:", err);
      setError(err.response?.data?.message || 'Something went wrong. Please check your inputs.');
    }
  };

  // 3. GUTANGIRA GUHINDURA (EDIT BUTTON CLICK)
  const handleEdit = (product) => {
    setIsEditing(true);
    setEditingCode(product.ProductCode);
    setProductCode(product.ProductCode); // Izagaragara mu gasanduku ariko ifunze (Disabled)
    setProductName(product.ProductName);
  };

  // 4. KUSIBA IGICURUZWA (DELETE ROUTE)
  const handleDelete = async (code) => {
    if (window.confirm(`Are you sure you want to permanently delete product ${code}?`)) {
      setError('');
      setSuccess('');
      try {
        await axios.delete(`http://localhost:5000/api/product/${code}`);
        setSuccess('Product deleted successfully!');
        fetchProduct();
      } catch (err) {
        console.error("Error deleting product:", err);
        // Niba igicuruzwa kirimo foreign key constraint muri productin cyangwa productout
        setError(err.response?.data?.message || 'Cannot delete. This product is referenced in Stock-In/Out entries.');
      }
    }
  };

  // 5. GUSHAKISHA AKO KANYA (LIVE CLIENT-SIDE FILTER)
  const filteredProducts = products.filter(product => 
  product.ProductName.toLowerCase().includes(searchQuery.toLowerCase()) ||
  String(product.ProductCode).toLowerCase().includes(searchQuery.toLowerCase())
);


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* AGACE K'IFISHI (Column 1: Add or Edit Form) */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 h-fit">
        <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
          <span>{isEditing ? '📝 Edit Store Product' : '➕ Add New Product'}</span>
        </h3>

        {/* Ubutumwa bw'Imfashanyo */}
        {error && <div className="bg-red-50 text-red-600 border border-red-100 p-2.5 rounded-lg text-xs font-medium mb-3">⚠️ {error}</div>}
        {success && <div className="bg-emerald-50 text-emerald-600 border border-emerald-100 p-2.5 rounded-lg text-xs font-medium mb-3">✅ {success}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Input 1: Product Code */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600">Product Code (Primary Key)</label>
            <input
              type="text"
              placeholder="e.g. P001"
              value={ProductCode}
              onChange={(e) => setProductCode(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 disabled:bg-slate-100 disabled:text-slate-400 font-mono"
              required
              disabled={isEditing} // Ntushobora guhindura Code iyo uri gu-edit izina
            />
          </div>

          {/* Input 2: Product Name */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600">Product Name</label>
            <input
              type="text"
              placeholder="e.g. Inkweto z'Umupira"
              value={ProductName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500"
              required
            />
          </div>

        
          <div className="pt-2 flex gap-2">
            <button 
              type="submit" 
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg text-xs transition duration-200 cursor-pointer text-center"
            >
              {isEditing ? 'Update Changes' : 'Save Product'}
            </button>
            {isEditing && (
              <button 
                type="button" 
                onClick={() => { setIsEditing(false); setProductCode(''); setProductName(''); setError(''); }} 
                className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-2 px-4 rounded-lg text-xs transition duration-200 cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>

        </form>
      </div>

      {/* AGACE K'URUTONDE N'UBUSHAKASHATSI (Column 2 & 3: Search & Table) */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 lg:col-span-2 space-y-4">
        
        {/* Umutwe w'agace k'urutonde n'Agasanduku ka Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <span>📦</span> Store Inventory Items ({filteredProducts.length})
          </h3>
          <input
            type="text"
            placeholder="🔍 Search name or code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 w-full sm:w-60 shadow-inner"
          />
        </div>

        {/* Imbonerahamwe (The Data Table) */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs text-slate-600">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 font-semibold">
                <th className="p-2.5">Product Code</th>
                <th className="p-2.5">Product Name</th>
                <th className="p-2.5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="3" className="p-4 text-center text-slate-400 italic">
                    No active products found matching that entry.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product.ProductCode} className="hover:bg-slate-50 transition duration-150">
                    <td className="p-2.5 font-mono text-blue-600 font-bold">{product.ProductCode}</td>
                    <td className="p-2.5 text-slate-800 font-medium">{product.ProductName}</td>
                    <td className="p-2.5 flex items-center justify-center gap-2">
                      <button 
                        onClick={() => handleEdit(product)} 
                        className="bg-amber-50 hover:bg-amber-500 text-amber-700 hover:text-white px-2.5 py-1 rounded transition duration-150 font-semibold cursor-pointer"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(product.ProductCode)} 
                        className="bg-red-50 hover:bg-red-500 text-red-600 hover:text-white px-2.5 py-1 rounded transition duration-150 font-semibold cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}

export default Products;
