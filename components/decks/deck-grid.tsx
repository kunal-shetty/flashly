"use client";

import { DeckCard } from "./deck-card";
import { Button } from "@/components/ui/button";
import { Plus, Layers } from "lucide-react";
import Link from "next/link";

interface DeckGridProps {
  decks: any[];
  showCreateCard?: boolean;
}

export function DeckGrid({ decks, showCreateCard = true }: DeckGridProps) {
  if (decks.length === 0 && showCreateCard) {
    return (
      <div className="text-center py-16">
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 bg-accent/10 rounded-full blur-2xl" />
          <div className="relative w-20 h-20 rounded-full bg-card border border-border/50 flex items-center justify-center">
            <Layers className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>
        <h3 className="text-xl font-semibold mb-2">No decks yet</h3>
        <p className="text-muted-foreground max-w-md mx-auto mb-6">
          Create your first deck to start learning with flashcards.
        </p>
        <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all">
          <Link href="/decks/new">
            <Plus className="h-4 w-4 mr-2" />
            Create Your First Deck
          </Link>
        </Button>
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
          <DeckCard deck={deck} />
        </div>
      ))}
      {showCreateCard && decks.length > 0 && (
        <Link
          href="/decks/new"
          className="group relative flex items-center justify-center min-h-[200px] rounded-2xl border-2 border-dashed border-border/50 hover:border-accent/50 transition-all animate-fade-in-up"
          style={{ animationDelay: `${decks.length * 50}ms` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative text-center">
            <div className="inline-flex p-4 rounded-2xl bg-muted/50 group-hover:bg-accent/10 transition-colors mb-3">
              <Plus className="h-8 w-8 text-muted-foreground group-hover:text-accent transition-colors" />
            </div>
            <span className="text-sm text-muted-foreground group-hover:text-accent transition-colors block font-medium">
              Create New Deck
            </span>
          </div>
        </Link>
      )}
    </div>
  );
}
