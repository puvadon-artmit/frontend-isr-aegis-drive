import Image from "next/image";
import ReactMarkdown from "react-markdown";
import Container from "@mui/material/Container";
import moment from 'moment';
import 'moment/locale/th';
import { fetchArticleBySlug, fetchRecommendedArticles } from '../../server/get-content';
import Header from "./Header";
import Content from "./Content";

export const revalidate = 60;

const ArticlePage = async ({ params }: { params: { slug: string } }) => {

  let article: Article | null = null;
  let recommendedArticles: RecommendedArticle[] = [];
  try {
    article = await fetchArticleBySlug(params.slug);
    recommendedArticles = await fetchRecommendedArticles();
  } catch (error) {
    return <div>ไม่สามารถโหลดข้อมูลบทความได้</div>;
  }

  if (!article) {
    return <div>ไม่พบข้อมูลบทความ</div>;
  }

  return (

    <div>
      <Header />
    <div className="flex flex-col items-center justify-center">
      <div className="w-full bg-gradient-to-b from-blue-600 to-[#02345d] py-56">
        <Container maxWidth="lg">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center">
            {article.ArticleName}
          </h1>
        </Container>
        <p className="text-center text-white mt-4">
          ข่าวสารเมื่อ | {moment(article.CreatedAt).format('LL')}
        </p>
      </div>

      <div className="bg-gray-50 p-8 rounded-lg shadow-lg w-full max-w-6xl -mt-28">
        <Container maxWidth="xl">
          <div className="flex justify-center">
            <Image
              width={800}
              height={400}
              src={article.ArticleImage}
              alt={article.ArticleName}
              className="mb-8 rounded-lg shadow-lg"
            />
          </div>

          <div>
          <Content contents={article.Contents} />
          </div>

          <div className="mt-10 w-full max-w-6xl">
            <h2 className="text-2xl font-bold text-center text-black">บทความที่เกี่ยวข้อง</h2>
            <hr className="w-48 h-1 mx-auto bg-gray-200 border-0 rounded mt-4 mb-4"></hr>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {recommendedArticles
                .sort(() => Math.random() - 0.5)
                .slice(0, 3)
                .map((recommendedArticle: RecommendedArticle) => (
                  <div key={recommendedArticle.ArticleName} className="bg-white shadow-lg rounded-lg overflow-hidden">
                    <Image
                      width={400}
                      height={200}
                      src={recommendedArticle.ArticleImage}
                      alt={recommendedArticle.ArticleName}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="text-lg font-semibold text-black">{recommendedArticle.ArticleName}</h3>
                      <p className="text-gray-600">{new Date(recommendedArticle.CreatedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </Container>
      </div>
    </div>
    </div>
  );
};

export default ArticlePage;
