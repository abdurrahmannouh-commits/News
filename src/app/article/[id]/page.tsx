import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getArticleById, articles } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import ArticleView from './article-view';

type ArticlePageProps = {
  params: {
    id: string;
  };
};

export function generateStaticParams() {
  return articles.map(article => ({
    id: article.id,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const article = getArticleById(params.id);
  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }
  return {
    title: `${article.title} | Elegance Reader`,
    description: article.snippet,
  };
}


export default function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticleById(params.id);

  if (!article) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl">
      <header className="mb-8">
        <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
          <Badge variant="outline">{article.category}</Badge>
          <span>{article.date}</span>
          <span>&bull;</span>
          <span>{article.estimatedReadingTime} min read</span>
        </div>
        <h1 className="mb-4 font-headline text-4xl font-bold leading-tight md:text-5xl">
          {article.title}
        </h1>
        <p className="text-lg text-muted-foreground">
          By <span className="font-semibold text-foreground">{article.author}</span> for{' '}
          <span className="font-semibold text-foreground">{article.publication}</span>
        </p>
      </header>

      <div className="mb-8 overflow-hidden rounded-lg shadow-lg">
        <Image
          src={article.image.imageUrl}
          alt={article.image.description}
          width={1200}
          height={675}
          className="aspect-video w-full object-cover"
          priority
          data-ai-hint={article.image.imageHint}
        />
      </div>

      <ArticleView article={article} />
    </article>
  );
}
