"use client";

import React from "react";

import { useState } from "react";
import { DECKS } from "@/lib/data";
import { useRouter } from "next/navigation";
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
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Loader2, X, ArrowLeft, Sparkles, Globe, Lock, Users, Plus } from "lucide-react";
import Link from "next/link";

function NewDeckContent() {
  const router = useRouter();
  // Mock creation
  const createDeck = async (args: any) => {
    return "deck_1"; // Return dummy ID
  };

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState<"private" | "public" | "friends">("private");
  const [subject, setSubject] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAddTag = () => {
    const tag = tagInput.trim().toLowerCase();
    if (tag && !tags.includes(tag) && tags.length < 10) {
      setTags([...tags, tag]);
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Please enter a deck title");
      return;
    }

    setIsLoading(true);
    try {
      const deckId = await createDeck({
        title: title.trim(),
        description: description.trim() || undefined,
        visibility,
        subject: subject.trim() || undefined,
        tags,
      });
      toast.success("Deck created successfully!");
      router.push(`/decks/${deckId}`);
    } catch {
      toast.error("Failed to create deck");
    } finally {
      setIsLoading(false);
    }
  };

  const visibilityOptions = [
    { value: "private", label: "Private", description: "Only you can see", icon: Lock },
    { value: "friends", label: "Friends", description: "Friends only", icon: Users },
    { value: "public", label: "Public", description: "Everyone can see", icon: Globe },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-chart-2/10 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-accent/5 to-transparent rounded-full" />
      </div>

      <Header />
      <main className="container max-w-2xl px-4 py-8">
        <div className="mb-6 animate-fade-in">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 mr-1 transition-transform group-hover:-translate-x-1" />
            Back to Dashboard
          </Link>
        </div>

        {/* Hero */}
        <div className="text-center mb-10 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            <span>Create Something Amazing</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Create a New Deck
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Organize your flashcards into a deck. You can add cards after creating it.
          </p>
        </div>

        {/* Form Card */}
        <div className="relative animate-fade-in-up animation-delay-200">
          <div className="absolute inset-0 bg-gradient-to-r from-accent/20 via-chart-2/20 to-accent/20 rounded-3xl blur-xl opacity-50" />
          <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 rounded-3xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-sm font-medium">
                  Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="e.g., Spanish Vocabulary"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  disabled={isLoading}
                  className="h-12 bg-muted/50 border-border/50 focus:border-accent focus:ring-accent"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-medium">
                  Description
                </Label>
                <Textarea
                  id="description"
                  placeholder="What is this deck about?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={isLoading}
                  rows={3}
                  className="bg-muted/50 border-border/50 focus:border-accent focus:ring-accent resize-none"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-sm font-medium">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    placeholder="e.g., Languages, Science"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    disabled={isLoading}
                    className="h-12 bg-muted/50 border-border/50 focus:border-accent focus:ring-accent"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="visibility" className="text-sm font-medium">
                    Visibility
                  </Label>
                  <Select
                    value={visibility}
                    onValueChange={(v) => setVisibility(v as typeof visibility)}
                    disabled={isLoading}
                  >
                    <SelectTrigger id="visibility" className="h-12 bg-muted/50 border-border/50 focus:border-accent focus:ring-accent">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-card/95 backdrop-blur-xl border-border/50">
                      {visibilityOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value} className="focus:bg-accent/10">
                          <div className="flex items-center gap-2">
                            <option.icon className="h-4 w-4 text-muted-foreground" />
                            <span>{option.label}</span>
                            <span className="text-xs text-muted-foreground">- {option.description}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="tags" className="text-sm font-medium">
                  Tags
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="tags"
                    placeholder="Add a tag and press Enter"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddTag();
                      }
                    }}
                    disabled={isLoading || tags.length >= 10}
                    className="h-12 bg-muted/50 border-border/50 focus:border-accent focus:ring-accent"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleAddTag}
                    disabled={isLoading || !tagInput.trim() || tags.length >= 10}
                    className="h-12 px-4 border-border/50 hover:bg-accent/10 hover:border-accent/50"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-accent/10 text-accent border-accent/20 gap-1.5 py-1.5 px-3 animate-scale-in"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => handleRemoveTag(tag)}
                          className="hover:text-destructive transition-colors"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
                <p className="text-xs text-muted-foreground">
                  Up to 10 tags. Tags help others discover your deck.
                </p>
              </div>

              <div className="flex gap-3 pt-6">
                <Button
                  type="submit"
                  disabled={isLoading || !title.trim()}
                  className="flex-1 h-12 bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5 mr-2" />
                      Create Deck
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  asChild
                  className="h-12 px-6 border-border/50 hover:bg-muted bg-transparent"
                >
                  <Link href="/dashboard">Cancel</Link>
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function NewDeckPage() {
  return <NewDeckContent />;
}
