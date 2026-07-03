import clientPromise from '@/lib/mongodb';
import Navbar from '@/components/shared/Navbar';
import { format } from 'date-fns';
import { notFound } from 'next/navigation';

export const runtime = 'edge';
async function getArticle(slug: string) {
  const client = await clientPromise;
  const db = client.db("randomous");
  // Find the article where the slug matches
  const article = await db.collection("articles").findOne({ slug: slug });
  return article;
}

// We add 'async' to the function and 'await' the params
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  console.log("Requested Slug:", slug); // This will show in your terminal

  const article: any = await getArticle(slug);

  // If no article is found in MongoDB, show 404
  if (!article) {
    console.log("Article not found in database for slug:", slug);
    notFound();
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <article className="max-w-2xl mx-auto px-6 pt-32 pb-20">
        <header className="mb-12 space-y-6">
          <div className="flex items-center space-x-3 text-sm text-surface-300">
            <span className="font-bold text-white uppercase tracking-widest text-xs">Article</span>
            <span>•</span>
            <span className="text-xs">{format(new Date(article.publishedAt), 'MMMM dd, yyyy')}</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-tighter">
            {article.title}
          </h1>

          {article.description && (
            <p className="text-xl text-surface-300 leading-relaxed italic">
              {article.description}
            </p>
          )}
        </header>

        {/* Article Body */}
        <div 
          className="prose prose-invert prose-lg max-w-none 
          prose-headings:font-bold prose-headings:tracking-tight
          prose-p:leading-relaxed prose-p:text-surface-300
          prose-img:rounded-[32px] prose-img:shadow-premium"
          dangerouslySetInnerHTML={{ __html: article.content }} 
        />

        <footer className="mt-20 pt-10 border-t border-white/5">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 rounded-full bg-surface-200" />
            <div>
              <p className="text-sm font-bold">Randomous Admin</p>
              <p className="text-xs text-surface-300">Digital Strategist & Editor</p>
            </div>
          </div>
        </footer>
      </article>
    </main>
  );
}