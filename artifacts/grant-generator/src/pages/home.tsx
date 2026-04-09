import { useState } from "react";
import { useGenerateGrantProposal } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Download, CheckCircle2, ChevronRight, FileText } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { MarkdownPreview } from "@/components/markdown-preview";
import { Separator } from "@/components/ui/separator";

export function Home() {
  const { toast } = useToast();
  const generateProposal = useGenerateGrantProposal();
  const [funding, setFunding] = useState("");
  const [researcher, setResearcher] = useState("");
  const [idea, setIdea] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!funding || !researcher || !idea) {
      toast({
        title: "Missing Information",
        description: "Please fill out all fields to generate a proposal.",
        variant: "destructive",
      });
      return;
    }

    generateProposal.mutate(
      { data: { funding, researcher, idea } },
      {
        onSuccess: () => {
          toast({
            title: "Proposal Generated",
            description: "Your grant proposal has been successfully drafted.",
          });
        },
        onError: () => {
          toast({
            title: "Generation Failed",
            description: "There was an error generating your proposal. Please try again.",
            variant: "destructive",
          });
        },
      }
    );
  };

  const handleDownload = () => {
    if (!generateProposal.data?.fullText) return;
    
    const blob = new Blob([generateProposal.data.fullText], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Grant_Proposal_${new Date().toISOString().split('T')[0]}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-serif font-bold tracking-tight text-primary">Draft a Proposal</h1>
        <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
          Provide the details of your funding opportunity, researcher background, and project idea. Our AI will synthesize a comprehensive, submission-ready draft.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Card className="border-border shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary/10 text-primary text-xs font-semibold">1</div>
                  Funding Opportunity
                </CardTitle>
                <CardDescription>Target grant, agency, or specific call details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Textarea
                    id="funding"
                    placeholder="e.g., NSF CAREER Award, NIH R01, describing the specific call requirements..."
                    className="min-h-[100px] resize-y"
                    value={funding}
                    onChange={(e) => setFunding(e.target.value)}
                    disabled={generateProposal.isPending}
                    data-testid="input-funding"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary/10 text-primary text-xs font-semibold">2</div>
                  Researcher Profile
                </CardTitle>
                <CardDescription>Your background, previous work, and institution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Textarea
                    id="researcher"
                    placeholder="e.g., Assistant Professor at State University with 10 years experience in materials science..."
                    className="min-h-[100px] resize-y"
                    value={researcher}
                    onChange={(e) => setResearcher(e.target.value)}
                    disabled={generateProposal.isPending}
                    data-testid="input-researcher"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary/10 text-primary text-xs font-semibold">3</div>
                  Project Idea
                </CardTitle>
                <CardDescription>Core thesis, methodology, and expected impact</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Textarea
                    id="idea"
                    placeholder="e.g., Developing a novel bio-compatible polymer for targeted drug delivery..."
                    className="min-h-[120px] resize-y"
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    disabled={generateProposal.isPending}
                    data-testid="input-idea"
                  />
                </div>
              </CardContent>
              <CardFooter className="pt-4 border-t bg-muted/20">
                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  disabled={generateProposal.isPending || !funding || !researcher || !idea}
                  data-testid="button-generate"
                >
                  {generateProposal.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Drafting Proposal...
                    </>
                  ) : (
                    <>
                      Generate Proposal
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </form>
        </div>

        <div className="lg:col-span-7">
          <Card className="h-full min-h-[600px] flex flex-col border-border shadow-sm overflow-hidden">
            <CardHeader className="bg-muted/30 border-b py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Generated Draft</CardTitle>
                </div>
                {generateProposal.data && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleDownload}
                    data-testid="button-download"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download Markdown
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-1 p-0 overflow-auto bg-white relative">
              {generateProposal.isPending ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-10 animate-in fade-in">
                  <Loader2 className="h-10 w-10 text-primary animate-spin mb-4" />
                  <p className="text-sm font-medium text-primary mb-1">Synthesizing narrative...</p>
                  <p className="text-xs text-muted-foreground max-w-[250px] text-center">
                    Reviewing funding constraints, aligning with your profile, and structuring the methodology. This may take a minute.
                  </p>
                </div>
              ) : null}

              {generateProposal.data ? (
                <div className="p-8 animate-in fade-in duration-700">
                  <div className="mb-8">
                    <h2 className="text-2xl font-serif font-bold text-primary mb-2">{generateProposal.data.title}</h2>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-1 text-green-600" /> AI Draft Complete</span>
                    </div>
                  </div>
                  <Separator className="my-6" />
                  <MarkdownPreview content={generateProposal.data.fullText} />
                </div>
              ) : !generateProposal.isPending ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 text-muted-foreground">
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                    <FileText className="h-8 w-8 opacity-50" />
                  </div>
                  <p className="font-medium text-foreground">No proposal generated yet</p>
                  <p className="text-sm mt-1 max-w-sm">Fill out the form to the left and click Generate to produce a structured grant draft.</p>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
