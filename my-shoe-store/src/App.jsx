import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast'; 

// --- Stripe Imports ---
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
// ----------------------

import Navbar from './components/Navbar'; 
import HomePage from './pages/HomePage'; 
import AdminPage from './pages/AdminPage'; 
import CartPage from './pages/CartPage'; 
import AboutPage from './pages/AboutPage';
import Footer from './components/Footer';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage'; 

// --- 1. Stripe Public Key (ใช้ Key จำลองก่อน) ---
const stripePromise = loadStripe("pk_test_TYuQhZhK22Vz2HwLUs00s0aE0T1h"); 
// --------------------------------------------------

// (AppLayout)
const AppLayout = () => (
  <div className="bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen flex flex-col relative">
    <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/brushed-alum-dark.png")' }}></div>
    <Toaster 
      position="top-right"
      reverseOrder={false}
      toastOptions={{
        duration: 2000,
        style: { background: '#333', color: '#fff', borderRadius: '8px' },
      }}
    />
    <Navbar />
    <main className="flex-grow container mx-auto max-w-7xl p-4 relative z-10">
      <Outlet /> 
    </main>
    <Footer /> 
  </div>
);

// --- 2. กำหนด Routes (เส้นทางทั้งหมด) ---
const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/products", element: <HomePage /> },
      { path: "/product/:productId", element: <ProductDetailPage /> },
      
      // เราลบ CategoryPage และใช้การกรองใน Home แทน
      // { path: "/category/:categoryName", element: <CategoryPage /> }, 

      { path: "/admin", element: <AdminPage /> },
      { path: "/cart", element: <CartPage /> },
      { path: "/checkout", element: <CheckoutPage /> },
      { path: "/about", element: <AboutPage /> },
    ],
  },
]);
// ----------------------------------------


// --- 3. ครอบ App ด้วย Stripe Elements Provider ---
function App() {
  return (
    <Elements stripe={stripePromise}>
      <RouterProvider router={router} />
    </Elements>
  );
}
// -------------------------------------------------

export default App;