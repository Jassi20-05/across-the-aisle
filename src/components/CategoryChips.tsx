import { useNavigate, useLocation } from "react-router-dom";

const categories = [
  "Politics",
  "Health", 
  "Education",
  "Tech",
  "Environment",
  "Trending"
];

interface CategoryChipsProps {
  className?: string;
}

export const CategoryChips = ({ className = "" }: CategoryChipsProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const currentQuery = searchParams.get('q');

  const handleCategoryClick = (category: string) => {
    navigate(`/search?q=${encodeURIComponent(category.toLowerCase())}`);
  };

  return (
    <div className={`flex flex-wrap gap-3 justify-center ${className}`}>
      {categories.map((category) => {
        const isActive = currentQuery?.toLowerCase() === category.toLowerCase();
        
        return (
          <button
            key={category}
            onClick={() => handleCategoryClick(category)}
            className={`category-chip ${isActive ? 'active' : ''}`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};