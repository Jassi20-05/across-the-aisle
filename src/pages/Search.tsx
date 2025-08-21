import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";
import { CategoryChips } from "@/components/CategoryChips";
import { ArticleCard, Article } from "@/components/ArticleCard";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { ApiKeyInstructions } from "@/components/ApiKeyInstructions";

// Mock data as fallback - only used when API completely fails
const mockArticles = {
  liberal: [],
  conservative: []
};

// Real-time news fetching using Supabase Edge Function
const fetchRealNews = async (query: string): Promise<{ liberal: Article[], conservative: Article[] }> => {
  try {
    const { data, error } = await supabase.functions.invoke('fetch-news', {
      body: { query }
    });

    if (error) {
      console.error('Supabase function error:', error);
      throw new Error(typeof error === 'string' ? error : (error.message || 'Failed to connect to news service'));
    }

    if (data?.error) {
      console.error('News API Error:', data.error);
      throw new Error(typeof data.error === 'string' ? data.error : 'News service temporarily unavailable');
    }

    return {
      liberal: data?.liberal || [],
      conservative: data?.conservative || []
    };
  } catch (error: any) {
    console.error('Error fetching news:', error);
    throw new Error(error?.message || 'Failed to fetch news');
  }
};

const Search = () => {
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);
  const [articles, setArticles] = useState<{ liberal: Article[], conservative: Article[] } | null>(null);
  const [loading, setLoading] = useState(false);
  
  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get('q') || '';

  useEffect(() => {
    const fetchNews = async () => {
      if (query) {
        setLoading(true);
        setError(null);
        try {
          const newsData = await fetchRealNews(query);
          setArticles(newsData);
        } catch (err: any) {
          console.error('Failed to fetch news:', err);
          setError(err?.message || 'Failed to fetch news articles. Please try again.');
          setArticles({ liberal: [], conservative: [] });
        } finally {
          setLoading(false);
        }
      }
    };

    fetchNews();
  }, [query]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-subtle">
      <Header />
      
      <main className="flex-1">
        {/* Search section */}
        <div className="container py-8 space-y-6">
          <SearchBar />
          <CategoryChips />
          
          {/* Search Tips */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-2xl mx-auto">
            <div className="flex items-start space-x-3">
              <div className="text-blue-600 text-lg">💡</div>
              <div className="space-y-2">
                <h3 className="font-medium text-blue-900">Search Tips for Better Results</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Use specific names, places, or events (e.g., "Modi G20 summit" instead of "politics")</li>
                  <li>• Include relevant keywords (e.g., "Delhi air pollution" instead of "environment")</li>
                  <li>• Try different phrasings if you don't get relevant results</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Results section */}
        {query && (
          <div className="container pb-12">
            <div className="mb-8">
              <h1 className="text-2xl font-bold mb-2">
                Results for "{query}"
              </h1>
              <p className="text-muted-foreground">
                Showing liberal and conservative perspectives side-by-side
              </p>
              <div className="mt-2 text-sm text-muted-foreground">
                Articles are filtered for relevance to your search query. Only articles with high relevance scores are shown.
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <div className="ml-3 text-left">
                  <div className="text-muted-foreground font-medium">Searching for relevant articles...</div>
                  <div className="text-sm text-muted-foreground">Query: "{query}"</div>
                </div>
              </div>
            ) : error ? (
              <div className="text-center py-12 space-y-6">
                <div className="text-red-500">{error}</div>
                <div>
                  <button 
                    onClick={() => window.location.reload()}
                    className="text-primary hover:underline"
                  >
                    Try again
                  </button>
                </div>
                <div className="max-w-2xl mx-auto">
                  <ApiKeyInstructions />
                </div>
              </div>
            ) : articles && (articles.liberal.length > 0 || articles.conservative.length > 0) ? (
              <div className="grid md:grid-cols-2 gap-8">
                {/* Liberal Column */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="w-4 h-4 bg-liberal rounded-full"></div>
                    <h2 className="text-xl font-semibold">Liberal Perspective</h2>
                    <span className="text-sm text-muted-foreground">
                      ({articles.liberal.length} articles)
                    </span>
                  </div>
                  <div className="space-y-4">
                    {articles.liberal.map((article) => (
                      <ArticleCard key={article.id} article={article} />
                    ))}
                  </div>
                </div>

                {/* Conservative Column */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="w-4 h-4 bg-conservative rounded-full"></div>
                    <h2 className="text-xl font-semibold">Conservative Perspective</h2>
                    <span className="text-sm text-muted-foreground">
                      ({articles.conservative.length} articles)
                    </span>
                  </div>
                  <div className="space-y-4">
                    {articles.conservative.map((article) => (
                      <ArticleCard key={article.id} article={article} />
                    ))}
                  </div>
                </div>
              </div>
            ) : articles ? (
              <div className="text-center py-12">
                <div className="max-w-md mx-auto space-y-4">
                  <div className="text-6xl">🔍</div>
                  <h3 className="text-xl font-semibold">No relevant articles found</h3>
                  <p className="text-muted-foreground">
                    We couldn't find any articles that are closely related to "{query}". 
                    Try using more specific keywords or a different search term.
                  </p>
                  <div className="pt-4">
                    <p className="text-sm text-muted-foreground">
                      💡 <strong>Tips:</strong> Use specific names, places, or events instead of general terms.
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Search;