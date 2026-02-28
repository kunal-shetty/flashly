"use client";

import { useState } from "react";
import { DECKS } from "@/lib/data";
import { useRouter, useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import {
  ArrowLeft,
  Sparkles,
  FileText,
  Globe,
  Check,
  X,
  Brain,
  Wand2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

interface GeneratedCard {
  question: string;
  answer: string;
  explanation?: string | null;
  hints?: string[] | null;
  difficulty: "easy" | "medium" | "hard";
  tags?: string[] | null;
  selected?: boolean;
}

function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-accent/30 blur-xl animate-glow-pulse" />
        <div className="relative w-12 h-12 rounded-full border-2 border-accent border-t-transparent animate-spin" />
      </div>
    </div>
  );
}

function GeneratingAnimation() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative mb-8">
        <div className="absolute inset-0 rounded-full bg-accent/30 blur-2xl animate-glow-pulse" />
        <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center glow-accent">
          <Brain className="h-12 w-12 text-accent-foreground animate-bounce-subtle" />
        </div>
      </div>
      <h3 className="text-xl font-semibold mb-2">Generating Flashcards</h3>
      <p className="text-muted-foreground text-center max-w-md">
        AI is analyzing your content and creating high-quality flashcards...
      </p>
      <div className="flex items-center gap-2 mt-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-accent animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function GenerateContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedDeckId = searchParams.get("deck");

  const decks = DECKS;
  const createCards = async (args: any) => { };

  const [sourceType, setSourceType] = useState<"text" | "url">("text");
  const [content, setContent] = useState("");
  const [url, setUrl] = useState("");
  const [selectedDeckId, setSelectedDeckId] = useState<string>(preselectedDeckId || "");
  const [cardCount, setCardCount] = useState("10");
  const [difficulty, setDifficulty] = useState("mixed");
  const [style, setStyle] = useState("conceptual");

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCards, setGeneratedCards] = useState<GeneratedCard[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const handleGenerate = async () => {
    let textContent = content;

    if (sourceType === "url") {
      if (!url.trim()) {
        toast.error("Please enter a URL");
        return;
      }
      textContent = `Generate flashcards about the topic from this URL: ${url}`;
    } else if (!content.trim()) {
      toast.error("Please enter some content");
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate-cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: textContent,
          options: {
            cardCount: parseInt(cardCount),
            difficulty,
            style,
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate cards");
      }

      const data = await response.json();
      setGeneratedCards(
        data.cards.map((card: GeneratedCard) => ({ ...card, selected: true }))
      );
      toast.success(`Generated ${data.cards.length} flashcards!`);
    } catch (error) {
      toast.error("Failed to generate flashcards. Please try again.");
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleToggleCard = (index: number) => {
    setGeneratedCards((prev) =>
      prev.map((card, i) =>
        i === index ? { ...card, selected: !card.selected } : card
      )
    );
  };

  const handleSelectAll = () => {
    setGeneratedCards((prev) => prev.map((card) => ({ ...card, selected: true })));
  };

  const handleDeselectAll = () => {
    setGeneratedCards((prev) => prev.map((card) => ({ ...card, selected: false })));
  };

  const handleSaveCards = async () => {
    if (!selectedDeckId) {
      toast.error("Please select a deck");
      return;
    }

    const selectedCards = generatedCards.filter((card) => card.selected);
    if (selectedCards.length === 0) {
      toast.error("Please select at least one card");
      return;
    }

    setIsSaving(true);
    try {
      await createCards({
        deckId: selectedDeckId,
        cards: selectedCards.map((card) => ({
          question: card.question,
          answer: card.answer,
          explanation: card.explanation || undefined,
          hints: card.hints || undefined,
          difficulty: card.difficulty,
          tags: card.tags || undefined,
        })),
      });
      toast.success(`Added ${selectedCards.length} cards to deck!`);
      router.push(`/decks/${selectedDeckId}`);
    } catch (error) {
      toast.error("Failed to save cards");
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const selectedCount = generatedCards.filter((c) => c.selected).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Background effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl -top-32 -right-32 animate-glow-pulse" />
        <div className="absolute w-[400px] h-[400px] bg-chart-4/10 rounded-full blur-3xl -bottom-32 -left-32 animate-glow-pulse" style={{ animationDelay: '-2s' }} />
      </div>

      <Header />

      <main className="container max-w-4xl px-4 py-8">
        <div className="mb-6 animate-slide-down">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Dashboard
          </Link>
        </div>

        <div className="mb-10 animate-slide-up">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center shadow-lg glow-sm">
              <Sparkles className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                AI Flashcard Generator
              </h1>
              <p className="text-muted-foreground">
                Transform any content into study-ready flashcards
              </p>
            </div>
          </div>
        </div>

        {isGenerating ? (
          <div className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm animate-scale-in">
            <GeneratingAnimation />
          </div>
        ) : generatedCards.length === 0 ? (
          <div className="space-y-6 animate-slide-up stagger-1">
            {/* Source content card */}
            <div className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
              <div className="p-6 border-b border-border/50">
                <h2 className="font-semibold text-lg">Source Content</h2>
                <p className="text-sm text-muted-foreground">
                  Provide the content you want to turn into flashcards
                </p>
              </div>

              <div className="p-6 space-y-6">
                <Tabs value={sourceType} onValueChange={(v) => setSourceType(v as "text" | "url")}>
                  <TabsList className="grid w-full grid-cols-2 mb-6 bg-secondary/50">
                    <TabsTrigger value="text" className="gap-2 data-[state=active]:bg-background">
                      <FileText className="h-4 w-4" />
                      Text
                    </TabsTrigger>
                    <TabsTrigger value="url" className="gap-2 data-[state=active]:bg-background">
                      <Globe className="h-4 w-4" />
                      URL
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="text">
                    <div className="space-y-2">
                      <Label htmlFor="content">Content</Label>
                      <Textarea
                        id="content"
                        placeholder="Paste your notes, article text, or study material here..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={10}
                        className="resize-none bg-background/50"
                      />
                      <p className="text-xs text-muted-foreground">
                        {content.length} characters
                      </p>
                    </div>
                  </TabsContent>

                  <TabsContent value="url">
                    <div className="space-y-2">
                      <Label htmlFor="url">URL</Label>
                      <Input
                        id="url"
                        type="url"
                        placeholder="https://example.com/article"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="bg-background/50"
                      />
                      <p className="text-xs text-muted-foreground">
                        Enter a URL to an article, documentation, or webpage.
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardCount">Number of Cards</Label>
                    <Select value={cardCount} onValueChange={setCardCount}>
                      <SelectTrigger id="cardCount" className="bg-background/50">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="glass-strong">
                        <SelectItem value="5">5 cards</SelectItem>
                        <SelectItem value="10">10 cards</SelectItem>
                        <SelectItem value="15">15 cards</SelectItem>
                        <SelectItem value="20">20 cards</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="difficulty">Difficulty</Label>
                    <Select value={difficulty} onValueChange={setDifficulty}>
                      <SelectTrigger id="difficulty" className="bg-background/50">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="glass-strong">
                        <SelectItem value="mixed">Mixed</SelectItem>
                        <SelectItem value="easy">Easy</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="hard">Hard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="style">Style</Label>
                    <Select value={style} onValueChange={setStyle}>
                      <SelectTrigger id="style" className="bg-background/50">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="glass-strong">
                        <SelectItem value="conceptual">Conceptual</SelectItem>
                        <SelectItem value="exam">Exam-Oriented</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={sourceType === "text" ? !content.trim() : !url.trim()}
                  className="w-full h-14 text-base btn-shine bg-foreground text-background hover:bg-foreground/90"
                  size="lg"
                >
                  <Wand2 className="h-5 w-5 mr-2" />
                  Generate Flashcards
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-slide-up">
            {/* Generated cards header */}
            <div className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
              <div className="p-6 border-b border-border/50">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-semibold text-lg flex items-center gap-2">
                      <Check className="h-5 w-5 text-success" />
                      Generated {generatedCards.length} Cards
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Review and select the cards you want to add
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={handleSelectAll} className="bg-transparent">
                      Select All
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleDeselectAll} className="bg-transparent">
                      Deselect All
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-3 max-h-[500px] overflow-y-auto">
                {generatedCards.map((card, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer ${card.selected
                      ? "border-accent/50 bg-gradient-to-r from-accent/10 to-accent/5 shadow-sm"
                      : "border-border/50 bg-muted/20 opacity-60"
                      }`}
                    onClick={() => handleToggleCard(index)}
                  >
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={card.selected}
                        onCheckedChange={() => handleToggleCard(index)}
                        className="mt-1"
                        onClick={(e) => e.stopPropagation()}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="text-xs bg-background/50">
                            {card.difficulty}
                          </Badge>
                          {card.tags?.slice(0, 2).map((tag: string) => (
                            <Badge key={tag} variant="secondary" className="text-xs bg-secondary/50">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <p className="font-medium text-foreground">{card.question}</p>
                        <p className="text-sm text-muted-foreground mt-1.5">
                          {card.answer}
                        </p>
                        {card.explanation && (
                          <p className="text-xs text-muted-foreground mt-2 italic border-l-2 border-accent/30 pl-2">
                            {card.explanation}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Save section */}
            <div className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4">
                <div className="flex-1 space-y-2 w-full sm:w-auto">
                  <Label htmlFor="deck">Add to Deck</Label>
                  <Select value={selectedDeckId} onValueChange={setSelectedDeckId}>
                    <SelectTrigger id="deck" className="bg-background/50">
                      <SelectValue placeholder="Select a deck" />
                    </SelectTrigger>
                    <SelectContent className="glass-strong">
                      {decks?.map((deck) => (
                        <SelectItem key={deck._id} value={deck._id}>
                          {deck.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                  <Button
                    variant="outline"
                    onClick={() => setGeneratedCards([])}
                    disabled={isSaving}
                    className="flex-1 sm:flex-none bg-transparent"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Start Over
                  </Button>
                  <Button
                    onClick={handleSaveCards}
                    disabled={isSaving || selectedCount === 0 || !selectedDeckId}
                    className="flex-1 sm:flex-none btn-shine bg-foreground text-background hover:bg-foreground/90"
                  >
                    {isSaving ? (
                      <div className="w-4 h-4 mr-2 rounded-full border-2 border-background border-t-transparent animate-spin" />
                    ) : (
                      <Check className="h-4 w-4 mr-2" />
                    )}
                    Add {selectedCount} Cards
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}



export default function GeneratePage() {
  return <GenerateContent />;
}
