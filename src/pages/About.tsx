import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ApiKeyInstructions } from "@/components/ApiKeyInstructions";
import { Users, Target, Shield } from "lucide-react";
const About = () => {
  return <div className="min-h-screen flex flex-col bg-gradient-subtle">
      <Header />
      
      <main className="flex-1 container py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Hero Section */}
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              About Across the Aisle
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We're on a mission to break political echo chambers by showing you 
              both liberal and conservative perspectives on every news topic.
            </p>
          </div>

          {/* Problem Section */}
          <div className="bg-card rounded-xl p-8 border">
            <h2 className="text-2xl font-semibold mb-4">The Problem</h2>
            <p className="text-muted-foreground leading-relaxed">
              In today's media landscape, we often consume news that confirms our existing beliefs. 
              This creates echo chambers where we only hear one side of complex issues. Social media 
              algorithms and personalized news feeds make this problem worse, leading to increased 
              polarization and misunderstanding between people with different political views.
            </p>
          </div>

          {/* Solution Section */}
          <div className="bg-card rounded-xl p-8 border">
            <h2 className="text-2xl font-semibold mb-4">Our Solution</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Across the Aisle presents liberal and conservative perspectives side-by-side for any 
              topic you search. By reading both viewpoints simultaneously, you can:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Understand the full picture of complex issues</li>
              <li>Challenge your own assumptions and biases</li>
              <li>Develop more nuanced opinions</li>
              <li>Have more informed discussions with people who disagree with you</li>
            </ul>
          </div>

          {/* Values Section */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Bridge Divides</h3>
              <p className="text-muted-foreground">
                We believe understanding different perspectives is key to a healthy democracy.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Target className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Stay Objective</h3>
              <p className="text-muted-foreground">
                We present both sides fairly without pushing any particular political agenda.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Fight Misinformation</h3>
              <p className="text-muted-foreground">
                By showing multiple perspectives, we help users identify bias and misinformation.
              </p>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-card rounded-xl p-8 border">
            <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                <strong className="text-foreground">1. Search:</strong> Enter any topic you're curious about
              </p>
              <p>
                <strong className="text-foreground">2. Compare:</strong> Read liberal and conservative takes side-by-side
              </p>
              <p>
                <strong className="text-foreground">3. Learn:</strong> Form your own informed opinion based on multiple perspectives
              </p>
            </div>
          </div>

          {/* API Setup Section */}
          

          {/* Call to Action */}
          <div className="text-center space-y-6 bg-primary/5 rounded-xl p-8">
            <h2 className="text-2xl font-semibold">Ready to break out of your echo chamber?</h2>
            <p className="text-muted-foreground">
              Start exploring different perspectives on the topics that matter to you.
            </p>
            <a href="/" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover transition-colors font-medium">
              Start Exploring
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>;
};
export default About;