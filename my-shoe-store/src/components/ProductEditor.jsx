import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteProduct, updateProduct } from '../app/slices/productsSlice';
import toast from 'react-hot-toast';

// (Icons - เหมือนเดิม)
const SaveIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M2.5 8a5.5 5.5 0 0 1 8.25-4.764.5.5 0 0 0 .5-.866A6.5 6.5 0 1 0 14.5 8a.5.5 0 0 0-1 0 5.5 5.5 0 1 1-11 0z"/><path d="M15.354 3.354a.5.5 0 0 0-.708-.708L8 9.293 5.354 6.646a.5.5 0 1 0-.708.708l3 3a.5.5 0 0 0 .708 0l7-7z"/></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/><path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/></svg>;
// -------------

// --- 1. รับ categories list และ allSizes มาจาก AdminPage ---
export default function ProductEditor({ product, categories, allSizes }) {
  const dispatch = useDispatch();

  // (แปลง availableSizes จาก string เป็น Array สำหรับ Checkbox)
  const initialSelectedSizes = product.availableSizes ? 
    product.availableSizes.split(',').map(s => s.trim()).filter(s => s.length > 0) : [];
  
  // (State ฟอร์ม)
  const [editedName, setEditedName] = useState(product.name);
  const [editedPrice, setEditedPrice] = useState(product.price);
  const [editedStock, setEditedStock] = useState(product.stock);
  const [editedImageUrl, setEditedImageUrl] = useState(product.imageUrl || ''); 
  const [editedCategory, setEditedCategory] = useState(product.category || categories[0].value);
  const [editedSelectedSizes, setEditedSelectedSizes] = useState(initialSelectedSizes); // <-- 2. State สำหรับ Checkbox

  // --- Logic สำหรับ Checkbox ---
  const handleSizeChange = (size) => {
    setEditedSelectedSizes(prev => {
      const sizeStr = String(size);
      if (prev.includes(sizeStr)) {
        return prev.filter(s => s !== sizeStr); // ลบออก
      } else {
        return [...prev, sizeStr].sort((a, b) => parseFloat(a) - parseFloat(b)); // เพิ่มเข้าและเรียง
      }
    });
  };
  
  // (State สถานะ - เหมือนเดิม)
  const deleteStatus = useSelector((state) => state.products.deleteStatus);
  const updateStatus = useSelector((state) => state.products.updateStatus);

  // (onDeleteClicked - เหมือนเดิม)
  const onDeleteClicked = async () => {
    if (deleteStatus === 'loading') return;
    const promise = dispatch(deleteProduct(product._id || product.id)).unwrap();
    try {
      await toast.promise(promise, {
        loading: 'กำลังลบสินค้า...',
        success: 'ลบสินค้าสำเร็จ!',
        error: (err) => `ลบล้มเหลว: ${err.message || 'Error'}`
      });
    } catch (err) {
      console.error('Failed to delete the product: ', err);
    }
  };

  // (onUpdateClicked - อัปเกรด)
  const onUpdateClicked = async () => {
    if (updateStatus === 'loading') return;
    if (editedSelectedSizes.length === 0) { // <-- 3. เช็คว่าเลือก Size หรือยัง
        toast.error('กรุณาเลือกขนาดรองเท้าอย่างน้อย 1 ขนาด');
        return;
    }
    
    // --- 4. เพิ่ม availableSizes เข้าไปในข้อมูลที่จะส่ง ---
    const promise = dispatch(updateProduct({
      _id: product._id || product.id, 
      id: product._id || product.id,
      name: editedName,
      price: Number(editedPrice),
      stock: Number(editedStock),
      imageUrl: editedImageUrl,
      category: editedCategory,
      availableSizes: editedSelectedSizes.join(', ') // <-- ส่งเป็น string คั่นด้วย , 
    })).unwrap();
    // ------------------------------------------

    try {
      await toast.promise(promise, {
        loading: 'กำลังอัปเดต...',
        success: 'อัปเดตสินค้าสำเร็จ!',
        error: (err) => `อัปเดตล้มเหลว: ${err.message || 'Error'}`
      });
    } catch (err) {
      console.error('Failed to update the product: ', err);
    }
  };

  const isLoading = deleteStatus === 'loading' || updateStatus === 'loading';

  return (
    <div className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm grid grid-cols-1 md:grid-cols-5 gap-4 items-center transition-all duration-300 hover:shadow-md">
      
      {/* --- 5. เพิ่ม Input Field สำหรับ Size --- */}
      <div className="md:col-span-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <input
          type="text"
          value={editedName}
          onChange={(e) => setEditedName(e.target.value)}
          className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          placeholder="ชื่อสินค้า"
        />
        <input
          type="number"
          value={editedPrice}
          onChange={(e) => setEditedPrice(e.target.value)}
          className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          placeholder="ราคา"
        />
        <input
          type="number"
          value={editedStock}
          onChange={(e) => setEditedStock(e.target.value)}
          className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          placeholder="สต็อก"
        />
        
        {/* Dropdown หมวดหมู่ */}
        <select 
          value={editedCategory} 
          onChange={(e) => setEditedCategory(e.target.value)}
          className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        >
          {categories.map(cat => (
            <option key={cat.value} value={cat.value}>{cat.label}</option>
          ))}
        </select>

        {/* Checkbox Grid สำหรับเลือกเบอร์ (36-50) */}
        <div className="sm:col-span-3 p-2 border rounded-md bg-gray-50 max-h-40 overflow-y-auto">
            <label className="block text-sm font-medium text-gray-700 mb-1">ขนาดที่พร้อมจำหน่าย:</label>
            <div className="grid grid-cols-5 gap-2 text-sm">
                {allSizes.map(size => (
                    <div key={size} className="flex items-center">
                        <input
                            id={`edit-size-${product._id || product.id}-${size}`}
                            type="checkbox"
                            value={size}
                            checked={editedSelectedSizes.includes(String(size))}
                            onChange={() => handleSizeChange(size)}
                            className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                        />
                        <label htmlFor={`edit-size-${product._id || product.id}-${size}`} className="ml-2 text-gray-700">{size}</label>
                    </div>
                ))}
            </div>
            {editedSelectedSizes.length > 0 && (
                <p className="text-xs text-gray-500 mt-2">
                    เลือกแล้ว: {editedSelectedSizes.join(', ')}
                </p>
            )}
        </div>

        <input
          type="text"
          value={editedImageUrl}
          onChange={(e) => setEditedImageUrl(e.target.value)}
          // (ขยายเต็มแถวในช่องที่ 2)
          className="sm:col-span-3 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          placeholder="URL รูปภาพ"
        />
      </div>

      {/* (ส่วนปุ่มควบคุม - เหมือนเดิม) */}
      <div className="md:col-span-1 flex flex-row md:flex-col gap-2">
        <button
          onClick={onUpdateClicked}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 disabled:bg-gray-400 transition-colors"
        >
          <SaveIcon />
          {updateStatus === 'loading' ? 'กำลังบันทึก...' : 'บันทึก'}
        </button>
        <button
          onClick={onDeleteClicked}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700 disabled:bg-gray-400 transition-colors"
        >
          <TrashIcon />
          {deleteStatus === 'loading' ? 'กำลังลบ...' : 'ลบ'}
        </button>
      </div>
    </div>
  );
}
