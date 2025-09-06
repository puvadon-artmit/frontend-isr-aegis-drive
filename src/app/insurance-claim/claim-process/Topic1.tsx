import React from 'react'

export default function Topic1() {
  return (
    <div className='flex justify-center mt-8 p-2'>
      <div className="max-w-4xl w-full bg-white px-6 py-6 md:px-8 md:py-12 rounded-lg shadow-sm">
        <h2 className="text-3xl font-bold text-[#02345d] text-center mb-8">ขั้นตอนการแจ้งเคลม</h2>

        <p className="text-[#02345d] text-base leading-relaxed mb-4">
          คุณมั่นใจได้เลยว่า การเคลมกับเราจะเป็นเรื่องง่ายและรวดเร็วทุกขั้นตอน ด้วยบริการที่เชื่อถือได้
        </p>

        <div className="list-decimal pl-6 text-[#02345d] space-y-2 text-base">
          <p className="relative pl-8">
            <span className="absolute left-0 top-0 w-6 h-6 bg-[#02345d] text-white text-center rounded-full flex items-center justify-center">
              1
            </span>
            จดจำรายละเอียดต่าง ๆ หรือถ่ายภาพที่จำเป็นของคู่กรณีไว้ เช่น เลขทะเบียนรถ ยี่ห้อ สี เป็นต้น
          </p>
          <p className="relative pl-8">
            <span className="absolute left-0 top-0 w-6 h-6 bg-[#02345d] text-white text-center rounded-full flex items-center justify-center">
              2
            </span>
            โทรแจ้งเหตุกับทีม ISR BY Aegis Drive ที่เบอร์ 024 XXX XXXX 9802
          </p>
          <p className="relative pl-8">
            <span className="absolute left-0 top-0 w-6 h-6 bg-[#02345d] text-white text-center rounded-full flex items-center justify-center">
              3
            </span>
            หลังจากแจ้งเหตุแล้ว สามารถนำรถเข้าซ่อมที่อู่/ศูนย์บริการในเครือได้เลย
          </p>
          <p className="relative pl-8">
            <span className="absolute left-0 top-0 w-6 h-6 bg-[#02345d] text-white text-center rounded-full flex items-center justify-center">
              4
            </span>
            กรณีเอกสารครบ อนุมัติเคลมภายใน 1 วันทำการ
          </p>
        </div>
      </div>
    </div>
  )
}
