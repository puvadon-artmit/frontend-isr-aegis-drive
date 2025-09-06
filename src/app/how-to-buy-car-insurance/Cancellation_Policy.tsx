"use client";
import { useUI } from "./UIContext";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import Privacy from "../image/how-to-buy/privacy.png";
import Image from "next/image";
import Link from "next/link";
import Footer from "../components/Footer";
import { motion, AnimatePresence } from "framer-motion";

export default function CancellationPolicy() {
  const { isOpenPolicy, togglePolicy } = useUI();

  return (
    <div>
      <div className="relative max-w-lg mx-auto p-4 border rounded-lg shadow-lg bg-white">
        {/* รูปภาพอยู่ริมขวาบน */}
        <div className="absolute top-[-20px] right-[-6px]">
          <Image
            src={Privacy}
            alt="Privacy Policy"
            width={50}
            height={40}
            className="rounded-md"
          />
        </div>

        <h2
          className="flex justify-between items-center text-xl font-bold cursor-pointer text-black mt-2"
          onClick={togglePolicy}
        >
          <span>
            นโยบายการยกเลิกคำสั่งซื้อ
            <br />
            และการคืนเงินประกันรถยนต์
          </span>
          {isOpenPolicy ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </h2>

        <AnimatePresence>
          {isOpenPolicy && (
            <motion.div
              initial={{ opacity: 0, translateY: 50 }}
              animate={{ opacity: 1, translateY: 0 }}
              exit={{ opacity: 0, translateY: 50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="mt-4 text-black space-y-4"
            >
              <div>
                <h3 className="font-semibold">
                  1. การยกเลิกก่อนเริ่มความคุ้มครอง
                </h3>
                <p>
                  ลูกค้าที่ต้องการยกเลิกการประกันภัยในกรณีที่กรมธรรม์ฯ
                  ยังไม่เริ่มความคุ้มครอง สามารถแจ้งขอยกเลิกกับศูนย์บริการลูกค้า
                  ISR BY Aegis Drive ทาง Line @ISR_BY_Aegis Drive หรือ โทร. 024 XXX XXXX 9802
                  โดยลูกค้าจะได้รับเงินค่าเบี้ยประกันภัยคืนเต็มจำนวน
                </p>
              </div>
              <div>
                <h3 className="font-semibold">
                  2. การยกเลิกหลังเริ่มความคุ้มครอง
                </h3>
                <p>
                  หากต้องการยกเลิกการประกันภัย หลังจากที่กรมธรรม์ฯ
                  เริ่มความคุ้มครองแล้ว
                  ลูกค้าสามารถแจ้งขอยกเลิกกับศูนย์บริการลูกค้า ISR BY Aegis Drive ทาง
                  Line @ISR_BY_Aegis Drive หรือ โทร. 024 XXX XXXX 9802
                  โดยจะได้รับเงินคืนตามอัตราที่ คปภ. กำหนด
                </p>
              </div>
              <div>
                <h3 className="font-semibold">3. ติดต่อเรา</h3>
                <p>
                  หากมีข้อสงสัยเพิ่มเติม ลูกค้าสามารถติดต่อเราได้ที่{" "}
                  <Link
                    href="/contact-us"
                    className="text-blue-500 underline hover:text-blue-700"
                  >
                    ที่นี่
                  </Link>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <h1 className="text-black text-center p-4">
        จ่ายปุ๊บคุ้มครองปั๊บ จะจ่ายเต็ม จ่ายผ่อน{" "}
        <span className="text-sky-600">“คุ้มครองเท่ากันนน”</span>{" "}
        ตั้งแต่จ่ายเสร็จงวดแรกจ้า
      </h1>
      <h1 className="text-black text-center pl-4 mb-16">
        แอด Line @ISR_BY_Aegis Drive ไว้ดูกรมธรรม์ และจ่ายบิลผ่าน QR Code ได้
      </h1>

      <Footer />
    </div>
  );
}
