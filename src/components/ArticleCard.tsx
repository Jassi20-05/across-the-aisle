import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface Article {
  id: string;
  title: string;
  summary: string;
  source: string;
  bias: "liberal" | "conservative";
  url: string;
  relevanceScore?: number;
}

interface ArticleCardProps {
  article: Article;
}

export const ArticleCard = ({ article }: ArticleCardProps) => {
  const biasConfig = {
    liberal: {
      icon: "🔵",
      label: "Liberal",
      className: "bias-liberal"
    },
    conservative: {
      icon: "🔴", 
      label: "Conservative",
      className: "bias-conservative"
    }
  };

  const bias = biasConfig[article.bias];

  return (
    <article className="article-card">
      <div className="space-y-4">
        {/* Header with bias indicator */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">{article.source}</span>
          <div className="flex items-center gap-2">
            {article.relevanceScore && (
              <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                {article.relevanceScore >= 80 ? '🔥' : article.relevanceScore >= 60 ? '⭐' : '✓'} 
                {article.relevanceScore}%
              </span>
            )}
            <span className={`bias-label ${bias.className}`}>
              {bias.icon} {bias.label}
            </span>
          </div>
        </div>

        {/* Article content */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold leading-tight line-clamp-3">
            {article.title}
          </h3>
          
          <p className="text-muted-foreground leading-relaxed line-clamp-3">
            {article.summary}
          </p>
        </div>

        {/* Read more button */}
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full group"
          onClick={() => window.open(article.url, '_blank', 'noopener,noreferrer')}
        >
          Read More
          <ExternalLink className="ml-2 h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
        </Button>
      </div>
    </article>
  );
};