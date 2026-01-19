'use client';

import { useState } from 'react';
import type { Article } from '@/lib/data';
import { summarizeArticle } from '@/ai/flows/article-summary';
import { useSavedArticles } from '@/hooks/use-saved-articles';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Bookmark,
  Sparkles,
  LoaderCircle,
  Plus,
  Minus,
  FileText,
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';

type ArticleViewProps = {
  article: Article;
};

const fontSizes = ['text-base', 'text-lg', 'text-xl', 'text-2xl'];

export default function ArticleView({ article }: ArticleViewProps) {
  const { isArticleSaved, addArticle, removeArticle } = useSavedArticles();
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [fontSizeIndex, setFontSizeIndex] = useState(1);
  const { toast } = useToast();

  const saved = isArticleSaved(article.id);

  const handleSaveToggle = () => {
    if (saved) {
      removeArticle(article.id);
      toast({ title: 'Article removed from saved' });
    } else {
      addArticle(article.id);
      toast({ title: 'Article saved' });
    }
  };

  const handleGenerateSummary = async () => {
    setIsLoadingSummary(true);
    try {
      const result = await summarizeArticle({
        articleContent: article.content,
        estimatedReadingTime: article.estimatedReadingTime,
      });
      setSummary(result.summary);
    } catch (error) {
      console.error('Error generating summary:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not generate summary.',
      });
    } finally {
      setIsLoadingSummary(false);
    }
  };

  const increaseFontSize = () => {
    setFontSizeIndex(prev => Math.min(prev + 1, fontSizes.length - 1));
  };

  const decreaseFontSize = () => {
    setFontSizeIndex(prev => Math.max(prev - 1, 0));
  };

  return (
    <TooltipProvider>
      <div className="sticky top-0 z-10 -mx-2 mb-6 flex items-center justify-end gap-2 bg-background/80 p-2 backdrop-blur-md">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              onClick={decreaseFontSize}
              disabled={fontSizeIndex === 0}
            >
              <Minus className="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Decrease font size</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              onClick={increaseFontSize}
              disabled={fontSizeIndex === fontSizes.length - 1}
            >
              <Plus className="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Increase font size</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline" size="icon" onClick={handleSaveToggle}>
              <Bookmark
                className={cn('size-4', {
                  'fill-accent text-accent': saved,
                })}
              />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{saved ? 'Unsave article' : 'Save article'}</p>
          </TooltipContent>
        </Tooltip>
      </div>

      {article.estimatedReadingTime > 5 && !summary && (
        <Alert className="mb-8 border-accent">
          <Sparkles className="h-4 w-4 text-accent" />
          <AlertTitle className="font-headline text-accent">
            Smart Summary
          </AlertTitle>
          <AlertDescription>
            This is a long read. Would you like an AI-generated summary?
            <Button
              variant="link"
              className="ml-2 px-1 text-accent"
              onClick={handleGenerateSummary}
              disabled={isLoadingSummary}
            >
              {isLoadingSummary ? (
                <>
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate Summary'
              )}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {summary && (
        <Alert variant="default" className="mb-8">
          <FileText className="h-4 w-4" />
          <AlertTitle className="font-headline">AI Summary</AlertTitle>
          <AlertDescription className="prose-sm dark:prose-invert">
            {summary}
          </AlertDescription>
        </Alert>
      )}

      {summary && <Separator className="my-8" />}

      <div
        className={cn(
          'prose prose-lg max-w-none dark:prose-invert',
          'prose-headings:font-headline prose-headings:text-foreground',
          'prose-p:text-foreground/90',
          'prose-a:text-accent prose-a:transition-colors hover:prose-a:text-foreground',
          'prose-strong:text-foreground',
          'prose-blockquote:border-accent prose-blockquote:text-muted-foreground',
          fontSizes[fontSizeIndex]
        )}
      >
        {article.content.split('\n\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </TooltipProvider>
  );
}
