import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './slices/productsSlice';
import cartReducer from './slices/cartSlice'; // <-- 1. Import เข้ามา

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer, // <-- 2. เพิ่ม cart เข้าไปใน reducer
  },
});

// (ถ้าคุณมี RootState หรือ AppDispatch อยู่แล้ว ก็ปล่อยไว้เหมือนเดิมครับ)
// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;