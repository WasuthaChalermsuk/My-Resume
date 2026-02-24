import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../app/slices/cartSlice';
import { Link } from 'react-router-dom'; 
import toast from 'react-hot-toast'; // ต้องมี toast ด้วย

// --- Icons ---
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/></svg>;
const MinusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8z"/></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/><path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/></svg>;
const ShoppingBagIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 mx-auto mb-4"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
// -------------

export default function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  
  // --- FIX: เพิ่ม Safe Check ในการคำนวณราคารวม ---
  const totalPrice = cartItems.reduce((total, item) => {
    // ตรวจสอบว่า product และ price มีอยู่จริงก่อนคำนวณ
    const itemPrice = (item.product && item.product.price) ? item.product.price : 0;
    return total + itemPrice * item.quantity;
  }, 0);
  // ----------------------------------------------------

  const handleUpdateQuantity = (productId, size, newQuantity) => {
    if (newQuantity > 0) {
      dispatch(updateQuantity({ productId, size, newQuantity }));
    }
  };

  const handleRemoveItem = (productId, size) => {
    dispatch(removeFromCart({ productIdToRemove: productId, sizeToRemove: size }));
    toast.success(`ลบ Size ${size} ออกจากตะกร้าแล้ว`);
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    toast.success('ล้างตะกร้าสินค้าสำเร็จ');
  };

  return (
    <div className="bg-white p-8 md:p-10 rounded-xl shadow-xl">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-900 border-b-4 border-indigo-600 pb-2 inline-block">
        ตะกร้าสินค้าของคุณ
      </h1>
      
      {cartItems.length === 0 ? (
        // --- กรณีตะกร้าว่าง ---
        <div className="text-center py-20 bg-gray-50 rounded-lg shadow-inner">
          <ShoppingBagIcon />
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">ตะกร้าของคุณว่างเปล่า</h2>
          <p className="text-gray-500 mb-6">เริ่มเลือกสินค้าที่คุณชื่นชอบกันเลย!</p>
          <Link 
            to="/" 
            className="inline-flex items-center px-8 py-3 bg-indigo-600 text-white font-bold rounded-full shadow-lg hover:bg-indigo-700 transition duration-300 transform hover:scale-105"
          >
            เลือกซื้อสินค้า
          </Link>
        </div>
      ) : (
        // --- กรณีมีสินค้าในตะกร้า ---
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* 1. รายการสินค้า (ซ้าย) */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map(item => {
              const product = item.product;
              const productId = product ? (product._id || product.id) : null;
              
              // --- FIX: ตรวจสอบสินค้าที่หายไป (ถ้า product ไม่มีค่า) ---
              if (!product) {
                return (
                  <div key={item.product?.id || Math.random()} className="p-4 bg-red-50 text-red-700 rounded-lg shadow-sm">
                    สินค้าชิ้นนี้ถูกลบไปแล้วจากฐานข้อมูล (Product ID: {productId || 'Unknown'})
                    <button onClick={() => handleRemoveItem(item.product?.id, item.size)} className="ml-4 underline">ลบออกจากตะกร้า</button>
                  </div>
                );
              }
              // ----------------------------------------------------

              const imageUrl = product.imageUrl || `https://placehold.co/100x100/EEE/31343C?text=No+Image`;
              const itemPrice = product.price || 0; // ใช้ 0 ถ้าไม่มีราคา

              return (
                <div key={`${productId}-${item.size}`} className="flex flex-col sm:flex-row items-center gap-6 p-5 border border-gray-200 rounded-xl shadow-sm bg-white hover:shadow-md transition-shadow duration-200">
                  <img src={imageUrl} alt={product.name} className="w-28 h-28 object-cover rounded-lg flex-shrink-0" />
                  
                  <div className="flex-grow text-center sm:text-left mt-4 sm:mt-0">
                    {/* --- แสดง Size ที่ลูกค้าเลือก --- */}
                    <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
                    <p className="text-sm text-gray-500 font-medium mt-1">ขนาด: {item.size}</p>
                    <p className="text-indigo-600 font-semibold text-lg mt-1">{itemPrice.toLocaleString()} บาท</p>
                  </div>
                  
                  {/* ปุ่ม +/- */}
                  <div className="flex items-center gap-2 border border-gray-300 rounded-full p-1 mt-4 sm:mt-0">
                    <button 
                      onClick={() => handleUpdateQuantity(productId, item.size, item.quantity - 1)}
                      className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      disabled={item.quantity <= 1}
                    >
                      <MinusIcon />
                    </button>
                    <span className="w-8 text-center font-bold text-lg">{item.quantity}</span>
                    <button 
                      onClick={() => handleUpdateQuantity(productId, item.size, item.quantity + 1)}
                      className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <PlusIcon />
                    </button>
                  </div>
                  
                  {/* ปุ่มลบ */}
                  <button 
                    onClick={() => handleRemoveItem(productId, item.size)}
                    className="p-3 text-red-500 hover:bg-red-100 rounded-full ml-4 mt-4 sm:mt-0 transition-colors"
                  >
                    <TrashIcon />
                  </button>
                </div>
              );
            })}
          </div>

          {/* 2. สรุปยอด (ขวา) */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 p-6 rounded-xl shadow-md sticky top-24">
              <h2 className="text-2xl font-bold mb-6 border-b pb-4">สรุปยอด</h2>
              <div className="flex justify-between mb-4 text-lg">
                <span className="text-gray-600">ราคารวม:</span>
                <span className="font-bold text-gray-900">{totalPrice.toLocaleString()} บาท</span>
              </div>
              <div className="flex justify-between mb-4 text-lg">
                <span className="text-gray-600">ค่าจัดส่ง:</span>
                <span className="font-bold text-green-600">ฟรี</span>
              </div>
              <div className="border-t pt-4 mt-4">
                <div className="flex justify-between mb-6 text-xl">
                  <span className="font-bold text-gray-900">ยอดรวมสุทธิ:</span>
                  <span className="font-extrabold text-indigo-600">{totalPrice.toLocaleString()} บาท</span>
                </div>
              </div>
              <Link 
                to="/checkout"
                className="block w-full text-center py-3 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-700 transition duration-300"
              >
                ดำเนินการชำระเงิน
              </Link>
              <button 
                onClick={handleClearCart}
                className="w-full mt-4 py-2 text-red-500 font-medium hover:bg-red-100 rounded-lg transition duration-300"
              >
                ล้างตะกร้า
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}