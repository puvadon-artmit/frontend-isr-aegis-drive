"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import StarFilled from "../image/icon_home/star.png";
import StarEmpty from "../image/icon_home/starW.png";
import Feedback from "../image/icon_home/feedback.png";
import { TypeReview } from "./types/type-review";
import "../css/star.css";
import "../css/card-review.css";
import "../css/button-wicked.css";

interface ReviewProps {
  review?: TypeReview[];
}

const Review = ({ review = [] }: ReviewProps) => {
  const [formattedReviews, setFormattedReviews] = useState<TypeReview[]>([]);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const formatted = review.map((item) => ({
      ...item,
      createdAt: new Date(item.createdAt).toLocaleDateString(),
    }));
    setFormattedReviews(formatted);
  }, [review]);

  return (
    <div className="py-8 px-4 relative sm:px-6 lg:px-8 bg-gradient-to-b from-[#02345d] to-[#02345d] mt-20 sm:mt-20 mb-10 sm:mb-10">
      <div className="max-w-7xl mx-auto">
        {/* เนื้อหา */}
        <div className="mb-16">
          <h2 className="text-2xl font-extrabold text-gray-200 mb-4 sm:text-4xl text-center">
            แชร์ประสบการณ์จากผู้ใช้บริการ
          </h2>
          <p className="text-sm text-gray-50 sm:text-lg text-center">
            อ่านความคิดเห็นจากลูกค้าที่เคยใช้บริการของเราและค้นหาว่าทำไมเรา
          </p>
          <p className="text-sm text-gray-50 sm:text-lg text-center">
            ถึงเป็นตัวเลือกที่ดีที่สุด!
          </p>
        </div>

        {/* รีวิว */}
        <div className="cards-container relative space-x-[2px] sm:space-x-[-40px]">
          {Array.isArray(formattedReviews) && formattedReviews.length > 0 ? (
            formattedReviews.map((reviewItem, index) => (
              <div
                key={index}
                className="card bg-white rounded-lg shadow-md p-4 flex flex-col items-center"
              >
                <Image
                  src={reviewItem.profile}
                  alt={reviewItem.name_user}
                  width={50}
                  height={50}
                  className="w-16 h-16 rounded-full object-cover"
                  priority
                />
                <span className="text-gray-500 text-xs mt-2">
                  {reviewItem.name_user}
                </span>

                <div className="flex justify-center items-center text-yellow-500 mt-2 mb-2">
                  {[...Array(reviewItem.rating)].map((_, i) => (
                    <Image
                      key={i}
                      src={StarFilled}
                      alt="Star"
                      width={20}
                      height={20}
                    />
                  ))}
                  {[...Array(5 - reviewItem.rating)].map((_, i) => (
                    <Image
                      key={i + reviewItem.rating}
                      src={StarEmpty}
                      alt="Star"
                      width={20}
                      height={20}
                    />
                  ))}
                </div>

                <p className="text-gray-700 text-sm mt-3 text-center">
                  {reviewItem.review_text}
                </p>
               
                <span className="text-gray-500 text-xs mt-4">
                  {reviewItem.createdAt}
                </span>

                <span className="absolute top-0 right-0  w-6 h-6  bg-[#888888] rounded-bl-lg">
                  <span className="absolute top-0 right-0 w-8 h-8 rotate-45 translate-x-1/2 -translate-y-1/2 bg-[#02345d] text-[#02345d] sm:text-white">
                  New</span>
                </span>
              </div>
            ))
          ) : (
            <p className="text-gray-200">ไม่มีรีวิวในขณะนี้</p>
          )}
        </div>

        <div className="flex justify-center mt-12 mb-16">
          <button
            type="button"
            onClick={handleClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="btn"
          >
            เลือกประกันที่เหมาะกับคุณ
          </button>
        </div>
      </div>
    </div>
  );
};

export default Review;
