import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";
import { CategoryChips } from "@/components/CategoryChips";
import Aurora from "@/components/Aurora";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-subtle relative">
      <div className="absolute inset-0 z-0">
        <Aurora 
          colorStops={["#5227FF", "#7cff67", "#5227FF"]}
          amplitude={1.5}
          blend={1.5}
        />
      </div>
      <div className="relative z-10">
        <Header />
        
        <main className="flex-1 flex flex-col">
          {/* Hero Section */}
          <div className="container py-16 md:py-24 text-center space-y-8">
            <div className="space-y-4 max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                Across the Aisle
              </h1>
              <p className="text-lg md:text-xl text-black font-medium">
                Read the other side.
              </p>
              <div className="max-w-2xl mx-auto">
                <p className="text-lg text-black leading-relaxed">
                  We help you see both sides of the news. Enter a topic and view 
                  liberal and conservative takes, side-by-side.
                </p>
              </div>
            </div>

            {/* Search Section */}
            <div className="space-y-8 max-w-4xl mx-auto">
              <SearchBar size="lg" />
              <CategoryChips />
            </div>
          </div>

          {/* How it Works Section */}
          <div className="bg-card/50 border-t">
            <div className="container py-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Break Out of Your Echo Chamber</h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Compare perspectives and form your own informed opinions
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl font-bold text-white">1</span>
                  </div>
                  <h3 className="text-xl font-semibold">Search Any Topic</h3>
                  <p className="text-muted-foreground">
                    Enter any news topic or current event you want to understand better
                  </p>
                </div>

                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl font-bold text-white">2</span>
                  </div>
                  <h3 className="text-xl font-semibold">Compare Viewpoints</h3>
                  <p className="text-muted-foreground">
                    See liberal and conservative perspectives displayed side-by-side
                  </p>
                </div>

                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl font-bold text-white">3</span>
                  </div>
                  <h3 className="text-xl font-semibold">Form Your Opinion</h3>
                  <p className="text-muted-foreground">
                    Make informed decisions based on a complete understanding
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Index;
