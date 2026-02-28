"use client";

import { useState } from "react";
import { DECKS } from "@/lib/data";
import { Header } from "@/components/layout/header";
import { DeckCard } from "@/components/decks/deck-card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Search, TrendingUp, Clock, Layers, Compass } from "lucide-react";

function DiscoverContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const publicDecks = DECKS.filter(d => d.visibility === 'public');
  const searchResults = publicDecks.filter(d =>
    d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const displayDecks = searchQuery.length >= 2 ? searchResults : publicDecks;

  return (
    <div className="min-h-screen bg-background">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-chart-2/10 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-accent/5 to-transparent rounded-full" />
      </div>

      <Header />
      <main className="container px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6 animate-fade-in">
            <Compass className="h-4 w-4" />
            <span>Explore Community Decks</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 animate-fade-in-up">
            <span className="bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
              Discover Amazing
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent via-chart-2 to-accent bg-clip-text text-transparent">
              Study Materials
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto animate-fade-in-up animation-delay-200">
            Browse thousands of flashcard decks created by our community. Find exactly what you need to ace your studies.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-10 animate-fade-in-up animation-delay-300">
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/20 via-chart-2/20 to-accent/20 rounded-2xl blur-xl opacity-50" />
            <div className="relative flex items-center bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-2">
              <Search className="h-5 w-5 text-muted-foreground ml-4" />
              <Input
                placeholder="Search for decks, topics, or subjects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-0 bg-transparent text-lg focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/60"
              />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="trending" className="space-y-8 animate-fade-in-up animation-delay-400">
          <div className="flex justify-center">
            <TabsList className="bg-card/50 backdrop-blur-sm border border-border/50 p-1.5">
              <TabsTrigger value="trending" className="gap-2 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-lg px-6">
                <TrendingUp className="h-4 w-4" />
                Popular
              </TabsTrigger>
              <TabsTrigger value="recent" className="gap-2 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-lg px-6">
                <Clock className="h-4 w-4" />
                Recent
              </TabsTrigger>
              <TabsTrigger value="all" className="gap-2 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-lg px-6">
                <Layers className="h-4 w-4" />
                All
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="trending">
            <DeckResults decks={displayDecks} isLoading={!displayDecks} />
          </TabsContent>

          <TabsContent value="recent">
            <DeckResults
              decks={displayDecks?.slice().sort((a, b) => b.createdAt - a.createdAt)}
              isLoading={!displayDecks}
            />
          </TabsContent>

          <TabsContent value="all">
            <DeckResults decks={displayDecks} isLoading={!displayDecks} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function DeckResults({
  decks,
  isLoading,
}: {
  decks: any[] | null;
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="relative">
          <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl animate-pulse" />
          <Loader2 className="relative h-10 w-10 animate-spin text-accent" />
        </div>
        <p className="mt-4 text-muted-foreground">Loading decks...</p>
      </div>
    );
  }

  if (!decks || decks.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 bg-accent/10 rounded-full blur-2xl" />
          <div className="relative w-20 h-20 rounded-full bg-card border border-border/50 flex items-center justify-center">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>
        <h3 className="text-xl font-semibold mb-2">No decks found</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Try a different search term or browse all public decks to find what you&apos;re looking for.
        </p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {decks.map((deck, index) => (
        <div
          key={deck._id}
          className="animate-fade-in-up"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <DeckCard
            deck={deck}
            showCreator
            creator={deck.creator}
          />
        </div>
      ))}
    </div>
  );
}

export default function DiscoverPage() {
  return <DiscoverContent />;
}
