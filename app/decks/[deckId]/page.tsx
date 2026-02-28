"use client";

import { use } from "react";
import { DECKS, CARDS } from "@/lib/data";
import { Header } from "@/components/layout/header";
import { CardList } from "@/components/cards/card-list";
import { AddCardForm } from "@/components/cards/add-card-form";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Loader2,
  ArrowLeft,
  Play,
  Pencil,
  Sparkles,
  Globe,
  Lock,
  Users,
  Layers,
  Clock,
  Target,
  BarChart3,
} from "lucide-react";
import Link from "next/link";

function DeckDetailContent({ deckId }: { deckId: string }) {
  const deck = DECKS.find((d) => d._id === deckId);
  const cards = CARDS.filter((c) => c._id === deckId);

  if (deck === undefined || cards === undefined) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-[60vh]">
          <div className="relative">
            <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl animate-pulse" />
            <Loader2 className="relative h-10 w-10 animate-spin text-accent" />
          </div>
        </div>
      </div>
    );
  }

  if (deck === null) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container px-4 py-16 text-center">
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-destructive/10 rounded-full blur-2xl" />
            <div className="relative w-20 h-20 rounded-full bg-card border border-border/50 flex items-center justify-center">
              <Layers className="h-8 w-8 text-muted-foreground" />
            </div>
          </div>
          <h1 className="text-2xl font-bold mb-4">Deck not found</h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            This deck may have been deleted or you don&apos;t have permission to view it.
          </p>
          <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/dashboard">Go to Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  const visibilityIcon = {
    public: Globe,
    private: Lock,
    friends: Users,
  }[deck.visibility as string] || Globe;
  const VisibilityIcon = visibilityIcon;

  const visibilityLabel = {
    public: "Public",
    private: "Private",
    friends: "Friends only",
  }[deck.visibility as string] || "Public";

  return (
    <div className="min-h-screen bg-background">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-chart-2/10 rounded-full blur-3xl animate-float-delayed" />
      </div>

      <Header />
      <main className="container px-4 py-8">
        <div className="mb-6 animate-fade-in">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 mr-1 transition-transform group-hover:-translate-x-1" />
            Back to Dashboard
          </Link>
        </div>

        {/* Hero Card */}
        <div className="relative mb-8 animate-fade-in-up">
          <div className="absolute inset-0 bg-gradient-to-r from-accent/20 via-chart-2/20 to-accent/20 rounded-3xl blur-xl opacity-50" />
          <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 rounded-3xl p-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-4">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{deck.title}</h1>
                {deck.description && (
                  <p className="text-muted-foreground max-w-2xl text-lg">{deck.description}</p>
                )}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 text-sm">
                    <Layers className="h-4 w-4 text-accent" />
                    <span>{deck.cardCount} cards</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 text-sm">
                    <VisibilityIcon className="h-4 w-4 text-chart-2" />
                    <span>{visibilityLabel}</span>
                  </div>
                  {deck.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {deck.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all">
                  <Link href={`/study/${deckId}`}>
                    <Play className="h-5 w-5 mr-2" />
                    Study Now
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="border-border/50 hover:bg-accent/10 hover:border-accent/50 bg-transparent">
                  <Link href={`/generate?deck=${deckId}`}>
                    <Sparkles className="h-5 w-5 mr-2" />
                    AI Generate
                  </Link>
                </Button>
                <Button variant="outline" size="icon" asChild className="h-12 w-12 border-border/50 hover:bg-muted bg-transparent">
                  <Link href={`/decks/${deckId}/edit`}>
                    <Pencil className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="cards" className="space-y-6 animate-fade-in-up animation-delay-200">
          <TabsList className="bg-card/50 backdrop-blur-sm border border-border/50 p-1.5">
            <TabsTrigger value="cards" className="gap-2 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-lg px-6">
              <Layers className="h-4 w-4" />
              Cards ({cards.length})
            </TabsTrigger>
            <TabsTrigger value="add" className="gap-2 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-lg px-6">
              <Sparkles className="h-4 w-4" />
              Add Card
            </TabsTrigger>
            <TabsTrigger value="stats" className="gap-2 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-lg px-6">
              <BarChart3 className="h-4 w-4" />
              Statistics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="cards">
            <CardList cards={cards} deckId={deckId} />
          </TabsContent>

          <TabsContent value="add">
            <AddCardForm deckId={deckId} />
          </TabsContent>

          <TabsContent value="stats">
            <DeckStats deckId={deckId} deck={deck} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function DeckStats({ deckId, deck }: { deckId: string; deck: any }) {
  const stats = {
    dueCardsCount: CARDS.filter(c => c.deckId === deckId && c.nextReview <= Date.now()).length,
    accuracy: 85
  };

  if (!stats) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    );
  }

  const formatTime = (ms: number) => {
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const statItems = [
    {
      label: "Total Cards",
      value: deck.cardCount,
      icon: Layers,
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      label: "Due Today",
      value: stats.dueCardsCount,
      icon: Clock,
      color: "text-chart-2",
      bg: "bg-chart-2/10",
    },
    {
      label: "Accuracy",
      value: `${stats.accuracy}%`,
      icon: Target,
      color: "text-chart-1",
      bg: "bg-chart-1/10",
    },
    {
      label: "Study Time",
      value: formatTime(deck.totalStudyTime),
      icon: BarChart3,
      color: "text-chart-4",
      bg: "bg-chart-4/10",
    },
  ];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statItems.map((item, index) => (
        <div
          key={item.label}
          className="group relative animate-fade-in-up"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-accent/30 transition-colors">
            <div className={`inline-flex p-3 rounded-xl ${item.bg} mb-4`}>
              <item.icon className={`h-5 w-5 ${item.color}`} />
            </div>
            <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
            <p className="text-3xl font-bold">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DeckDetailPage({
  params,
}: {
  params: Promise<{ deckId: string }>;
}) {
  const resolvedParams = use(params);

  return <DeckDetailContent deckId={resolvedParams.deckId} />;
}
