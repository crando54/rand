import clientPromise from '@/lib/mongodb';
import Navbar from '@/components/shared/Navbar';
import Link from 'next/link';
import { format } from 'date-fns';

// This makes the page update every 60 seconds if there's new content
export const revalidate = 60;

async function getArticles() {
  const client = await clientPromise;
  const db = client.db("randomous");
  const articles = await db.collection("articles")
    .find({ status: 'published' }) // Only show published ones
    .sort({ publishedAt: -1 })    // Newest first
    .toArray();
  return articles;
}

export default async function Home() {
  const articles = await getArticles();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="max-w-2xl mx-auto px-6 pt-32 pb-20">
        <header className="mb-16 space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">The Randomous Feed</h1>
          <p className="text-surface-300 text-lg">Insights on Marketing, SEO, and the AI revolution.</p>
        </header>

        <div className="space-y-12">
          {articles.length === 0 ? (
            <p className="text-surface-300 italic">No articles published yet.</p>
          ) : (
            articles.map((article: any) => (
              <article key={article._id.toString()} className="group cursor-pointer">
                <Link href={`/article/${article.slug}`}>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-sm text-surface-300">
                      <span className="font-bold text-white">Randomous Admin</span>
                      <span>•</span>
                      <span>{format(new Date(article.publishedAt), 'MMM dd, yyyy')}</span>
                    </div>
                    
                    <h2 className="text-2xl font-bold group-hover:text-surface-300 transition-colors leading-snug">
                      {article.title}
                    </h2>
                    
                    <p className="text-surface-300 line-clamp-3 leading-relaxed">
                      {article.description || "Click to read the full insight..."}
                    </p>
                    
                    <div className="pt-2">
                      <span className="text-sm font-medium text-white/40 group-hover:text-white transition-colors">
                        Read more →
                      </span>
                    </div>
                  </div>
                </Link>
                {/* Visual Separator - very subtle elevation instead of a line */}
                <div className="h-[1px] w-full bg-white/5 mt-12" />
              </article>
            ))
          )}
        </div>
      </div>
    </main>
  );
}