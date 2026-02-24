import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // (เก็บ { product, quantity, size })
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // 1. Action: เพิ่มสินค้าลงตะกร้า (พร้อม Size)
    addToCart(state, action) {
      const { product, size } = action.payload; // <-- รับ product และ size เข้ามา
      
      // (เช็กว่ามีสินค้านี้ในตะกร้าหรือยัง โดยเช็ก ID และ SIZE)
      const existingItem = state.items.find(
        item => 
          (item.product._id || item.product.id) === (product._id || product.id) &&
          item.size === size // <-- เงื่อนไขเช็ก Size ใหม่
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        // (ถ้ายังไม่มี ให้เพิ่มเข้าไปใหม่)
        state.items.push({ product: product, quantity: 1, size: size }); // <-- บันทึก size
      }
    },

    // 2. Action: ลบสินค้าออกจากตะกร้า (ต้องระบุ ID และ Size)
    removeFromCart(state, action) {
      const { productIdToRemove, sizeToRemove } = action.payload; // <-- รับ ID และ Size
      
      state.items = state.items.filter(
        item => !(
          (item.product._id || item.product.id) === productIdToRemove &&
          item.size === sizeToRemove // <-- กรองตาม Size
        )
      );
    },

    // 3. Action: อัปเดตจำนวน (ต้องระบุ ID และ Size)
    updateQuantity(state, action) {
      const { productId, size, newQuantity } = action.payload; // <-- รับ Size
      const itemToUpdate = state.items.find(
        item => (item.product._id || item.product.id) === productId && item.size === size // <-- ค้นหาด้วย Size
      );

      if (itemToUpdate) {
        itemToUpdate.quantity = newQuantity;
      }
    },

    // 4. Action: ล้างตะกร้า (เหมือนเดิม)
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
