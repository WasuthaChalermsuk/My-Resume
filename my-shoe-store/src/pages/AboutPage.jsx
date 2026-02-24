import React from 'react';

// --- ไอคอน SVG (ดีไซน์ใหม่) ---
const CheckIcon = () => (
  <div className="flex-shrink-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-lg">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
    </svg>
  </div>
);
// -----------------------------

export default function AboutPage() {
  return (
    <div className="bg-white rounded-xl shadow-xl overflow-hidden">
      
      {/* --- 1. ส่วน Hero Banner (ใช้รูป Local) --- */}
      <div className="relative h-64 md:h-80">
        <img 
          src="/images/about_banner.jpg" // <-- 1. ใช้รูปที่คุณโหลดมา
          alt="Interior of a modern shoe store"
          className="w-full h-full object-cover"
          // (เพิ่ม Fallback เผื่อรูปโหลดไม่ขึ้น)
          onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/1200x400/6366F1/FFFFFF?text=MikeZeeStore&font=playfairdisplay'}}
        />
        {/* --- (ลบ h1 "Our Story" ออกจาก overlay นี้) --- */}
        <div className="absolute inset-0 bg-gray-900 bg-opacity-60 flex items-center justify-center">
        </div>
      </div>

      {/* --- 2. ส่วนเนื้อหาหลัก --- */}
      <div className="p-8 md:p-12 lg:p-16 max-w-5xl mx-auto">
        
        {/* (ส่วนพันธกิจ) */}
        <section className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">พันธกิจของเรา (Our Mission)</h2>
          <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
            {/* (เปลี่ยนชื่อร้านเป็น MikeZeeStore) */}
            ที่ MikeZeeStore เราเชื่อว่ารองเท้าที่ดีสามารถพาคุณไปในที่ที่ดีได้ ภารกิจของเราคือการคัดสรรรองเท้าที่มีคุณภาพดีที่สุด
            ดีไซน์ทันสมัยที่สุด และสวมใส่สบายที่สุดจากทั่วทุกมุมโลกมาไว้ในที่เดียว 
            เรามุ่งมั่นที่จะมอบประสบการณ์การช็อปปิ้งที่ไร้รอยต่อและสร้างแรงบันดาลใจให้ทุกคนกล้าที่จะก้าวเดินไปตามเส้นทางของตัวเอง
          </p>
        </section>

        {/* (ส่วนทำไมต้องเลือกเรา) */}
        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8 text-center">ทำไมต้องเลือกเรา?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-5 p-6 bg-gray-50 rounded-lg shadow-sm">
              <CheckIcon />
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">สินค้าคุณภาพ</h3>
                <p className="text-gray-600 leading-relaxed">เรารับประกันว่าสินค้าทุกชิ้นเป็นของแท้ 100% และผ่านการตรวจสอบคุณภาพอย่างเข้มงวด</p>
              </div>
            </div>
            <div className="flex items-start gap-5 p-6 bg-gray-50 rounded-lg shadow-sm">
              <CheckIcon />
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">บริการจัดส่งรวดเร็ว</h3>
                <p className="text-gray-600 leading-relaxed">เราเข้าใจว่าคุณรอไม่ไหว เราจึงมีระบบจัดส่งที่รวดเร็วและเชื่อถือได้ทั่วประเทศ</p>
              </div>
            </div>
            <div className="flex items-start gap-5 p-6 bg-gray-50 rounded-lg shadow-sm">
              <CheckIcon />
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">ทีมงานมืออาชีพ</h3>
                <p className="text-gray-600 leading-relaxed">ทีมบริการลูกค้าของเราพร้อมให้ความช่วยเหลือและตอบคำถามของคุณในทุกข้อสงสัย</p>
              </div>
            </div>
            <div className="flex items-start gap-5 p-6 bg-gray-50 rounded-lg shadow-sm">
              <CheckIcon />
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">เทรนด์ใหม่เสมอ</h3>
                <p className="text-gray-600 leading-relaxed">เราอัปเดตคอลเลกชันใหม่ๆ อยู่เสมอ ให้คุณไม่พลาดทุกเทรนด์แฟชั่นรองเท้า</p>
              </div>
            </div>
          </div>
        </section>

        {/* (ส่วนทีมงาน) */}
        <section className="bg-indigo-600 text-white p-10 md:p-16 rounded-xl shadow-xl">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8 text-center">พบกับทีมงานของเรา (Meet Our Team)</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-10">
            
            <div className="text-center">
              <img 
                src="/images/fe_dev.jpg" // <-- 2. ใช้รูปที่คุณโหลดมา
                alt="Frontend Developer"
                className="w-36 h-36 rounded-full mx-auto mb-4 shadow-lg border-4 border-white object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/150x150/FFFFFF/4F46E5?text=FE'}}
              />
              <h4 className="text-2xl font-bold"> (Narupat Sukcharoen) </h4>
              <p className="text-indigo-200 font-medium text-lg">Front-end Developer</p>
            </div>
            
            <div className="text-4xl font-light opacity-50 hidden md:block">+</div>

            <div className="text-center">
              <img 
                src="/images/be_dev.jpg" // <-- 3. ใช้รูปที่คุณโหลดมา
                alt="Backend Developer"
                className="w-36 h-36 rounded-full mx-auto mb-4 shadow-lg border-4 border-white object-cover"
                onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/150x150/FFFFFF/4F46E5?text=BE'}}
              />
              <h4 className="text-2xl font-bold"> (Wasutha Chalermsuk) </h4>
              <p className="text-indigo-200 font-medium text-lg">Back-end Developer (Nest.js)</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

