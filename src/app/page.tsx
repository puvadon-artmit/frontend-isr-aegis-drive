import Header from "./home/Header";
import Choice_insurance from "./home/Choice_insurance";
import WhyChooseUs from "./home/WhyChooseUs";
import Footer from "./components/Footer";
import Review from "./home/Review";
import Allinsurance from "./home/Allinsurance";
import Header_NV from "./home/Header_NV";
import Article from "./home/Article";
import Image from "next/image";
import Cover from "./image/cover/bg.jpg";
import CoverMobile from "./image/cover/bg_mobile.png";
import Ouradvantages from "./home/Ouradvantages";
import Header_SR from "./home/Header_SR";
import { GetArticles } from "./article/server/get-articles";
import { GetReview } from "./home/server/get-review";
import { TypeArticle } from "./article/types/type-article";
import { TypeReview } from "./home/types/type-review";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getMetadata } from "./home/GenerateMetadata";
import AcceptCookies from "./components/Accept_cookies";
import "./css/background.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = cookies().get("locale")?.value || "th";
  const metadata = getMetadata(locale as "en" | "th");

  return {
    title: metadata.title,
    description: metadata.description,
  };
}

export const revalidate = 60;

const Home = async () => {
  let review: TypeReview[] = [];
  let articles: TypeArticle[] = [];
  let error: string | null = null;

  try {
    articles = await GetArticles();
  } catch (err) {
    error = (err as Error).message || "ไม่สามารถดึงข้อมูลบทความได้";
    console.log(err);
  }

  try {
    review = await GetReview();
  } catch (err) {
    error = (err as Error).message || "ไม่สามารถดึงข้อมูลรีวิวได้";
    console.log(err);
  }

  if (error) {
    return <div className="text-red-500 text-center">{error}</div>;
  }

  return (
    <main>
      <div className="bg-gradient-to-b from-[#00213B] to-[#022f8f] h-auto relative">
        {/* <Image
          src={Cover}
          alt="Team Background"
          fill
          className="absolute inset-0 object-cover opacity-30"
        /> */}

        <Image
          src={Cover}
          alt="Team Background"
          fill
          className="absolute inset-0 object-cover opacity-30 pt-[70px] hidden md:block no-drag"
        />

        <Image
          src={CoverMobile}
          alt="Mobile Background"
          fill
          className="absolute inset-0 object-cover opacity-30 pt-[40px] block md:hidden no-drag"
        />

        <Header_SR />
        <Header_NV />
        <div className="relative sm:top-8 mb-[60px] 2xl:mb-[260px]">
          <Header />
        </div>
        <div className="relative sm:top-16 p-10 md:p-0 sm:p-0">
          <Choice_insurance />
        </div>
      </div>
      <WhyChooseUs />
      <Allinsurance />
      <Ouradvantages />
      <Review review={review} />
      <Article articles={articles} />
      <Footer />
    </main>
  );
};

export default Home;
