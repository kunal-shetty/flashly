"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Layers, MoreHorizontal, Play, Pencil, Trash2, Globe, Lock, Users } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

interface DeckCardProps {
  deck: any;
  showCreator?: boolean;
  creator?: { displayName?: string; username: string } | null;
}

export function DeckCard({ deck, showCreator, creator }: DeckCardProps) {
  const deleteDeck = async (args: any) => { };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this deck? This action cannot be undone.")) {
      return;
    }
    try {
      await deleteDeck({ deckId: deck._id });
      toast.success("Deck deleted");
    } catch {
      toast.error("Failed to delete deck");
    }
  };

  const visibilityConfig = {
    public: { icon: Globe, label: "Public" },
    private: { icon: Lock, label: "Private" },
    friends: { icon: Users, label: "Friends" },
  }[deck.visibility as string] || { icon: Globe, label: "Public" };

  const VisibilityIcon = visibilityConfig.icon;

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  // Generate a consistent color for the deck based on its title
  const colors = [
    "from-accent/30 to-accent/10",
    "from-chart-2/30 to-chart-2/10",
    "from-chart-3/30 to-chart-3/10",
    "from-chart-4/30 to-chart-4/10",
    "from-chart-5/30 to-chart-5/10",
  ];
  const colorIndex = deck.title.charCodeAt(0) % colors.length;
  const gradientColor = colors[colorIndex];

  return (
    <div className="group relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden card-hover">
      {/* Gradient accent bar */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${gradientColor}`} />

      <Link href={`/decks/${deck._id}`} className="block p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg truncate group-hover:text-accent transition-colors">
              {deck.title}
            </h3>
            {deck.description && (
              <p className="text-sm text-muted-foreground line-clamp-2 mt-1.5 leading-relaxed">
                {deck.description}
              </p>
            )}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.preventDefault()}>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity -mr-2"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass-strong">
              <DropdownMenuItem asChild className="cursor-pointer">
                <Link href={`/decks/${deck._id}/edit`}>
                  <Pencil className="h-4 w-4 mr-2" />
                  Edit
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer">
                <Link href={`/study/${deck._id}`}>
                  <Play className="h-4 w-4 mr-2" />
                  Study
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem
                onClick={(e) => {
                  e.preventDefault();
                  handleDelete();
                }}
                className="text-destructive focus:text-destructive cursor-pointer"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {deck.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {deck.tags.slice(0, 3).map((tag: string) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs bg-secondary/50 hover:bg-secondary/70 transition-colors"
              >
                {tag}
              </Badge>
            ))}
            {deck.tags.length > 3 && (
              <Badge variant="secondary" className="text-xs bg-secondary/50">
                +{deck.tags.length - 3}
              </Badge>
            )}
          </div>
        )}

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Layers className="h-4 w-4" />
              <span>{deck.cardCount} cards</span>
            </div>
            <div className="flex items-center gap-1.5">
              <VisibilityIcon className="h-3.5 w-3.5" />
              <span className="text-xs">{visibilityConfig.label}</span>
            </div>
          </div>
        </div>
      </Link>

      <div className="px-5 py-3 border-t border-border/50 flex items-center justify-between bg-muted/20">
        {showCreator && creator ? (
          <span className="text-xs text-muted-foreground">
            by <span className="font-medium">{creator.displayName || creator.username}</span>
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">
            {deck.lastStudiedAt
              ? `Studied ${formatDate(deck.lastStudiedAt)}`
              : `Created ${formatDate(deck.createdAt)}`}
          </span>
        )}
        <Button
          size="sm"
          variant="ghost"
          asChild
          className="h-8 text-xs hover:bg-accent/10 hover:text-accent"
        >
          <Link href={`/study/${deck._id}`}>
            <Play className="h-3.5 w-3.5 mr-1.5" />
            Study
          </Link>
        </Button>
      </div>
    </div>
  );
}
