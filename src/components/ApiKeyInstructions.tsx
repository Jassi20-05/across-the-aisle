import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, ExternalLink, Key } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

export const ApiKeyInstructions = () => {
  const { toast } = useToast();

  const copyApiKey = () => {
    navigator.clipboard.writeText("55b9c0283e73468e9b6631c1eae040fb");
    toast({
      title: "API Key Copied",
      description: "The API key has been copied to your clipboard",
      duration: 2000,
    });
  };

  return (
    <Card className="p-6 max-w-2xl mx-auto my-8">
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <Key className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">Setup Instructions</h3>
        </div>
        
        <Alert>
          <AlertDescription>
            To enable real-time news fetching, you need to add your NewsAPI key to Supabase Edge Function Secrets.
          </AlertDescription>
        </Alert>

        <div className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">Step 1: Go to Supabase Dashboard</h4>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => window.open("https://supabase.com/dashboard", "_blank")}
            >
              Open Supabase Dashboard <ExternalLink className="h-4 w-4 ml-1" />
            </Button>
          </div>

          <div>
            <h4 className="font-medium mb-2">Step 2: Navigate to Edge Functions → Secrets</h4>
          </div>

          <div>
            <h4 className="font-medium mb-2">Step 3: Add New Secret</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">Name:</span>
                <code className="px-2 py-1 bg-muted rounded text-sm">NEWS_API_KEY</code>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">Value:</span>
                <code className="px-2 py-1 bg-muted rounded text-sm">55b9c0283e73468e9b6631c1eae040fb</code>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={copyApiKey}
                  className="h-6 w-6 p-0"
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-2">Step 4: Deploy Edge Function</h4>
            <p className="text-sm text-muted-foreground">
              The Edge Function will be automatically deployed and your app will start fetching real news!
            </p>
          </div>
        </div>

        <Alert>
          <AlertDescription>
            <strong>Note:</strong> NewsAPI provides up to 1,000 free requests per day. The app will automatically classify articles as liberal/conservative and prioritize Indian news sources.
          </AlertDescription>
        </Alert>
      </div>
    </Card>
  );
};