import { articles } from '@/lib/data';
import { ArticleCard } from '@/components/article-card';

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-4xl font-headline font-bold">All Articles</h1>
        <p className="mt-2 text-muted-foreground">
          Your curated feed of the latest stories and insights.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {articles.map(article => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
