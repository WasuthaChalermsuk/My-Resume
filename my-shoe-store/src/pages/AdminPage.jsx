import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addNewProduct, fetchProducts } from '../app/slices/productsSlice';
import ProductEditor from '../components/ProductEditor'; 
import toast from 'react-hot-toast';

// --- รหัสผ่านลับ (Secret Key) ---
const ADMIN_PASSWORD = "admin123";

// --- ลิสต์ขนาดรองเท้า (36-50) ---
const ALL_SIZES = Array.from({ length: 15 }, (_, i) => String(36 + i)); // 36, 37, ..., 50
// --- ลิสต์หมวดหมู่ ---
const categories = [
  { label: 'Running (รองเท้าวิ่ง)', value: 'Running' },
  { label: 'Casual (ลำลอง)', value: 'Casual' },
  { label: 'Basketball (บาสเกตบอล)', value: 'Basketball' },
  { label: 'Sandals (รองเท้าแตะ)', value: 'Sandals' },
  { label: 'Other (อื่นๆ)', value: 'Other' },
];
// -----------------------------

export default function AdminPage() {
  const dispatch = useDispatch();

  // --- State สำหรับ Login ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // --- State ฟอร์มสินค้า ---
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [stock, setStock] = useState(0);
  const [category, setCategory] = useState(categories[0].value);
  const [selectedSizes, setSelectedSizes] = useState([]); // <-- State สำหรับ Checkbox Array

  // --- Logic สำหรับ Checkbox ---
  const handleSizeChange = (size) => {
    setSelectedSizes(prev => {
      const sizeStr = String(size);
      if (prev.includes(sizeStr)) {
        return prev.filter(s => s !== sizeStr); // ลบออก
      } else {
        return [...prev, sizeStr].sort((a, b) => parseFloat(a) - parseFloat(b)); // เพิ่มเข้าและเรียง
      }
    });
  };
  
  // (State Redux และ useEffect... เหมือนเดิม)
  const createStatus = useSelector((state) => state.products.createStatus);
  const products = useSelector((state) => state.products.items);
  const productStatus = useSelector((state) => state.products.status);
  const productError = useSelector((state) => state.products.error);
  
  useEffect(() => {
    if (productStatus === 'idle') {
      dispatch(fetchProducts());
    }
  }, [productStatus, dispatch]);

  // (handleSubmit)
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    if (createStatus === 'loading') return;
    if (selectedSizes.length === 0) { // <-- เช็คว่าเลือก Size หรือยัง
        toast.error('กรุณาเลือกขนาดรองเท้าอย่างน้อย 1 ขนาด');
        return;
    }

    const newProductData = { 
      name, 
      price: Number(price), 
      imageUrl, 
      stock: Number(stock), 
      category,
      availableSizes: selectedSizes.join(', ') // <-- ส่งเป็น string คั่นด้วย , 
    };

    const promise = dispatch(addNewProduct(newProductData)).unwrap();

    try {
      await toast.promise(
        promise,
        {
          loading: 'กำลังบันทึก...',
          success: 'บันทึกสินค้าใหม่สำเร็จ!',
          error: (err) => `บันทึกล้มเหลว: ${err.message || 'Error'}` 
        }
      );
      
      // (ล้างฟอร์ม)
      setName('');
      setPrice('');
      setImageUrl('');
      setStock(0);
      setCategory(categories[0].value);
      setSelectedSizes([]); // <-- รีเซ็ต Checkbox
    } catch (err) {
      console.error('Failed to save the product: ', err);
    }
  };

  // (Login Form)
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsLoggedIn(true);
      setLoginError('');
      setPassword('');
    } else {
      setLoginError('รหัสผ่านไม่ถูกต้อง');
    }
  };


  if (!isLoggedIn) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-sm">
          <h1 className="text-2xl font-bold mb-6 text-center">เข้าสู่ระบบ Admin</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">รหัสผ่าน:</label>
              <input 
                type="password" 
                id="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" 
                required 
              />
            </div>
            {loginError && <p className="text-red-500 text-sm">{loginError}</p>}
            <button type="submit" className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
              เข้าสู่ระบบ
            </button>
          </form>
        </div>
      </div>
    );
  }
  
  // (Admin Panel)
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* (คอลัมน์ซ้าย: ฟอร์มสร้าง) */}
      <div className="lg:col-span-1">
        <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
          <h1 className="text-2xl font-bold mb-4">เพิ่มสินค้าใหม่ (Create)</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">ชื่อรองเท้า:</label>
              <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" required />
            </div>
            
            {/* (ช่อง Dropdown "หมวดหมู่") */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">หมวดหมู่:</label>
              <select 
                id="category" 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              >
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>
            
            {/* --- Checkbox สำหรับเลือกเบอร์ (36-50) --- */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ขนาดรองเท้าที่พร้อมจำหน่าย:</label>
                <div className="grid grid-cols-5 gap-2 text-sm max-h-40 overflow-y-auto border p-2 rounded-md">
                    {ALL_SIZES.map(size => (
                        <div key={size} className="flex items-center">
                            <input
                                id={`size-${size}`}
                                type="checkbox"
                                value={size}
                                checked={selectedSizes.includes(String(size))}
                                onChange={() => handleSizeChange(size)}
                                className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                            />
                            <label htmlFor={`size-${size}`} className="ml-2 text-gray-600">{size}</label>
                        </div>
                    ))}
                </div>
                {selectedSizes.length > 0 && (
                    <p className="text-xs text-gray-500 mt-1">
                        เลือกแล้ว: {selectedSizes.join(', ')}
                    </p>
                )}
            </div>
            {/* ------------------------------------------- */}

            {/* (อื่นๆ) */}
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700">ราคา:</label>
              <input type="number" id="price" value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" required />
            </div>
            <div>
              <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">URL รูปภาพ:</label>
              <input type="text" id="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
            <div>
              <label htmlFor="stock" className="block text-sm font-medium text-gray-700">จำนวนสต็อก:</label>
              <input type="number" id="stock" value={stock} onChange={(e) => setStock(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
            <button type="submit" className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400" disabled={createStatus === 'loading'} >
              {createStatus === 'loading' ? 'กำลังบันทึก...' : 'บันทึกสินค้า'}
            </button>
          </form>
        </div>
      </div>

      {/* (คอลัมน์ขวา: รายการสินค้า) */}
      <div className="lg:col-span-2">
        <h2 className="text-3xl font-bold mb-4">จัดการรายการสินค้า (Delete/Update)</h2>
        {/* แสดง ProductEditor */}
        <div className="space-y-3 mt-4">
            {products.map(product => (
              <ProductEditor 
                key={product._id || product.id} 
                product={product} 
                categories={categories} 
                allSizes={ALL_SIZES} // ส่ง prop นี้ไป
              />
            ))}
        </div>
      </div>
    </div>
  );
}