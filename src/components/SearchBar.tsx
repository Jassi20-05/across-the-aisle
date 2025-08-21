import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  className?: string;
  size?: "default" | "lg";
  showSuggestions?: boolean;
  defaultValue?: string;
}

// Popular search topics for suggestions
const searchSuggestions = [
  "Modi G20 summit",
  "Delhi air pollution", 
  "Indian economy growth",
  "Kashmir situation",
  "Rahul Gandhi Bharat Jodo",
  "Indian cricket team",
  "Bollywood movies",
  "Indian startups",
  "Climate change India",
  "Education policy India"
];

export const SearchBar = ({ className = "", size = "default", showSuggestions = true, defaultValue }: SearchBarProps) => {
  const [query, setQuery] = useState(defaultValue || "");
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setSuggestionsOpen(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    navigate(`/search?q=${encodeURIComponent(suggestion)}`);
    setSuggestionsOpen(false);
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setSuggestionsOpen(false);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className={`w-full max-w-2xl mx-auto ${className}`}>
      <form onSubmit={handleSearch} className="relative">
        <div className="flex flex-col gap-2">
          <div className="relative">
            <Search className={`absolute left-3 text-muted-foreground ${
              size === "lg" ? "top-4 h-5 w-5" : "top-3 h-4 w-4"
            }`} />
            <Input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSuggestionsOpen(e.target.value.length > 0);
              }}
              onFocus={() => setSuggestionsOpen(query.length > 0)}
              placeholder="Search for a topic…"
              className={`w-full rounded-xl border-2 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all ${
                size === "lg" 
                  ? "pl-12 pr-4 py-4 text-lg" 
                  : "pl-10 pr-4 py-3"
              }`}
            />
            
            {/* Search Suggestions */}
            {showSuggestions && suggestionsOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                <div className="p-3 border-b border-gray-100">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Popular searches
                  </div>
                </div>
                <div className="py-2">
                  {searchSuggestions
                    .filter(suggestion => 
                      suggestion.toLowerCase().includes(query.toLowerCase()) || query.length === 0
                    )
                    .slice(0, 8)
                    .map((suggestion, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                </div>
              </div>
            )}
          </div>
          <Button
            type="submit"
            size={size === "lg" ? "lg" : "default"}
            className="rounded-lg w-fit self-center"
          >
            Search
          </Button>
        </div>
      </form>
    </div>
  );
};