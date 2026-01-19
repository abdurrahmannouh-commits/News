'use server';

/**
 * @fileOverview An AI agent that summarizes articles based on their length.
 *
 * - summarizeArticle - A function that summarizes the article if it's long, otherwise returns the original article.
 * - ArticleSummaryInput - The input type for the summarizeArticle function.
 * - ArticleSummaryOutput - The return type for the summarizeArticle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ArticleSummaryInputSchema = z.object({
  articleContent: z
    .string()
    .describe('The content of the article to be summarized.'),
  estimatedReadingTime: z
    .number()
    .describe('The estimated reading time of the article in minutes.'),
});
export type ArticleSummaryInput = z.infer<typeof ArticleSummaryInputSchema>;

const ArticleSummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe('The summary of the article, or the original article if short.'),
});
export type ArticleSummaryOutput = z.infer<typeof ArticleSummaryOutputSchema>;

export async function summarizeArticle(
  input: ArticleSummaryInput
): Promise<ArticleSummaryOutput> {
  return summarizeArticleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'articleSummaryPrompt',
  input: {schema: ArticleSummaryInputSchema},
  output: {schema: ArticleSummaryOutputSchema},
  prompt: `You are a professional summarizer who provides concise summaries of articles.

  Article Content: {{{articleContent}}}
  Summary:`, // Just summarize the article content, if the article is short, it will not be summarized.
});

const summarizeArticleFlow = ai.defineFlow(
  {
    name: 'summarizeArticleFlow',
    inputSchema: ArticleSummaryInputSchema,
    outputSchema: ArticleSummaryOutputSchema,
  },
  async input => {
    if (input.estimatedReadingTime > 5) {
      // If the article is long, summarize it
      const {output} = await prompt(input);
      return {summary: output!.summary};
    } else {
      // If the article is short, return the original content
      return {summary: input.articleContent};
    }
  }
);
