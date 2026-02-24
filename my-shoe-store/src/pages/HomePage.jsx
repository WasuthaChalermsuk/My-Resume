import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../app/slices/productsSlice'; 
import ProductCard from '../components/ProductCard'; 
import toast from 'react-hot-toast'; 

// --- Icons ---
const ArrowRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
);
// ------------------

// --- Component ย่อยสำหรับแสดงแต่ละ Section ---
const ProductSection = ({ id, title, products, isLoading }) => {
    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-48">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-600"></div>
            </div>
        );
    }
    
    // ถ้าไม่มีสินค้าในหมวดหมู่นี้
    if (products.length === 0) {
        return null; // ซ่อน section ถ้าไม่มีสินค้า
    }

    return (
        <div id={id} className="py-8 scroll-mt-20"> {/* scroll-mt-20 สำคัญสำหรับ smooth scroll */}
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6 border-l-4 border-indigo-500 pl-4">{title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {products.map((product) => (
                    // ใช้ ProductCard ที่เราสร้างไว้แล้ว
                    <ProductCard key={product._id || product.id} product={product} /> 
                ))}
            </div>
        </div>
    );
};
// ---------------------------------------------


export default function HomePage() {
  const dispatch = useDispatch();
  const allProducts = useSelector((state) => state.products.items);
  const status = useSelector((state) => state.products.status);
  const error = useSelector((state) => state.products.error);

  // 1. ดึงข้อมูลสินค้าทั้งหมด เมื่อ Component ถูกโหลด
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  // 2. กรองสินค้าตามหมวดหมู่ที่เราต้องการแสดงในหน้า Home
  const categories = [
      { name: 'Running', id: 'running', title: '🔥 รองเท้าวิ่งยอดนิยม' }, 
      { name: 'Casual', id: 'casual', title: '👟 รองเท้าลำลองสำหรับทุกวัน' }, 
      { name: 'Basketball', id: 'basketball', title: '🏀 รองเท้าบาสเกตบอล' },
      { name: 'Sandals', id: 'sandals', title: '🏖️ รองเท้าแตะ' },
      { name: 'Other', id: 'other', title: '✨ สินค้าอื่น ๆ' },
  ];

  const getProductsByCategory = (categoryName) => {
      return allProducts.filter(p => p.category?.toLowerCase() === categoryName.toLowerCase());
  };
  
  const isLoading = status === 'loading';

  // --- Smooth Scroll Function ---
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };


  // (JSX ส่วน Hero Banner)
  const HeroBanner = () => (
    <div className="bg-indigo-600 text-white p-12 rounded-2xl shadow-2xl mb-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")' }}></div>
        <div className="relative z-10 max-w-4xl">
            <h1 className="text-5xl font-extrabold mb-4">ค้นหารองเท้าคู่ใจของคุณ</h1>
            <p className="text-xl font-light mb-6">
                พบกับคอลเลกชันล่าสุดจากทุกหมวดหมู่ ไม่ว่าจะเป็นรองเท้าวิ่ง, ลำลอง, หรือบาสเกตบอล 
                พร้อมดีลสุดพิเศษเฉพาะคุณเท่านั้น
            </p>
            <Link to="/products" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-indigo-600 bg-white hover:bg-indigo-50 transition duration-150 ease-in-out shadow-lg">
                ช้อปเลย <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
        </div>
    </div>
  );

  // (JSX ส่วน Categories Links - ใช้ปุ่ม Scroll)
  const CategoriesSection = () => (
    <div className="mb-12">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">ช้อปตามสไตล์</h2>
        <div className="flex space-x-4 overflow-x-auto pb-2">
            {categories.map((cat) => (
                <button 
                    key={cat.id}
                    onClick={() => handleScroll(cat.id)} // <--- ใช้ onClick Scroll
                    className="flex-shrink-0 px-5 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-indigo-100 hover:border-indigo-500 transition duration-150"
                >
                    {cat.name}
                </button>
            ))}
        </div>
    </div>
  );

  // 3. Render โค้ดทั้งหมด
  return (
    <div>
        <HeroBanner />
        <CategoriesSection />
        
        <hr className="my-10" />

        {/* --- 4. Section แสดงสินค้าตามหมวดหมู่ --- */}
        {categories.map((cat) => (
            <ProductSection 
                key={cat.id}
                id={cat.id} // <--- ใส่ ID ให้เป็นสมอ
                title={cat.title} 
                products={getProductsByCategory(cat.name)} 
                isLoading={isLoading}
            />
        ))}

        {/* ถ้าโหลดเสร็จแล้ว แต่ไม่มีสินค้าเลย */}
        {!isLoading && allProducts.length === 0 && (
            <div className="text-center p-10 bg-yellow-50 rounded-lg shadow-inner mt-10">
                <p className="text-lg font-semibold text-yellow-800">
                    ไม่พบสินค้าใดๆ ในระบบ! 
                </p>
                <p className="text-yellow-700 mt-2">กรุณาเข้าสู่หน้า <Link to="/admin" className="text-indigo-600 underline">Admin</Link> เพื่อเพิ่มสินค้าใหม่</p>
            </div>
        )}
    </div>
  );
}