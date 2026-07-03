export function generateArticleSchema(article: any) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.seoTitle || article.title,
    "description": article.description,
    "author": {
      "@type": "Person",
      "name": "Randomous Admin" // You can change this later
    },
    "datePublished": article.publishedAt,
    "image": article.featuredImage || ""
  };
}