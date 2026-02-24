import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../app/slices/cartSlice';
import { Link } from 'react-router-dom'; 
import toast from 'react-hot-toast';

// --- ไอคอน SVG สำหรับปุ่ม ---
const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);
// -----------------------------

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const imageUrl = product.imageUrl || `https://placehold.co/600x400/EEE/31343C?text=${product.name}`;
  const productId = product._id || product.id;

  // --- 1. State สำหรับเก็บ Size ที่ลูกค้าเลือก ---
  // (แปลง string comma-separated เป็น Array และตั้งค่าเริ่มต้น)
  const sizesString = product.availableSizes ? product.availableSizes.toString() : '';
  const availableSizes = sizesString.split(',').map(s => s.trim()).filter(s => s.length > 0);
  
  const [selectedSize, setSelectedSize] = useState(availableSizes.length > 0 ? availableSizes[0] : '');
  // ----------------------------------------------

  const handleAddToCart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    
    // --- 2. ตรวจสอบว่าเลือก Size หรือยัง ---
    if (!selectedSize || availableSizes.length === 0) {
        toast.error("กรุณาเลือกขนาดรองเท้าก่อนเพิ่มลงตะกร้า");
        return;
    }
    
    // --- 3. Dispatch พร้อมส่ง Size ไปด้วย ---
    dispatch(addToCart({ product: product, size: selectedSize }));
    toast.success(`${product.name} (Size ${selectedSize}) ถูกเพิ่มลงตะกร้าแล้ว!`);
    // ----------------------------------------
  };

  return (
    <Link 
      to={`/product/${productId}`} 
      className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group relative block"
    >
      {/* (ส่วนรูปภาพ) */}
      <div className="h-64 w-full overflow-hidden">
        <img 
          src={imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          onError={(e) => { e.target.onerror = null; e.target.src=`https://placehold.co/600x400/EEE/31343C?text=Image+Error`}}
        />
      </div>

      {/* รายละเอียด */}
      <div className="p-5 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-800 truncate mb-1">{product.name}</h3>
          <p className="text-sm text-gray-500 mb-4">คงเหลือ: {product.stock} ชิ้น</p>
        </div>
        
        <div className="flex flex-col gap-2 mt-auto">

          {/* --- 4. Dropdown เลือก Size --- */}
          {availableSizes.length > 0 && (
            <select
                className="w-full p-2 border border-gray-300 rounded-md text-sm shadow-sm"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                onClick={(e) => e.preventDefault()} // กันไม่ให้เปลี่ยนหน้าเมื่อคลิก Dropdown
            >
                {/* 5. แสดงตัวเลือกแรกเป็นชื่อ หรือตัวเลือกขนาด */}
                {availableSizes.map((size, index) => (
                    <option key={index} value={size}>{`Size ${size}`}</option>
                ))}
            </select>
          )}
          
          {availableSizes.length === 0 && (
            <div className="w-full p-2 text-center text-sm bg-red-50 text-red-700 rounded-md shadow-sm">
                ไม่มีขนาด
            </div>
          )}
          {/* ----------------------------- */}

          <div className="flex justify-between items-center pt-2">
            <p className="text-2xl font-extrabold text-indigo-600">{product.price.toLocaleString()} บาท</p>
            
            <button 
              onClick={handleAddToCart}
              // disable ปุ่มถ้าไม่มี size ให้เลือก
              disabled={availableSizes.length === 0}
              className="flex items-center justify-center gap-2 px-5 py-2 bg-indigo-600 text-white text-base font-semibold rounded-full shadow-md hover:bg-indigo-700 disabled:bg-gray-400 transition-all duration-300 transform"
            >
              <PlusIcon />
              <span>เพิ่ม</span>
            </button>
          </div>

        </div>
      </div>
    </Link>
  );
}
