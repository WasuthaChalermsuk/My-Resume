import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../app/slices/cartSlice';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast'; 

// --- (OrderSummary Component - เหมือนเดิม) ---
const OrderSummary = () => {
    const cartItems = useSelector((state) => state.cart.items);
    
    const totalPrice = cartItems.reduce((total, item) => {
      // Safe Check for price
      const itemPrice = (item.product && item.product.price) ? item.product.price : 0;
      return total + itemPrice * item.quantity;
    }, 0);
  
    if (cartItems.length === 0) {
      return null;
    }
  
    return (
      <div className="bg-gray-50 p-6 rounded-lg shadow-md sticky top-24">
        <h2 className="text-2xl font-bold mb-6 border-b pb-4">สรุปยอดการสั่งซื้อ</h2>
        
        {/* (รายการสินค้าแบบย่อ) */}
        <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
          {cartItems.map(item => (
            <div key={item.product._id || item.product.id} className="flex justify-between items-center text-sm">
              <span className="font-medium text-gray-700">{item.product.name} (Size {item.size}) (x{item.quantity})</span>
              <span className="text-gray-900">{(item.product.price * item.quantity).toLocaleString()} บาท</span>
            </div>
          ))}
        </div>
  
        <div className="border-t pt-4">
          <div className="flex justify-between mb-4 text-lg">
            <span className="text-gray-600">ราคารวม:</span>
            <span className="font-bold text-gray-900">{totalPrice.toLocaleString()} บาท</span>
          </div>
          <div className="flex justify-between mb-4 text-lg">
            <span className="text-gray-600">ค่าจัดส่ง:</span>
            <span className="font-bold text-green-600">ฟรี</span>
          </div>
          <div className="flex justify-between mb-6 text-xl border-t pt-4">
            <span className="font-bold">ยอดสุทธิ:</span>
            <span className="font-bold text-indigo-600">{totalPrice.toLocaleString()} บาท</span>
          </div>
        </div>
      </div>
    );
  };
// -----------------------------------------------------

// --- (หน้า Checkout หลัก) ---
export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate(); 
  
  const cartItems = useSelector((state) => state.cart.items);
  const totalPrice = cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  // (State ฟอร์ม)
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  
  // (State สำหรับ Error/Loading)
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'failed'
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === 'loading' || cartItems.length === 0) return;

    setStatus('loading');
    
    // --- 1. ลบ LOGIC การยิง API ออกทั้งหมด ---
    // (ตอนนี้ทำแค่ Front-end เท่านั้น)
    
    setTimeout(() => {
        // (จำลองว่าการสั่งซื้อเสร็จสิ้นใน 1 วินาที)
        console.log('FE Order Confirmed:', { firstName, lastName, address, phone, items: cartItems });
        
        setStatus('succeeded');
        dispatch(clearCart()); 
        toast.success("ยืนยันคำสั่งซื้อสำเร็จ (FE Only)");
        setShowSuccessModal(true); 

    }, 1000); // 1 วินาที
    
    // ------------------------------------------
  };

  const handleBackToHome = () => {
    setShowSuccessModal(false);
    navigate('/'); 
  };

  if (cartItems.length === 0 && !showSuccessModal) {
    return (
      <div className="text-center p-10 bg-white rounded-lg shadow-xl">
        <h2 className="text-2xl font-semibold text-gray-600 mb-4">ตะกร้าของคุณว่างเปล่า</h2>
        <Link to="/" className="text-indigo-600 font-bold hover:underline">
          กลับไปเลือกซื้อสินค้า
        </Link>
      </div>
    );
    }

  return (
    <div className="bg-white p-8 md:p-12 rounded-xl shadow-xl">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-900">ชำระเงินและจัดส่ง</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* --- 1. คอลัมน์ซ้าย: ฟอร์มที่อยู่ & Confirmation --- */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-6">1. ข้อมูลจัดส่ง</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* ข้อมูลจัดส่ง (เหมือนเดิม) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">ชื่อจริง</label>
                <input type="text" id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full rounded-md border-gray-300 shadow-sm" required />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">นามสกุล</label>
                <input type="text" id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full rounded-md border-gray-300 shadow-sm" required />
              </div>
            </div>
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">ที่อยู่</label>
              <textarea id="address" rows="3" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full rounded-md border-gray-300 shadow-sm" required></textarea>
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">เบอร์โทรศัพท์</label>
              <input type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-md border-gray-300 shadow-sm" required />
            </div>
            
            <h2 className="text-2xl font-bold border-b pb-2 pt-4">2. ยืนยันคำสั่งซื้อ</h2>
            
            <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg text-indigo-800">
                <p className="font-semibold">⚠️ โปรดทราบ:</p>
                <p className="text-sm">การสั่งซื้อนี้เป็นการจำลอง (FE Only) ข้อมูลจะไม่ถูกส่งไปยัง Server ใดๆ</p>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-indigo-600 text-white text-lg font-bold rounded-lg shadow-lg hover:bg-indigo-700 transition duration-300 disabled:bg-gray-400"
              disabled={status === 'loading'} 
            >
              {status === 'loading' ? 'กำลังดำเนินการ...' : `ยืนยันการสั่งซื้อ (${totalPrice.toLocaleString()} บาท)`}
            </button>
          </form>
        </div>

        {/* --- 2. คอลัมน์ขวา: สรุปยอด --- */}
        <div className="lg:col-span-1">
          <OrderSummary />
        </div>
      </div>

      {/* --- Modal (ป๊อปอัพ) เมื่อสั่งซื้อสำเร็จ --- */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-10 rounded-xl shadow-2xl text-center max-w-sm mx-auto">
            <h2 className="text-3xl font-bold text-green-600 mb-4">สั่งซื้อสำเร็จ!</h2>
            <p className="text-lg text-gray-700 mb-8">ขอบคุณที่สั่งซื้อสินค้ากับ MikeZeeStore ครับ!</p>
            <button 
              onClick={handleBackToHome}
              className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 transition duration-300"
            >
              กลับสู่หน้าแรก
            </button>
          </div>
        </div>
      )}
    </div>
  );
}