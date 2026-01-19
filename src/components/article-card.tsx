'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Bookmark } from 'lucide-react';
import type { Article } from '@/lib/data';
import { useSavedArticles } from '@/hooks/use-saved-articles';
import { cn } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

type ArticleCardProps = {
  article: Article;
};

export function ArticleCard({ article }: ArticleCardProps) {
  const { isArticleSaved, addArticle, removeArticle, isLoading } =
    useSavedArticles();
  const saved = isArticleSaved(article.id);

  const handleSaveToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (saved) {
      removeArticle(article.id);
    } else {
      addArticle(article.id);
    }
  };

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
      <Link href={`/article/${article.id}`} className="group">
        <div className="overflow-hidden">
          <Image
            src={article.image.imageUrl}
            alt={article.image.description}
            width={600}
            height={400}
            className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={article.image.imageHint}
          />
        </div>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="font-semibold">
              {article.category}
            </Badge>
          </div>
          <CardTitle className="pt-4 font-headline text-2xl group-hover:text-accent">
            {article.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{article.snippet}</p>
        </CardContent>
      </Link>
      <CardFooter className="mt-auto flex items-center justify-between bg-secondary/30 p-4">
        <div className="text-sm text-muted-foreground">
          <p className="font-semibold">{article.author}</p>
          <p>{article.date}</p>
        </div>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleSaveToggle}
              disabled={isLoading}
              aria-label={saved ? 'Unsave article' : 'Save article'}
            >
              <Bookmark
                className={cn(
                  'size-5 text-muted-foreground transition-colors hover:text-accent',
                  {
                    'fill-accent text-accent': saved,
                  }
                )}
              />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{saved ? 'Unsave Article' : 'Save Article'}</p>
          </TooltipContent>
        </Tooltip>
      </CardFooter>
    </Card>
  );
}
