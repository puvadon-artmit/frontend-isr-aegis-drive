"use client";
import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import moment from "moment";
import "moment/locale/th";
import Image from "next/image";
import Link from "next/link";

const Article: React.FC<ArticleProps> = ({ articles }) => {
  moment.locale("th");

  const [isDragging, setIsDragging] = useState(false);

  const settings = {
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    beforeChange: () => setIsDragging(true),
    afterChange: () => setIsDragging(false),
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3, slidesToScroll: 1 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="text-center">
      <p className="mt-1 text-2xl font-extrabold text-[#02345d] sm:text-3xl md:text-4xl lg:text-4xl drop-shadow-md">
  บทความดีๆ โดย ISR BY Aegis Drive
</p>

        <hr className="w-48 h-1 mx-auto my-4 bg-gray-200 border-0 rounded mb-6" />
      </div>
      <Slider {...settings}>
        {articles.map((article, index) => (
          <div className="p-2" key={index}>
            <Link
              href={`/article/content/${encodeURIComponent(
                article.ArticleName
              )}`}
            >
              <div
                className="rounded-lg shadow-lg overflow-hidden flex flex-col h-full cursor-pointer"
                onClick={(e) => {
                  if (isDragging) {
                    e.preventDefault(); // ป้องกันการคลิกถ้ากำลังลาก
                  }
                }}
              >
                <Image
                  src={article.ArticleImage}
                  alt={article.ArticleName}
                  width={500}
                  height={300}
                  className="w-full h-60 object-cover"
                />
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-lg text-black line-clamp-2">
                    {article.ArticleName}
                  </h3>
                  <p className="text-gray-600 text-xs mt-2">
                    {moment(article.CreatedAt).format("LL")}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Article;
