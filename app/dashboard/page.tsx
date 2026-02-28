"use client";

import { DECKS, CARDS, CURRENT_USER } from "@/lib/data";
import { Header } from "@/components/layout/header";
import { DeckGrid } from "@/components/decks/deck-grid";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { DueCardsWidget } from "@/components/dashboard/due-cards-widget";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

function EmptyState() {
  return (
    <div className="relative rounded-2xl border border-dashed border-border/50 bg-gradient-to-br from-card/50 to-muted/20 p-12 text-center">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent" />
      <div className="relative">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 mb-6 glow-sm mx-auto">
          <Sparkles className="h-8 w-8 text-accent" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Create your first deck</h3>
        <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
          Start by creating a new deck or let AI generate flashcards from any content.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild className="btn-shine bg-foreground text-background hover:bg-foreground/90">
            <Link href="/decks/new">
              Create Deck
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/generate">
              <Sparkles className="mr-2 h-4 w-4" />
              Generate with AI
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  // Use dummy data directly
  const decks = DECKS;
  const stats = {
    totalDecks: CURRENT_USER.totalDecks,
    totalCards: CURRENT_USER.totalCardsStudied,
    studyStreak: CURRENT_USER.streak,
    dueCardsCount: CARDS.filter(c => c.nextReview <= Date.now()).length,
    cardsStudiedToday: 12, // Dummy value
    totalCardsStudied: CURRENT_USER.totalCardsStudied,
    accuracy: 85,
    totalStudyTime: 1200, // minutes
  };
  const user = { profile: { ...CURRENT_USER } };

  // Always show content (assuming logged in for demo)
  const hasProfile = true;
  const firstName = user.profile.displayName.split(" ")[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Background effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl -top-48 -right-48 animate-glow-pulse" />
        <div className="absolute w-[400px] h-[400px] bg-chart-2/10 rounded-full blur-3xl -bottom-32 -left-32 animate-glow-pulse" style={{ animationDelay: '-2s' }} />
      </div>

      <Header />

      <main className="container px-4 py-8">
        {!hasProfile && (
          <div className="mb-8 p-4 rounded-xl border border-accent/30 bg-gradient-to-r from-accent/10 to-accent/5 backdrop-blur-sm animate-slide-down">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-accent" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Complete your profile</p>
                <p className="text-sm text-muted-foreground">
                  Personalize your experience and connect with other learners.
                </p>
              </div>
              <Button variant="outline" size="sm" asChild className="hidden sm:flex bg-transparent">
                <Link href="/profile/setup">Set up profile</Link>
              </Button>
            </div>
          </div>
        )}

        {/* Welcome Section */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
            {firstName ? (
              <>Welcome back, <span className="gradient-text">{firstName}</span></>
            ) : (
              <>Welcome back</>
            )}
          </h1>
          <p className="text-muted-foreground text-lg">
            {stats.dueCardsCount > 0
              ? `You have ${stats.dueCardsCount} cards due for review today.`
              : "You're all caught up! Start a new study session or create more cards."}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="animate-slide-up stagger-1">
          <StatsCards stats={stats} />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="animate-slide-up stagger-2">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold">Your Decks</h2>
                  <p className="text-sm text-muted-foreground">
                    {decks.length > 0
                      ? `${decks.length} deck${decks.length !== 1 ? 's' : ''} total`
                      : 'No decks yet'}
                  </p>
                </div>
                {decks.length > 0 && (
                  <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
                    <Link href="/decks">
                      View all
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                )}
              </div>
              {decks.length > 0 ? (
                <DeckGrid decks={decks.slice(0, 6)} />
              ) : (
                <EmptyState />
              )}
            </section>
          </div>

          <div className="space-y-6 animate-slide-up stagger-3">
            <QuickActions />
            <DueCardsWidget />
          </div>
        </div>
      </main>
    </div>
  );
}
