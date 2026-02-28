"use client";

import { use, useState, useCallback, useEffect } from "react";
import { DECKS, CARDS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  RotateCcw,
  Lightbulb,
  Check,
  X,
  ChevronRight,
  Trophy,
  Sparkles,
  Brain,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";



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

function StudyContent({ deckId }: { deckId: string }) {
  const deck = DECKS.find(d => d._id === deckId);
  const cards = CARDS.filter(c => c.deckId === deckId);

  // Mock mutations
  const startSession = async (args: any) => "session_1";
  const endSession = async (args: any) => { };
  const reviewCard = async (args: any) => { };

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [studyCards, setStudyCards] = useState<any[]>([]);
  const [results, setResults] = useState<{ correct: number; incorrect: number }>({
    correct: 0,
    incorrect: 0,
  });
  const [isComplete, setIsComplete] = useState(false);
  const [startTime, setStartTime] = useState(0);

  // Initialize study session
  useEffect(() => {
    if (cards && cards.length > 0 && !sessionId && !isComplete) {
      const shuffled = [...cards].sort(() => Math.random() - 0.5);
      setStudyCards(shuffled);
      startSession({ deckId, mode: "review" }).then(setSessionId);
    }
  }, [cards, deckId, sessionId, isComplete, startSession]);

  const currentCard = studyCards[currentIndex];

  const handleFlip = useCallback(() => {
    if (!isFlipped) {
      setStartTime(Date.now());
    }
    setIsFlipped(!isFlipped);
  }, [isFlipped]);

  const handleResponse = useCallback(
    async (correct: boolean) => {
      if (!currentCard || !sessionId) return;

      const responseTime = Date.now() - startTime;
      const rating = correct ? 4 : 2;

      await reviewCard({
        cardId: currentCard._id,
        rating,
        responseTime,
        sessionId,
      });

      setResults((prev) => ({
        correct: prev.correct + (correct ? 1 : 0),
        incorrect: prev.incorrect + (correct ? 0 : 1),
      }));

      if (currentIndex < studyCards.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        setIsFlipped(false);
        setShowHint(false);
      } else {
        await endSession({
          sessionId,
          cardsStudied: studyCards.length,
          correctAnswers: results.correct + (correct ? 1 : 0),
          incorrectAnswers: results.incorrect + (correct ? 0 : 1),
        });
        setIsComplete(true);
      }
    },
    [currentCard, sessionId, currentIndex, studyCards.length, results, startTime, reviewCard, endSession]
  );

  const handleRestart = () => {
    setSessionId(null);
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setResults({ correct: 0, incorrect: 0 });
    setIsComplete(false);
    setStudyCards([]);
  };

  if (!deck || !cards) {
    return <LoadingSpinner />;
  }

  if (cards.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 grid-pattern opacity-30" />
        </div>
        <StudyHeader deckTitle={deck.title} />
        <div className="container max-w-2xl px-4 py-20 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 mb-6 glow-sm">
            <Sparkles className="h-8 w-8 text-accent" />
          </div>
          <h2 className="text-2xl font-bold mb-4">No cards to study</h2>
          <p className="text-muted-foreground mb-6">
            Add some cards to this deck to start studying.
          </p>
          <Button asChild className="btn-shine bg-foreground text-background hover:bg-foreground/90">
            <Link href={`/decks/${deckId}`}>Go to Deck</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (isComplete) {
    const accuracy = Math.round(
      (results.correct / (results.correct + results.incorrect)) * 100
    );

    return (
      <div className="min-h-screen bg-background">
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 grid-pattern opacity-30" />
          <div className="absolute w-[500px] h-[500px] bg-accent/15 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-glow-pulse" />
        </div>
        <StudyHeader deckTitle={deck.title} />
        <div className="container max-w-lg px-4 py-20 text-center">
          <div className="relative inline-block mb-8 animate-scale-in">
            <div className="absolute inset-0 rounded-full bg-warning/30 blur-xl animate-glow-pulse" />
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-warning to-warning/70 flex items-center justify-center glow-sm">
              <Trophy className="h-12 w-12 text-warning-foreground" />
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-2 animate-slide-up">Session Complete!</h2>
          <p className="text-muted-foreground mb-10 animate-slide-up stagger-1">
            You've reviewed all {studyCards.length} cards in this deck.
          </p>

          <div className="grid grid-cols-3 gap-4 mb-10 animate-slide-up stagger-2">
            <div className="p-5 rounded-2xl bg-gradient-to-br from-success/20 to-success/5 border border-success/20">
              <p className="text-3xl font-bold text-success">{results.correct}</p>
              <p className="text-sm text-muted-foreground mt-1">Correct</p>
            </div>
            <div className="p-5 rounded-2xl bg-gradient-to-br from-destructive/20 to-destructive/5 border border-destructive/20">
              <p className="text-3xl font-bold text-destructive">{results.incorrect}</p>
              <p className="text-sm text-muted-foreground mt-1">Incorrect</p>
            </div>
            <div className="p-5 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20">
              <p className="text-3xl font-bold gradient-text">{accuracy}%</p>
              <p className="text-sm text-muted-foreground mt-1">Accuracy</p>
            </div>
          </div>

          <div className="flex gap-3 justify-center animate-slide-up stagger-3">
            <Button onClick={handleRestart} className="btn-shine bg-foreground text-background hover:bg-foreground/90">
              <RotateCcw className="h-4 w-4 mr-2" />
              Study Again
            </Button>
            <Button variant="outline" asChild>
              <Link href={`/decks/${deckId}`}>Back to Deck</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((currentIndex + 1) / studyCards.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl -top-32 -right-32 animate-glow-pulse" />
        <div className="absolute w-[300px] h-[300px] bg-chart-2/10 rounded-full blur-3xl -bottom-16 -left-16 animate-glow-pulse" style={{ animationDelay: '-2s' }} />
      </div>

      <StudyHeader deckTitle={deck.title} />

      <div className="container max-w-2xl px-4 py-8">
        {/* Progress section */}
        <div className="mb-8 animate-slide-down">
          <div className="flex items-center justify-between text-sm mb-3">
            <span className="text-muted-foreground">
              Card <span className="font-semibold text-foreground">{currentIndex + 1}</span> of {studyCards.length}
            </span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-success" />
                <span className="font-semibold text-success">{results.correct}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <X className="h-4 w-4 text-destructive" />
                <span className="font-semibold text-destructive">{results.incorrect}</span>
              </span>
            </div>
          </div>
          <Progress value={progress} className="h-2 bg-secondary" />
        </div>

        {/* Flashcard */}
        {currentCard && (
          <div className="perspective mb-8">
            <div
              className={cn(
                "flip-card-inner relative min-h-[350px] cursor-pointer",
                isFlipped && "flipped"
              )}
              onClick={handleFlip}
            >
              {/* Front of card */}
              <div className="flip-card-front absolute inset-0 rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-8 flex flex-col shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <Badge variant="outline" className="text-xs bg-secondary/50">
                    {currentCard.difficulty}
                  </Badge>
                  {currentCard.hints && currentCard.hints.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 hover:bg-warning/10 hover:text-warning"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowHint(!showHint);
                      }}
                    >
                      <Lightbulb className="h-4 w-4 mr-1.5" />
                      Hint
                    </Button>
                  )}
                </div>

                <div className="flex-1 flex items-center justify-center">
                  <p className="text-2xl text-center font-medium leading-relaxed text-balance">{currentCard.question}</p>
                </div>

                {showHint && currentCard.hints && (
                  <div className="mt-4 p-4 rounded-xl bg-warning/10 border border-warning/20 text-sm animate-slide-up">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="h-4 w-4 text-warning mt-0.5" />
                      <p className="text-muted-foreground">{currentCard.hints[0]}</p>
                    </div>
                  </div>
                )}

                <p className="text-sm text-muted-foreground text-center mt-6">
                  Click to reveal answer
                </p>
              </div>

              {/* Back of card */}
              <div className="flip-card-back absolute inset-0 rounded-2xl border border-accent/30 bg-gradient-to-br from-card to-accent/5 backdrop-blur-sm p-8 flex flex-col shadow-xl glow-sm">
                <div className="flex-1 flex flex-col items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                    <Brain className="h-5 w-5 text-accent" />
                  </div>
                  <p className="text-2xl text-center font-medium mb-4 text-balance">{currentCard.answer}</p>
                  {currentCard.explanation && (
                    <p className="text-sm text-muted-foreground text-center max-w-md leading-relaxed">
                      {currentCard.explanation}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action buttons */}
        {isFlipped ? (
          <div className="flex gap-4 justify-center animate-slide-up">
            <Button
              variant="outline"
              size="lg"
              className="flex-1 max-w-[180px] h-14 border-destructive/30 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-all duration-300 bg-transparent"
              onClick={() => handleResponse(false)}
            >
              <X className="h-5 w-5 mr-2" />
              Again
            </Button>
            <Button
              size="lg"
              className="flex-1 max-w-[180px] h-14 bg-success hover:bg-success/90 text-success-foreground transition-all duration-300 btn-shine"
              onClick={() => handleResponse(true)}
            >
              <Check className="h-5 w-5 mr-2" />
              Got it
            </Button>
          </div>
        ) : (
          <div className="flex justify-center animate-slide-up">
            <Button
              size="lg"
              onClick={handleFlip}
              className="h-14 px-8 btn-shine bg-foreground text-background hover:bg-foreground/90"
            >
              Show Answer
              <ChevronRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function StudyHeader({ deckTitle }: { deckTitle: string }) {
  return (
    <header className="border-b border-border/40 glass sticky top-0 z-50">
      <div className="container flex h-14 items-center px-4">
        <Link
          href="/dashboard"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Exit Study
        </Link>
        <span className="mx-4 text-border/50">|</span>
        <span className="text-sm font-medium truncate">{deckTitle}</span>
      </div>
    </header>
  );
}



export default function StudyPage({
  params,
}: {
  params: Promise<{ deckId: string }>;
}) {
  const resolvedParams = use(params);

  return <StudyContent deckId={resolvedParams.deckId} />;
}
