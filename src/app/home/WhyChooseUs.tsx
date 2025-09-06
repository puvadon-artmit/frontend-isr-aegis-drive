"use client";
import { motion } from "framer-motion";
import Shiba from "../image/icon_card/love.png";
import Wallet from "../image/icon_card/image.png";
import Protection from "../image/icon_card/protection.png";
import Image from "next/image";

const benefits = [
  {
    title: "หลากหลายแผนประกันภัย",
    description:
      "เรามีแผนประกันภัยที่หลากหลายสำหรับทุกความต้องการของคุณ\n" +
      "ไม่ว่าจะเป็นประกันภัยรถยนต์ ประกันภัยบ้าน หรือประกันภัยสุขภาพ\n" +
      "แผนของเราถูกออกแบบมาเพื่อให้ความคุ้มครองที่ครบถ้วนและเหมาะสมกับคุณ",
    icon: Protection,
    bgColor: "bg-pastel-blue",
  },

  {
    title: "บริการลูกค้าที่ยอดเยี่ยม",
    description:
      "ทีมงานของเราพร้อมให้คำปรึกษาและดูแลคุณอย่างมืออาชีพ\n" +
      "เราจะให้การสนับสนุนคุณตลอดกระบวนการซื้อประกัน\n" +
      "และช่วยเหลือในกรณีที่คุณต้องการคำแนะนำเพิ่มเติมเกี่ยวกับแผนประกัน",
    icon: Shiba,
    bgColor: "bg-pastel-pink",
  },

  {
    title: "ราคาที่คุ้มค่า",
    description:
      "เรานำเสนอประกันภัยที่มีราคาแข่งขันและคุ้มค่ากับเงินที่คุณจ่ายไป\n" +
      "ด้วยแผนประกันที่หลากหลายและราคาที่เหมาะสม\n" +
      "คุณจะสามารถเลือกแผนที่ตรงตามความต้องการและงบประมาณของคุณได้อย่างง่ายดาย",
    icon: Wallet,
    bgColor: "bg-pastel-yellow",
  },
];

export default function WhyChooseUs() {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 sm:mt-20 md:mt-20 ">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-base font-semibold text-[#02345d] tracking-wide uppercase mb-4 sm:text-lg md:text-xl lg:text-2xl">
          ประกันภัยที่ดีที่สุด
        </h2>
        <p className="mt-1 text-2xl font-extrabold text-black sm:text-3xl md:text-4xl lg:text-5xl mb-6">
          เลือกซื้อประกันภัยกับเรา
        </p>
        <p className="max-w-xl mt-5 mx-auto text-black text-lg mb-20 sm:text-xl md:text-xl lg:text-xl ">
          เรามอบความคุ้มครองที่คุณไว้วางใจได้
          พร้อมทั้งบริการที่เป็นเลิศในราคาที่คุณสามารถเข้าถึงได้
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className={`relative p-8 ${benefit.bgColor} rounded-lg shadow-xl`}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                scale: 1.05,
                boxShadow:
                  "0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08)",
              }}
            >
              <div className="absolute inset-x-0 top-[-30%] flex justify-center">
                <Image
                  src={benefit.icon.src}
                  alt={benefit.title}
                  width={80}
                  height={80}
                  className="w-20 h-20 absolute right-[-15px] z-[1] top-[65px] sm:top-[45px]"
                />
              </div>
              <div className="pt-8">
                <h3 className="text-2xl font-semibold text-[#02345d] mb-3">
                  {benefit.title}
                </h3>
                <p className="text-lg text-gray-700">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
