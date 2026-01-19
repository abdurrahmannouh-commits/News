'use client';

import { useSavedArticles } from '@/hooks/use-saved-articles';
import { articles } from '@/lib/data';
import { ArticleCard } from '@/components/article-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Bookmark } from 'lucide-react';

export default function SavedArticlesPage() {
  const { savedArticleIds, isLoading } = useSavedArticles();

  if (isLoading) {
    return (
      <div>
        <h1 className="text-4xl font-headline font-bold">Saved Articles</h1>
        <p className="mt-2 text-muted-foreground">
          Articles you have saved for later reading.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex flex-col space-y-3">
              <Skeleton className="h-[250px] w-full rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  const savedArticles = articles.filter(article =>
    savedArticleIds.includes(article.id)
  );

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-4xl font-headline font-bold">Saved Articles</h1>
        <p className="mt-2 text-muted-foreground">
          Articles you have saved for later reading.
        </p>
      </div>
      {savedArticles.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {savedArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="flex h-64 flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card p-8 text-center">
          <Bookmark className="mb-4 h-12 w-12 text-muted-foreground" />
          <h2 className="text-2xl font-headline font-semibold">No Saved Articles</h2>
          <p className="mt-2 text-muted-foreground">
            Click the bookmark icon on an article to save it for later.
          </p>
        </div>
      )}
    </div>
  );
}
