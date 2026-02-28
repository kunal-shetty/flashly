"use client";

import React from "react";

import { useState } from "react";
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
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Loader2, X, Plus, Sparkles, Code, Lightbulb } from "lucide-react";

interface AddCardFormProps {
  deckId: string;
  onSuccess?: () => void;
}

export function AddCardForm({ deckId, onSuccess }: AddCardFormProps) {
  const createCard = async (args: any) => { };

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [explanation, setExplanation] = useState("");
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [hints, setHints] = useState<string[]>([]);
  const [hintInput, setHintInput] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [codeSnippet, setCodeSnippet] = useState("");
  const [codeLanguage, setCodeLanguage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAddTag = () => {
    const tag = tagInput.trim().toLowerCase();
    if (tag && !tags.includes(tag) && tags.length < 5) {
      setTags([...tags, tag]);
      setTagInput("");
    }
  };

  const handleAddHint = () => {
    const hint = hintInput.trim();
    if (hint && hints.length < 3) {
      setHints([...hints, hint]);
      setHintInput("");
    }
  };

  const resetForm = () => {
    setQuestion("");
    setAnswer("");
    setExplanation("");
    setDifficulty("medium");
    setTags([]);
    setHints([]);
    setShowCode(false);
    setCodeSnippet("");
    setCodeLanguage("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) {
      toast.error("Question and answer are required");
      return;
    }

    setIsLoading(true);
    try {
      await createCard({
        deckId,
        question: question.trim(),
        answer: answer.trim(),
        explanation: explanation.trim() || undefined,
        difficulty,
        tags,
        hints: hints.length > 0 ? hints : undefined,
        codeSnippet: showCode ? codeSnippet.trim() || undefined : undefined,
        codeLanguage: showCode ? codeLanguage.trim() || undefined : undefined,
      });
      toast.success("Card added!");
      resetForm();
      onSuccess?.();
    } catch {
      toast.error("Failed to add card");
    } finally {
      setIsLoading(false);
    }
  };

  const difficultyOptions = [
    { value: "easy", label: "Easy", color: "text-success" },
    { value: "medium", label: "Medium", color: "text-warning" },
    { value: "hard", label: "Hard", color: "text-destructive" },
  ];

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-chart-2/10 to-accent/10 rounded-3xl blur-xl opacity-50" />
      <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 rounded-3xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-accent/10">
            <Sparkles className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Add New Card</h3>
            <p className="text-sm text-muted-foreground">
              Create a flashcard with question and answer
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="question" className="text-sm font-medium">
              Question <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="question"
              placeholder="What do you want to learn?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={isLoading}
              rows={2}
              className="bg-muted/50 border-border/50 focus:border-accent focus:ring-accent resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="answer" className="text-sm font-medium">
              Answer <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="answer"
              placeholder="The answer to your question"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={isLoading}
              rows={3}
              className="bg-muted/50 border-border/50 focus:border-accent focus:ring-accent resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="explanation" className="text-sm font-medium">
              Explanation <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Textarea
              id="explanation"
              placeholder="Additional context or details"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              disabled={isLoading}
              rows={2}
              className="bg-muted/50 border-border/50 focus:border-accent focus:ring-accent resize-none"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="difficulty" className="text-sm font-medium">
                Difficulty
              </Label>
              <Select
                value={difficulty}
                onValueChange={(v) => setDifficulty(v as typeof difficulty)}
                disabled={isLoading}
              >
                <SelectTrigger id="difficulty" className="h-12 bg-muted/50 border-border/50 focus:border-accent focus:ring-accent">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card/95 backdrop-blur-xl border-border/50">
                  {difficultyOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value} className="focus:bg-accent/10">
                      <span className={option.color}>{option.label}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags" className="text-sm font-medium">
                Tags
              </Label>
              <div className="flex gap-2">
                <Input
                  id="tags"
                  placeholder="Add tag"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  disabled={isLoading || tags.length >= 5}
                  className="h-12 bg-muted/50 border-border/50 focus:border-accent focus:ring-accent"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handleAddTag}
                  disabled={isLoading || !tagInput.trim()}
                  className="h-12 w-12 border-border/50 hover:bg-accent/10 hover:border-accent/50 bg-transparent"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {tags.map((tag: string) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-accent/10 text-accent border-accent/20 gap-1.5 py-1.5 px-3 animate-scale-in"
                    >
                      {tag}
                      <button type="button" onClick={() => setTags(tags.filter((t) => t !== tag))}>
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Hints Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-chart-2" />
              <Label htmlFor="hints" className="text-sm font-medium">
                Hints <span className="text-muted-foreground">(optional, up to 3)</span>
              </Label>
            </div>
            <div className="flex gap-2">
              <Input
                id="hints"
                placeholder="Add a hint to help remember"
                value={hintInput}
                onChange={(e) => setHintInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddHint();
                  }
                }}
                disabled={isLoading || hints.length >= 3}
                className="h-12 bg-muted/50 border-border/50 focus:border-accent focus:ring-accent"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={handleAddHint}
                disabled={isLoading || !hintInput.trim()}
                className="h-12 w-12 border-border/50 hover:bg-chart-2/10 hover:border-chart-2/50 bg-transparent"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {hints.length > 0 && (
              <ul className="space-y-2">
                {hints.map((hint: string, i: number) => (
                  <li
                    key={i}
                    className="flex items-center justify-between text-sm p-3 bg-chart-2/5 border border-chart-2/20 rounded-xl animate-fade-in"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-chart-2/10 text-chart-2 flex items-center justify-center text-xs">
                        {i + 1}
                      </span>
                      <span>{hint}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setHints(hints.filter((_, idx) => idx !== i))}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Code Toggle */}
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border border-border/30">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-chart-3/10">
                <Code className="h-4 w-4 text-chart-3" />
              </div>
              <div>
                <Label htmlFor="show-code" className="text-sm font-medium cursor-pointer">
                  Include code snippet
                </Label>
                <p className="text-xs text-muted-foreground">Add code examples to your card</p>
              </div>
            </div>
            <Switch
              id="show-code"
              checked={showCode}
              onCheckedChange={setShowCode}
              disabled={isLoading}
            />
          </div>

          {showCode && (
            <div className="space-y-4 p-5 bg-muted/30 rounded-xl border border-border/30 animate-fade-in">
              <div className="space-y-2">
                <Label htmlFor="codeLanguage" className="text-sm font-medium">
                  Language
                </Label>
                <Input
                  id="codeLanguage"
                  placeholder="e.g., javascript, python, sql"
                  value={codeLanguage}
                  onChange={(e) => setCodeLanguage(e.target.value)}
                  disabled={isLoading}
                  className="h-12 bg-background/50 border-border/50 focus:border-accent focus:ring-accent"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="codeSnippet" className="text-sm font-medium">
                  Code
                </Label>
                <Textarea
                  id="codeSnippet"
                  placeholder="Paste your code here"
                  value={codeSnippet}
                  onChange={(e) => setCodeSnippet(e.target.value)}
                  disabled={isLoading}
                  rows={6}
                  className="font-mono text-sm bg-background/50 border-border/50 focus:border-accent focus:ring-accent"
                />
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={isLoading || !question.trim() || !answer.trim()}
              className="flex-1 h-12 bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Adding...
                </>
              ) : (
                <>
                  <Sparkles className="h-5 w-5 mr-2" />
                  Add Card
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={resetForm}
              disabled={isLoading}
              className="h-12 px-6 border-border/50 hover:bg-muted bg-transparent"
            >
              Clear
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
