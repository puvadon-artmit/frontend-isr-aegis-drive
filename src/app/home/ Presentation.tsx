import Service from "../image/icon_card/love.png";
import Image from "next/image";
 
export default function Presentation() {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-base  font-semibold text-indigo-600 tracking-wide uppercase mb-4 sm:text-lg md:text-xl lg:text-2xl">
          ประกันภัยที่ดีที่สุด
        </h2>
        <p className="mt-1 text-2xl text-black font-extrabold sm:text-3xl md:text-4xl lg:text-5xl mb-6">
          เลือกซื้อประกันภัยกับเรา
        </p>
        <p className="max-w-xl mt-5 mx-auto text-black text-lg mb-20 sm:text-xl md:text-xl lg:text-xl ">
          เรามอบความคุ้มครองที่คุณไว้วางใจได้
          พร้อมทั้งบริการที่เป็นเลิศในราคาที่คุณสามารถเข้าถึงได้
        </p>
      </div>

      <div className="mt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div className="relative bg-pastel-yellow p-6 sm:p-8 rounded-lg shadow-lg">
            <div className="absolute inset-0 flex justify-center items-center">
              <Image
                src={Service}
                width={60}
                height={60}
                className="w-10 h-10 mb-80 sm:w-16 sm:h-16 md:w-14 md:h-14"
                alt="Service icon"
              />
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2 sm:text-3xl md:text-3xl">
                หลากหลายแผนประกันภัย
              </h3>
              <p className="text-base font-medium text-gray-900 sm:text-lg md:text-xl">
                Various insurance plans
              </p>
              <p className="mt-2 text-sm text-gray-700 sm:text-base md:text-lg">
                เรามีแผนประกันภัยที่หลากหลายสำหรับทุกความต้องการของคุณ
                ไม่ว่าจะเป็นประกันภัยรถยนต์ ประกันภัยบ้าน หรือประกันภัยสุขภาพ
                แผนของเราถูกออกแบบมาเพื่อให้ความคุ้มครองที่ครบถ้วนและเหมาะสมกับคุณ
              </p>
            </div>
          </div>
          
          <div className="relative bg-pastel-blue p-6 sm:p-8 rounded-lg shadow-lg">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2 sm:text-3xl md:text-3xl">
                บริการลูกค้าที่ยอดเยี่ยม
              </h3>
              <p className="text-base font-medium text-gray-900 sm:text-lg md:text-xl">
                Excellent customer service
              </p>
              <p className="mt-2 text-sm text-gray-700 sm:text-base md:text-lg">
                ทีมงานของเราพร้อมให้คำปรึกษาและดูแลคุณอย่างมืออาชีพ
                เราจะให้การสนับสนุนคุณตลอดกระบวนการซื้อประกัน
                และช่วยเหลือในกรณีที่คุณต้องการคำแนะนำเพิ่มเติมเกี่ยวกับแผนประกัน
              </p>
            </div>
          </div>
          <div className="relative bg-pastel-pink p-6 sm:p-8 rounded-lg shadow-lg">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-2 sm:text-3xl md:text-3xl">
                ราคาที่คุ้มค่า
              </h3>
              <p className="text-base font-medium text-gray-900 sm:text-lg md:text-xl">
                Worth the price
              </p>
              <p className="mt-2 text-sm text-gray-700 sm:text-base md:text-lg">
                เรานำเสนอประกันภัยที่มีราคาแข่งขันและคุ้มค่ากับเงินที่คุณจ่ายไป
                ด้วยแผนประกันที่หลากหลายและราคาที่เหมาะสม
                คุณจะสามารถเลือกแผนที่ตรงตามความต้องการและงบประมาณของคุณได้อย่างง่ายดาย
              </p>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
