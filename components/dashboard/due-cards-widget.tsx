"use client";

import { CARDS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { PlayCircle, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export function DueCardsWidget() {
  const dueCards = CARDS.filter(c => c.nextReview <= Date.now());
  const stats = { dueCardsCount: dueCards.length };

  if (!dueCards || !stats) return null;

  return (
    <div className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-5 border-b border-border/50">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Due Today</h3>
          {stats.dueCardsCount > 0 && (
            <span className="text-sm font-medium px-2.5 py-1 rounded-full bg-accent/10 text-accent">
              {stats.dueCardsCount} cards
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        {stats.dueCardsCount === 0 ? (
          <div className="text-center py-8">
            <div className="relative inline-block mb-4">
              <div className="absolute inset-0 rounded-full bg-success/20 blur-xl" />
              <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-success/30 to-success/10 border border-success/20 flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8 text-success" />
              </div>
            </div>
            <h4 className="font-medium mb-1">All caught up!</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Great job staying on track.
            </p>
            <Button variant="outline" size="sm" asChild className="bg-transparent">
              <Link href="/discover">
                <Sparkles className="h-4 w-4 mr-1.5" />
                Discover New Decks
              </Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {dueCards.slice(0, 3).map((card, index) => (
              <div
                key={card._id}
                className="p-3 rounded-xl bg-gradient-to-r from-muted/50 to-muted/30 border border-border/30 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <p className="text-sm line-clamp-2 leading-relaxed">{card.question}</p>
              </div>
            ))}
            {stats.dueCardsCount > 3 && (
              <p className="text-xs text-muted-foreground text-center py-1">
                +{stats.dueCardsCount - 3} more cards waiting
              </p>
            )}
            <Button className="w-full h-11 mt-2 btn-shine bg-foreground text-background hover:bg-foreground/90" asChild>
              <Link href="/study">
                <PlayCircle className="h-4 w-4 mr-2" />
                Start Review
                <ArrowRight className="h-4 w-4 ml-auto" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
