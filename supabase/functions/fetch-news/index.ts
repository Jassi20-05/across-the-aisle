import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface NewsAPIArticle {
  title: string;
  description: string;
  url: string;
  source: { name: string };
  publishedAt: string;
}

interface Article {
  id: string;
  title: string;
  summary: string;
  source: string;
  bias: 'liberal' | 'conservative';
  url: string;
  relevanceScore: number;
}

// Comprehensive Indian news sources categorized by bias
const INDIAN_SOURCES = {
  liberal: [
    'the-hindu', 'ndtv', 'scroll-in', 'the-wire', 'the-quint', 'newslaundry',
    'caravan-magazine', 'outlook', 'frontline', 'telegraph-india',
    'indian-express', 'deccan-herald', 'hindustan-times'
  ],
  conservative: [
    'zee-news', 'india-today', 'times-of-india', 'economic-times', 
    'business-standard', 'republic-tv', 'news18', 'dna-india',
    'firstpost', 'swarajya', 'opindia', 'abp-news', 'india-tv',
    'news-nation', 'aaj-tak', 'cnbc-tv18'
  ]
};

// Calculate relevance score with stronger emphasis on title matches and recency
const calculateRelevanceScore = (article: NewsAPIArticle, query: string): number => {
  const stopwords = new Set(['the','a','an','and','or','but','if','then','else','when','at','by','for','in','of','on','to','with','from','is','are','was','were','be','been','as','it','this','that']);
  const rawTerms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const queryTerms = Array.from(new Set(rawTerms.filter(term => term.length > 2 && !stopwords.has(term))));
  const title = (article.title || '').toLowerCase();
  const description = (article.description || '').toLowerCase();

  let score = 0;

  // Exact phrase match boosts
  const qLower = query.toLowerCase();
  if (qLower.length > 0) {
    if (title.includes(qLower)) score += 150; // phrase in title is highly relevant
    else if (description.includes(qLower)) score += 60; // phrase in description
  }

  // Individual distinct term matches (title weighted more than description)
  let distinctMatches = 0;
  queryTerms.forEach(term => {
    let matched = false;
    if (title.includes(term)) { score += 12; matched = true; }
    if (description.includes(term)) { score += 4; matched = true; }
    if (matched) distinctMatches += 1;
  });

  // Require at least some alignment: if fewer than 1 title term AND fewer than 2 total terms, downscore heavily
  const titleMatches = queryTerms.filter(term => title.includes(term)).length;
  if (titleMatches === 0 && distinctMatches < 2) {
    return 0; // treat as irrelevant
  }

  // Recency boosts
  const articleDate = new Date(article.publishedAt);
  const now = new Date();
  const daysDiff = (now.getTime() - articleDate.getTime()) / (1000 * 3600 * 24);
  if (daysDiff <= 1) score += 20;
  else if (daysDiff <= 7) score += 10;
  else if (daysDiff <= 30) score += 5;

  // Indian sources get bonus points for local relevance
  const sourceName = (article.source?.name || '').toLowerCase();
  const isIndianSource = [...INDIAN_SOURCES.liberal, ...INDIAN_SOURCES.conservative]
    .some(source => sourceName.includes(source.replace('-', ' ')));
  if (isIndianSource) score += 15;

  return score;
};

const classifyArticle = (article: NewsAPIArticle, requestedBias?: string): 'liberal' | 'conservative' => {
  const sourceName = article.source.name.toLowerCase();
  
  // Check if source is in our Indian sources mapping
  if (INDIAN_SOURCES.liberal.some(s => sourceName.includes(s.replace('-', ' ')))) {
    return 'liberal';
  }
  if (INDIAN_SOURCES.conservative.some(s => sourceName.includes(s.replace('-', ' ')))) {
    return 'conservative';
  }
  
  // If requested bias specified, use it
  if (requestedBias === 'liberal' || requestedBias === 'conservative') {
    return requestedBias;
  }
  
  // Default classification based on keywords in title/description with Indian context
  const text = `${article.title} ${article.description}`.toLowerCase();
  const liberalKeywords = [
    'progressive', 'reform', 'social', 'inclusive', 'equality', 'rights', 'welfare',
    'secular', 'minority', 'environment', 'climate', 'education', 'healthcare',
    'congress', 'aap', 'left', 'dalit', 'reservation', 'subsidy'
  ];
  const conservativeKeywords = [
    'traditional', 'growth', 'security', 'stability', 'economy', 'business', 'market',
    'hindu', 'nationalism', 'development', 'infrastructure', 'defense', 'border',
    'bjp', 'modi', 'hindutva', 'patriotic', 'indigenous', 'swadeshi'
  ];
  
  const liberalScore = liberalKeywords.reduce((score, keyword) => 
    score + (text.includes(keyword) ? 1 : 0), 0);
  const conservativeScore = conservativeKeywords.reduce((score, keyword) => 
    score + (text.includes(keyword) ? 1 : 0), 0);
    
  return liberalScore > conservativeScore ? 'liberal' : 'conservative';
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { query } = await req.json()
    
    if (!query) {
      throw new Error('Query parameter is required')
    }

    // Get API key from environment variables (set in Supabase Edge Function Secrets)
    const apiKey = Deno.env.get('NEWS_API_KEY')
    if (!apiKey) {
      throw new Error('NEWS_API_KEY not found in environment variables')
    }

    console.log(`Fetching news for query: ${query}`)

    // Build a more focused query and prefer title matches
    const stopwords = new Set(['the','a','an','and','or','but','if','then','else','when','at','by','for','in','of','on','to','with','from','is','are','was','were','be','been','as','it','this','that']);
    const terms = query.toLowerCase().split(/\s+/).filter(t => t && t.length > 2 && !stopwords.has(t));
    const qInTitle = terms.length > 0 ? terms.join(' AND ') : '';

    // Limit date range to improve freshness when query is generic
    let params: Record<string, string> = {
      q: query,
      language: 'en',
      sortBy: 'relevancy',
      pageSize: '100',
      searchIn: 'title,description'
    };
    if (qInTitle) params.qInTitle = qInTitle;

    const generalTerms = ['politics','economy','technology','sports','entertainment','health','education','news'];
    const isGeneralQuery = generalTerms.some(term => query.toLowerCase().includes(term));
    if (isGeneralQuery) {
      const from = new Date();
      from.setDate(from.getDate() - 30);
      params.from = from.toISOString().split('T')[0];
    }

    const queryString = Object.entries(params).map(([k,v]) => `${k}=${encodeURIComponent(v)}`).join('&');
    const newsUrl = `https://newsapi.org/v2/everything?${queryString}&apiKey=${apiKey}`
    
    const response = await fetch(newsUrl)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(`NewsAPI error: ${data.message}`)
    }

    if (!data.articles || data.articles.length === 0) {
      return new Response(
        JSON.stringify({
          liberal: [],
          conservative: [],
          message: 'No articles found for this query'
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200 
        }
      )
    }

    // Process articles with stricter relevance filters
    const processedArticles: Article[] = data.articles
      .filter((article: NewsAPIArticle) => 
        article.title && 
        article.description && 
        article.title !== '[Removed]' &&
        article.description !== '[Removed]' &&
        article.title.length > 10 &&
        article.description.length > 20
      )
      // Require at least one query term to appear in title to be considered
      .filter((article: NewsAPIArticle) => {
        if (terms.length === 0) return true;
        const t = article.title.toLowerCase();
        return terms.some(term => t.includes(term));
      })
      .map((article: NewsAPIArticle, index: number) => ({
        id: `${index + 1}`,
        title: article.title,
        summary: article.description,
        source: article.source.name,
        bias: classifyArticle(article),
        url: article.url,
        relevanceScore: calculateRelevanceScore(article, query)
      }))
      // Sort by relevance score (highest first)
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      // Only keep articles with reasonable relevance (higher threshold)
      .filter(article => article.relevanceScore > 15);

    if (processedArticles.length === 0) {
      return new Response(
        JSON.stringify({
          liberal: [],
          conservative: [],
          message: 'No relevant articles found for this query'
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200 
        }
      )
    }

    // Separate articles by bias, maintaining relevance order
    const liberalArticles = processedArticles
      .filter(article => article.bias === 'liberal')
      .slice(0, 10) // Reduced from 15 to ensure quality
    
    const conservativeArticles = processedArticles
      .filter(article => article.bias === 'conservative')  
      .slice(0, 10) // Reduced from 15 to ensure quality

    // Don't artificially reclassify articles - only show what's actually relevant
    // If we don't have enough articles of one type, that's fine - quality over quantity

    const result = {
      liberal: liberalArticles,
      conservative: conservativeArticles,
      total: processedArticles.length,
      query: query,
      relevanceThreshold: 5
    }

    console.log(`Returning ${liberalArticles.length} liberal and ${conservativeArticles.length} conservative articles for query: "${query}"`)

    return new Response(
      JSON.stringify(result),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    )

  } catch (error) {
    console.error('Error fetching news:', error)
    return new Response(
      JSON.stringify({ 
        error: error.message,
        liberal: [],
        conservative: []
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    )
  }
})