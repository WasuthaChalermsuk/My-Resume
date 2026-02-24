import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios'; // <-- 1. เปิด API จริง

// (ข้อมูลจำลอง ปิดไปได้เลย)
// import { mockProducts } from '../../data/mockData'; 

const PRODUCTS_URL = 'http://localhost:3000/products'; // <-- 2. เปิด API จริง

// (Action ดึงข้อมูล - R)
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const response = await axios.get(PRODUCTS_URL);
    return response.data;
  }
);

// (Action เพิ่มสินค้า - C)
export const addNewProduct = createAsyncThunk(
  'products/addNewProduct',
  async (initialProduct) => {
    const response = await axios.post(PRODUCTS_URL, initialProduct);
    return response.data;
  }
);

// (Action ลบสินค้า - D)
export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (productId) => { 
    await axios.delete(`${PRODUCTS_URL}/${productId}`);
    return productId; 
  }
);

// (Action อัปเดตสินค้า - U)
export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async (updatedProduct) => {
    const { _id } = updatedProduct; 
    
    // (ใช้ .patch ให้ตรงกับ BE)
    const response = await axios.patch(`${PRODUCTS_URL}/${_id}`, updatedProduct); 
    
    return response.data; 
  }
);

// (Initial State และ Slice ที่เหลือเหมือนเดิม)
const initialState = {
  items: [],
  status: 'idle', 
  error: null,
  createStatus: 'idle', 
  createError: null,
  deleteStatus: 'idle', 
  deleteError: null,
  updateStatus: 'idle', 
  updateError: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // (เคส fetchProducts)
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload; 
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addNewProduct.fulfilled, (state, action) => {
        state.createStatus = 'succeeded';
        state.items.push(action.payload);
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.deleteStatus = 'succeeded';
        const idToRemove = action.payload;
        state.items = state.items.filter(item => (item._id || item.id) !== idToRemove); 
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.updateStatus = 'succeeded';
        const updatedProduct = action.payload;
        const idToUpdate = updatedProduct._id || updatedProduct.id;
        state.items = state.items.map(item => 
          (item._id || item.id) === idToUpdate ? updatedProduct : item
        );
      })
      .addMatcher(
        (action) => action.type.endsWith('/pending'),
        (state, action) => {
          if (action.type.startsWith('products/add')) state.createStatus = 'loading';
          if (action.type.startsWith('products/delete')) state.deleteStatus = 'loading';
          if (action.type.startsWith('products/update')) state.updateStatus = 'loading';
        }
      )
      .addMatcher(
        (action) => action.type.endsWith('/rejected'),
        (state, action) => {
          if (action.type.startsWith('products/add')) state.createStatus = 'failed';
          if (action.type.startsWith('products/delete')) state.deleteStatus = 'failed';
          if (action.type.startsWith('products/update')) state.updateStatus = 'failed';
        }
      );
  },
});

export default productsSlice.reducer;
