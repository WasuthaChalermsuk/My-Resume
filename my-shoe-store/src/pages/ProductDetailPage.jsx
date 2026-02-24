import React, { useEffect, useState } from 'react'; // <-- 1. Import useState
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../app/slices/cartSlice';
import { fetchProducts } from '../app/slices/productsSlice'; 
import toast from 'react-hot-toast'; // <-- 2. Import toast

// --- ไอคอน SVG ---
const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);
const BackIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
    <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/>
  </svg>
);
// ------------------

export default function ProductDetailPage() {
  const dispatch = useDispatch();
  const { productId } = useParams();
  const products = useSelector((state) => state.products.items);
  const status = useSelector((state) => state.products.status);
  
  const product = products.find(p => (p._id || p.id) === productId);

  // --- 1. เตรียมข้อมูล Size ---
  const sizesString = product?.availableSizes ? product.availableSizes.toString() : '';
  const availableSizes = sizesString.split(',').map(s => s.trim()).filter(s => s.length > 0);
  
  // 2. State สำหรับเก็บ Size ที่เลือก
  const [selectedSize, setSelectedSize] = useState(availableSizes.length > 0 ? availableSizes[0] : '');
  // -----------------------------

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const handleAddToCart = () => {
    // 3. เช็ค Size ก่อน Dispatch
    if (!selectedSize || availableSizes.length === 0) {
        toast.error("กรุณาเลือกขนาดรองเท้าก่อนเพิ่มลงตะกร้า");
        return;
    }
    
    // 4. Dispatch พร้อมส่ง Size
    dispatch(addToCart({ product: product, size: selectedSize }));
    toast.success(`${product.name} (Size ${selectedSize}) ถูกเพิ่มลงตะกร้าแล้ว!`);
  };

  // (ถ้ากำลังโหลด หรือยังหาสินค้าไม่เจอ)
  if (status === 'loading' || !product) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  const imageUrl = product.imageUrl || `https://placehold.co/600x600/EEE/31343C?text=${product.name}`;

  return (
    <div className="bg-white p-8 md:p-12 rounded-xl shadow-xl">
      {/* ปุ่มกลับหน้าแรก */}
      <Link 
        to="/" 
        className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:underline mb-6"
      >
        <BackIcon />
        กลับไปหน้าสินค้าทั้งหมด
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* 1. รูปภาพสินค้า */}
        <div>
          <img 
            src={imageUrl} 
            alt={product.name}
            className="w-full h-auto object-cover rounded-lg shadow-lg"
            onError={(e) => { e.target.onerror = null; e.target.src=`https://placehold.co/600x600/EEE/31343C?text=Image+Error`}}
          />
        </div>

        {/* 2. รายละเอียดสินค้า */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
          
          <p className="text-4xl font-bold text-indigo-600 mb-6">
            {product.price.toLocaleString()} บาท
          </p>
          
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            {product.description || 'นี่คือรองเท้าที่ดีที่สุด สวมใส่สบาย เหมาะกับทุกโอกาส และผลิตจากวัสดุคุณภาพสูง'}
          </p>

          <p className="text-lg text-gray-600 mb-4">
            <span className="font-bold">คงเหลือในสต็อก:</span> {product.stock} ชิ้น
          </p>
          
          {/* --- 3. Dropdown เลือก Size --- */}
          <div className="mb-8 max-w-xs">
            <label htmlFor="shoe-size" className="block text-md font-medium text-gray-700 mb-2">
                เลือกขนาดรองเท้า:
            </label>
            {availableSizes.length > 0 ? (
                <select
                    id="shoe-size"
                    className="w-full p-3 border border-gray-300 rounded-lg text-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                >
                    {availableSizes.map((size, index) => (
                        <option key={index} value={size}>{`Size ${size}`}</option>
                    ))}
                </select>
            ) : (
                <p className="text-red-500 text-sm font-medium">ไม่พบขนาดที่พร้อมจำหน่าย</p>
            )}
          </div>
          {/* ----------------------------- */}


          {/* ปุ่มเพิ่มลงตะกร้า */}
          <button 
            onClick={handleAddToCart}
            // ปิดปุ่มถ้าไม่มีขนาด
            disabled={availableSizes.length === 0}
            className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-indigo-600 text-white text-lg font-bold rounded-lg shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105 disabled:bg-gray-400"
          >
            <PlusIcon />
            เพิ่มลงตะกร้า
          </button>
        </div>
      </div>
    </div>
  );
}