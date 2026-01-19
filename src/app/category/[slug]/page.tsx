import { notFound } from 'next/navigation';
import { getArticlesByCategory, categories } from '@/lib/data';
import { ArticleCard } from '@/components/article-card';

type CategoryPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return categories.map(category => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const category = categories.find(c => c.slug === params.slug);
  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }
  return {
    title: `${category.name} | Elegance Reader`,
    description: `Articles in the ${category.name} category.`,
  };
}


export default function CategoryPage({ params }: CategoryPageProps) {
  const category = categories.find(c => c.slug === params.slug);
  const filteredArticles = getArticlesByCategory(params.slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-4xl font-headline font-bold">{category.name}</h1>
        <p className="mt-2 text-muted-foreground">
          {`Browsing articles in the "${category.name}" category.`}
        </p>
      </div>
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="flex h-64 flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card p-8 text-center">
          <h2 className="text-2xl font-headline font-semibold">No Articles Found</h2>
          <p className="mt-2 text-muted-foreground">
            There are currently no articles in this category.
          </p>
        </div>
      )}
    </div>
  );
}
