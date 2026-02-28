"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MoreHorizontal, Pencil, Trash2, Eye, Code, Layers } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

interface CardListProps {
  cards: any[];
  deckId: string;
}

export function CardList({ cards }: CardListProps) {
  const deleteCard = async (args: any) => { };
  const [selectedCard, setSelectedCard] = useState<any | null>(null);

  const handleDelete = async (cardId: string) => {
    if (!confirm("Delete this card?")) return;
    try {
      await deleteCard({ cardId });
      toast.success("Card deleted");
    } catch {
      toast.error("Failed to delete card");
    }
  };

  if (cards.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="relative inline-block mb-6">
          <div className="absolute inset-0 bg-accent/10 rounded-full blur-2xl" />
          <div className="relative w-20 h-20 rounded-full bg-card border border-border/50 flex items-center justify-center">
            <Layers className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>
        <h3 className="text-xl font-semibold mb-2">No cards yet</h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Add your first card using the form above or generate cards with AI.
        </p>
      </div>
    );
  }

  const difficultyColors = {
    easy: "bg-success/10 text-success border-success/20",
    medium: "bg-warning/10 text-warning border-warning/20",
    hard: "bg-destructive/10 text-destructive border-destructive/20",
  };

  return (
    <>
      <div className="space-y-3">
        {cards.map((card, index) => (
          <div
            key={card._id}
            className="group relative animate-fade-in-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative p-5 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-accent/30 transition-all">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-muted text-xs font-mono text-muted-foreground">
                      {index + 1}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-xs ${difficultyColors[card.difficulty as keyof typeof difficultyColors]}`}
                    >
                      {card.difficulty}
                    </Badge>
                    {card.codeSnippet && (
                      <Badge variant="outline" className="text-xs bg-chart-2/10 text-chart-2 border-chart-2/20">
                        <Code className="h-3 w-3 mr-1" />
                        Code
                      </Badge>
                    )}
                  </div>
                  <p className="font-medium line-clamp-2 text-foreground/90">{card.question}</p>
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                    {card.answer}
                  </p>
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 hover:bg-accent/10"
                        onClick={() => setSelectedCard(card)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl bg-card/95 backdrop-blur-xl border-border/50">
                      <DialogHeader>
                        <DialogTitle>Card Preview</DialogTitle>
                        <DialogDescription>
                          Review the full card content
                        </DialogDescription>
                      </DialogHeader>
                      {selectedCard && (
                        <CardPreview card={selectedCard} />
                      )}
                    </DialogContent>
                  </Dialog>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-9 w-9 hover:bg-muted">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-card/95 backdrop-blur-xl border-border/50">
                      <DropdownMenuItem className="gap-2">
                        <Pencil className="h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleDelete(card._id)}
                        className="text-destructive gap-2 focus:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-sm text-muted-foreground text-center mt-6">
        {cards.length} card{cards.length === 1 ? "" : "s"} total
      </p>
    </>
  );
}

function CardPreview({ card }: { card: any }) {
  const difficultyColors = {
    easy: "bg-success/10 text-success border-success/20",
    medium: "bg-warning/10 text-warning border-warning/20",
    hard: "bg-destructive/10 text-destructive border-destructive/20",
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-muted/30 border border-border/30">
        <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Question</h4>
        <p className="text-lg font-medium">{card.question}</p>
      </div>

      <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
        <h4 className="text-xs font-medium text-accent uppercase tracking-wider mb-2">Answer</h4>
        <p>{card.answer}</p>
      </div>

      {card.explanation && (
        <div className="p-4 rounded-xl bg-muted/30 border border-border/30">
          <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Explanation</h4>
          <p className="text-sm">{card.explanation}</p>
        </div>
      )}

      {card.hints && card.hints.length > 0 && (
        <div className="p-4 rounded-xl bg-chart-2/5 border border-chart-2/20">
          <h4 className="text-xs font-medium text-chart-2 uppercase tracking-wider mb-2">Hints</h4>
          <ul className="space-y-2">
            {card.hints.map((hint: string, i: number) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="w-5 h-5 rounded-full bg-chart-2/10 text-chart-2 flex items-center justify-center text-xs shrink-0">
                  {i + 1}
                </span>
                {hint}
              </li>
            ))}
          </ul>
        </div>
      )}

      {card.codeSnippet && (
        <div className="rounded-xl overflow-hidden border border-border/50">
          <div className="px-4 py-2 bg-muted/50 border-b border-border/50 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              Code {card.codeLanguage && `(${card.codeLanguage})`}
            </span>
          </div>
          <pre className="p-4 bg-background/50 text-sm overflow-x-auto font-mono">
            {card.codeSnippet}
          </pre>
        </div>
      )}

      <div className="flex items-center gap-2 pt-2">
        <Badge variant="outline" className={`text-xs ${difficultyColors[card.difficulty as keyof typeof difficultyColors]}`}>
          {card.difficulty}
        </Badge>
        {card.tags.map((tag: string) => (
          <Badge key={tag} variant="secondary" className="text-xs bg-accent/10 text-accent border-accent/20">
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  );
}
