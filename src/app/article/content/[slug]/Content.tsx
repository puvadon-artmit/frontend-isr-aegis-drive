import React from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";  
import Image from "next/image";

type ContentProps = {
  contents: string[];
};

export default function Content({ contents }: ContentProps) {
  return (
    <div className="mt-4">
      {contents.map((content, index) => (
        <div key={index} className="text-black">
          <ReactMarkdown
            rehypePlugins={[rehypeRaw]} 
            components={{
              img: ({ node, ...props }) => (
                <Image
                  src={props.src || ""}
                  alt={props.alt || ""}
                  width={600}
                  height={300}
                  className="object-contain rounded-lg shadow-lg mb-4"
                />
              ),
              h1: ({ node, ...props }) => (
                <h1 className="text-3xl sm:text-4xl" {...props} />
              ),
              h2: ({ node, ...props }) => (
                <h2 className="text-2xl sm:text-3xl" {...props} />
              ),
              h3: ({ node, ...props }) => (
                <h3 className="text-xl sm:text-2xl" {...props} />
              ),
              h4: ({ node, ...props }) => (
                <h4 className="text-lg sm:text-xl" {...props} />
              ),
              a: ({ node, ...props }) => (
                <a
                  {...props}
                  className="text-blue-500 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {props.children}
                </a>
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      ))}
    </div>
  );
}
