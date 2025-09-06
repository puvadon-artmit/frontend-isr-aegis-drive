interface Article {
    ArticleImage: string;
    ArticleName: string;
    CreatedAt: string;
  }
  
  interface ArticleProps {
    articles: Article[];
  }