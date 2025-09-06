import type { Metadata } from "next";
import { cookies } from "next/headers"; 
import Header_Article from "./Header_Article";
import { getMetadata } from "./GenerateMetadata";
import { GetArticles, GetArticleLifestyle, GetContentcar } from "./server/get-articles";
import { TypeArticle } from "./types/type-article";

export const revalidate = 60; // ISR ทุก 60 วินาที

export async function generateMetadata(): Promise<Metadata> {
  const locale = cookies().get("locale")?.value || "th"; 
  const metadata = getMetadata(locale as "en" | "th");

  return {
    title: metadata.title,
    description: metadata.description,
  };
}

export default async function Page() {
  const articles: TypeArticle[] = await GetArticles();
  const articleslifestyle: TypeArticle[] = await GetArticleLifestyle();
  const articlescontentcar: TypeArticle[] = await GetContentcar();

  return (
    <Header_Article
      articles={articles}
      articleslifestyle={articleslifestyle}
      articlescontentcar={articlescontentcar}
    />
  );
}
