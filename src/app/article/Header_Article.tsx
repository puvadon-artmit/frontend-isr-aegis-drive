"use client"; 
import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation"; 
import { Provider } from 'react-redux';
import store from '../store/store';
import { IntlProvider } from 'react-intl'; 
import nev_en from "../../../public/locales/en/nevbar.json";
import nev_th from "../../../public/locales/th/nevbar.json";
import messages_en from "../../../public/locales/en/common.json";
import messages_th from "../../../public/locales/th/common.json";
import Navbar from "../components/Nevbar";
import IconArticle from '../image/article/writing.png'
import Image from "next/image"; 

interface TypeArticle {
  ArticleID: string;
  ArticleName: string;
  ArticleType: string;
  ArticleImage: string;
  CreatedAt: string;
  Status: string;
  Contents: string[];
}

interface HeaderArticleProps {
  articles: TypeArticle[];
  articleslifestyle: TypeArticle[];
  articlescontentcar: TypeArticle[];
}

import dynamic from 'next/dynamic';

const ContentArticle = dynamic(() => import("./Content_Article"), { suspense: true });
const ContentLifestyle = dynamic(() => import("./Content_Lifestyle"), { suspense: true });
const ContentFuncarfacts = dynamic(() => import("./Content_Funcarfacts"), { suspense: true });

const messages = {
  en: { ...messages_en, ...nev_en },
  th: { ...messages_th, ...nev_th },
};

export default function Header_Article({ articles, articleslifestyle, articlescontentcar }: HeaderArticleProps) {
  const [locale, setLocale] = useState<"en" | "th">("th");

  useEffect(() => {
    const getCookieValue = (name: string): string | null => {
      const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
      return match ? decodeURIComponent(match[2]) : null;
    };

    const savedLocale = getCookieValue("locale") as "en" | "th" | null;
    if (savedLocale) {
      setLocale(savedLocale); // ถ้ามีค่าใน Cookie ให้ตั้งเป็นค่านั้น
    }
  }, []);

  return (
    <IntlProvider locale={locale} messages={messages[locale]}>
      <Provider store={store}>
        <React.Suspense fallback={<div>Loading...</div>}>
          <Navbar />
          
          <div className="flex flex-col items-center mt-8 mb">
            <SearchParamsButtons />
            <ContentWrapper articles={articles} articleslifestyle={articleslifestyle} articlescontentcar={articlescontentcar} />
          </div>
        </React.Suspense>
      </Provider>
    </IntlProvider>
  );
}

const ContentWrapper = ({ articles, articleslifestyle, articlescontentcar }: { articles: TypeArticle[], articleslifestyle: TypeArticle[], articlescontentcar: TypeArticle[] }) => {
  const searchParams = useSearchParams(); 
  const type = searchParams ? searchParams.get("type") : null;

  return (
    <React.Suspense fallback={<div>Loading content...</div>}>
      <ContentBasedOnType 
        type={type} 
        articles={articles} 
        articleslifestyle={articleslifestyle} 
        articlescontentcar={articlescontentcar} 
      />
    </React.Suspense>
  );
};

const SearchParamsButtons = () => {
  const searchParams = useSearchParams(); 
  const type = searchParams ? searchParams.get("type") : null; 

  const getButtonClass = (buttonType: string) => {
    return type === buttonType
      ? "py-2 px-5 me-2 mb-2 text-sm font-medium text-white bg-[#02345d] rounded-full border border-gray-200 focus:z-10 focus:ring-4 focus:ring-gray-100"
      : "py-2 px-5 me-2 mb-2 text-sm font-medium text-gray-900 bg-white rounded-full border border-gray-200 hover:bg-[#02345d] hover:text-white focus:z-10 focus:ring-4 focus:ring-gray-100";
  };

  return (
    <div>
<div className="mt-24 mb-8">
  <div className="flex items-center justify-center space-x-2">
    <Image
      src={IconArticle}
      alt="ไอคอนบทความ"
      height={20}
      width={100}
      className="h-12 w-12 mr-2"
    />
       <h1 className="text-3xl font-semibold text-black">บทความทั้งหมด</h1>
  </div>
</div>
      <div className="flex justify-center">
     
        <button
          type="button"
          className={getButtonClass("highlighted")}
          onClick={() => window.location.href = "/article?type=highlighted"} 
        >
          บทความเด่น
        </button>
        <button
          type="button"
          className={getButtonClass("car-facts")}
          onClick={() => window.location.href = "/article?type=car-facts"}
        >
          เรื่องรถน่ารู้
        </button>
        <button
          type="button"
          className={getButtonClass("lifestyle")}
          onClick={() => window.location.href = "/article?type=lifestyle"}
        >
          ไลฟ์สไตล์
        </button>
      </div>   
    </div>
  );
};

interface ContentBasedOnTypeProps {
  type: string | null; 
  articles: TypeArticle[]; 
  articleslifestyle: TypeArticle[]; 
  articlescontentcar: TypeArticle[]; 
}

const ContentBasedOnType: React.FC<ContentBasedOnTypeProps> = ({ type, articles, articleslifestyle, articlescontentcar }) => {
  return (
    <>
      {type === "highlighted" && <ContentArticle articles={articles} />}
      {type === "car-facts" && <ContentFuncarfacts articlescontentcar={articlescontentcar} />}
      {type === "lifestyle" && <ContentLifestyle articleslifestyle={articleslifestyle} />}
    </>
  );
};
