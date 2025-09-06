export const fetchArticleBySlug = async (slug: string) => {
  const decodedSlug = decodeURIComponent(slug);
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}article/get-article-by-name?article_name=${encodeURIComponent(decodedSlug)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch article");
  }

  const data = await response.json();
  return data[0];
};

export const fetchRecommendedArticles = async () => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}article/get-article`);

  if (!response.ok) {
    throw new Error("Failed to fetch recommended articles");
  }

  const data = await response.json();
  return data;
};

// ฟังก์ชันใหม่สำหรับดึงข้อมูลใน SSR
export const fetchArticleData = async (slug: string) => {
  const article = await fetchArticleBySlug(slug);
  const recommendedArticles = await fetchRecommendedArticles();
  return { article, recommendedArticles };
};



