import React, { useState } from "react";
import { Pagination, CircularProgress } from "@mui/material";
import Image from "next/image"; 
import { Box } from "@mui/material";
import Link from 'next/link';

interface Article {
  ArticleID: string;
  ArticleName: string;
  ArticleType: string;
  ArticleImage: string;
  CreatedAt: string;
  Status: string;
  Contents: string[];
}

interface ContentArticleProps {
  articleslifestyle: Article[]; 
}

export default function Content_Lifestyle({ articleslifestyle }: ContentArticleProps) {
  const [page, setPage] = useState<number>(1);
  const articlesPerPage = 6;

  const indexOfLastArticle = page * articlesPerPage;
  const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
  const currentArticles = articleslifestyle.slice(
    indexOfFirstArticle,
    indexOfLastArticle
  );
  const totalPages = Math.ceil(articleslifestyle.length / articlesPerPage);

  return (
    <div className="p-4">
      {articleslifestyle.length === 0 ? (
        <div className="text-red-500 text-center">ไม่มีบทความให้แสดง</div>
      ) : (
        <>
          <Box className="bg-white p-2 rounded-lg shadow-sm max-w-4xl mx-auto"> 
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              
              {currentArticles.map((article) => (
                <Box
                  key={article.ArticleID}
                  className="bg-gray-50 shadow-md rounded-lg hover:shadow-lg transition duration-300 overflow-hidden flex flex-col m-2"
                >
                  <Link href={`/article/content/${encodeURIComponent(article.ArticleName)}`} key={article.ArticleID}>
                  <div className="relative h-48 w-full flex-shrink-0"> 
                  <Image
                      src={article.ArticleImage}
                      alt={article.ArticleName}
                      fill
                      style={{ objectFit: "cover" }}
                      className="object-cover"
                      loading="lazy"
                    />

                            {/* <Image
                            src={article.ArticleImage}
                            alt={article.ArticleName}
                            height={700}
                            width={700}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                            style={{
                              width: "100%",
                              height: "auto",
                            }}
                            priority
                          /> */}
                  </div>
                  <div className="p-2 flex-grow flex flex-col">
                  <p className="text-[#82a96a] text-sm mb-2">
                    {article.ArticleType}
                  </p>
                    <h2 className="font-semibold text-base text-black mb-4">
                      {article.ArticleName}
                    </h2>
                    <div className="mt-auto">
                      <p className="text-gray-500 text-sm">
                        วันที่สร้าง:{" "}
                        {new Date(article.CreatedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  </Link>
                </Box>
              ))}
            </div>
          </Box>

          <div className="flex justify-center mt-4">
            <Pagination
              count={totalPages}
              page={page}
              onChange={(event, value) => setPage(value)}
              color="primary"
            />
          </div>
        </>
      )}
    </div>
  );
}
