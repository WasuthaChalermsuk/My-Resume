import React, { useState } from 'react'; // <-- 1. Import useState
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

// --- (Icons... เหมือนเดิม) ---
const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <path d="M16 10a4 4 0 0 1-8 0"></path>
  </svg>
);
const AdminIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 10c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path>
  </svg>
);
// -----------------------------

// --- 2. ไอคอนใหม่สำหรับ Hamburger/Close ---
const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);
const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);
// ------------------------------------

export default function Navbar() {
  
  // --- 3. State สำหรับเปิด/ปิดเมนูมือถือ ---
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // -----------------------------------
  
  const cartItems = useSelector((state) => state.cart.items);
  const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0);

  const getNavLinkClass = ({ isActive }) => {
    return isActive
      ? 'text-indigo-600 font-semibold' 
      : 'text-gray-600 hover:text-indigo-600 font-medium';
  };
  
  // (Style สำหรับ Link ในเมนูมือถือ)
  const getMobileNavLinkClass = ({ isActive }) => {
    return isActive
      ? 'block py-2 px-4 text-lg bg-indigo-50 text-indigo-700 font-semibold rounded-md'
      : 'block py-2 px-4 text-lg text-gray-700 hover:bg-gray-100 rounded-md';
  };

  return (
    // (เพิ่ม relative เพื่อให้เมนูมือถือลอยอยู่ข้างใต้ได้)
    <nav className="bg-white/95 backdrop-blur-sm p-4 shadow-md sticky top-0 z-50 relative">
      <div className="container mx-auto max-w-7xl flex justify-between items-center">
        
        <Link to="/" className="text-3xl font-extrabold text-indigo-600">
          MikeZeeStore 
        </Link>

        {/* --- 4. เมนูสำหรับ Desktop (ซ่อนในมือถือ) --- */}
        <div className="hidden md:flex gap-8">
          <NavLink to="/" className={getNavLinkClass} end>
            สินค้าทั้งหมด
          </NavLink>
          <NavLink to="/about" className={getNavLinkClass}>
            เกี่ยวกับเรา
          </NavLink>
        </div>
        {/* ----------------------------------------- */}

        <div className="flex gap-6 items-center">
          {/* (Icons ตะกร้า/Admin - เหมือนเดิม) */}
          <NavLink to="/cart" className="text-gray-600 hover:text-indigo-600 relative">
            <CartIcon />
            {totalItemsInCart > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                {totalItemsInCart}
              </span>
            )}
          </NavLink>
          <NavLink to="/admin" className={getNavLinkClass}>
            <AdminIcon />
          </NavLink>

          {/* --- 5. ปุ่ม Hamburger (โชว์เฉพาะในมือถือ) --- */}
          <button 
            className="md:hidden text-gray-700 hover:text-indigo-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)} // (สลับค่า true/false)
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
          {/* ------------------------------------------- */}
        </div>
      </div>

      {/* --- 6. เมนูมือถือ (Dropdown) --- */}
      {/* (จะโชว์ก็ต่อเมื่อ isMenuOpen เป็น true) */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg z-40 p-4 border-t border-gray-100">
          <nav className="flex flex-col space-y-2">
            <NavLink 
              to="/" 
              className={getMobileNavLinkClass} 
              end
              onClick={() => setIsMenuOpen(false)} // (คลิกแล้วปิดเมนู)
            >
              สินค้าทั้งหมด
            </NavLink>
            <NavLink 
              to="/about" 
              className={getMobileNavLinkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              เกี่ยวกับเรา
            </NavLink>
          </nav>
        </div>
      )}
      {/* ------------------------------- */}
    </nav>
  );
}

