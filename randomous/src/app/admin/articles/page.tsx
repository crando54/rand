import Link from 'next/link';
import clientPromise from '@/lib/mongodb';
import { Plus, FileText, Calendar, Trash2, ExternalLink } from 'lucide-react';
import { PremiumCard } from '@/components/ui/PremiumCard';
import { format } from 'date-fns';
import DeleteButton from '@/components/dashboard/DeleteButton'; // We will create this next

async function getArticles() {
  const client = await clientPromise;
  const db = client.db("randomous");
  const articles = await db.collection("articles")
    .find({})
    .sort({ createdAt: -1 })
    .toArray();
  return articles;
}

export default async function ArticlesList() {
  const articles = await getArticles();

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Articles</h2>
          <p className="text-surface-300 mt-1">Manage your {articles.length} posts.</p>
        </div>
        <Link href="/admin/articles/new" className="bg-white text-black px-6 py-3 rounded-full font-bold hover:opacity-90 transition-all flex items-center space-x-2">
          <Plus size={20} />
          <span>New Article</span>
        </Link>
      </div>

      <div className="space-y-4">
        {articles.length === 0 ? (
          <PremiumCard>
            <div className="text-center py-20 text-surface-300">
              <FileText size={48} className="mx-auto mb-4 opacity-20" />
              <p>No articles yet.</p>
            </div>
          </PremiumCard>
        ) : (
          articles.map((article: any) => (
            <PremiumCard key={article._id.toString()} className="flex items-center justify-between group">
              <div className="flex items-center space-x-4">
                <div className={`w-2 h-2 rounded-full ${
                  article.status === 'published' ? 'bg-green-500' : 
                  article.status === 'scheduled' ? 'bg-blue-500' : 'bg-yellow-500'
                }`} />
                <div>
                  <h3 className="font-bold text-lg">{article.title}</h3>
                  <div className="flex items-center space-x-3 text-xs text-surface-300 mt-1">
                    <span className="uppercase">{article.status}</span>
                    <span>•</span>
                    <span>{format(new Date(article.publishedAt), 'MMM dd, yyyy')}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Link 
                  href={`/article/${article.slug}`} 
                  target="_blank"
                  className="p-2 hover:bg-white/10 rounded-lg text-surface-300"
                >
                  <ExternalLink size={18} />
                </Link>
                <DeleteButton id={article._id.toString()} />
              </div>
            </PremiumCard>
          ))
        )}
      </div>
    </div>
  );
}