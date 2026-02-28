"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Loader2, Brain, Sparkles } from "lucide-react";

export function AuthForm() {
  const signIn = async (provider: string) => console.log("Sign in with", provider);
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn("google");
    } catch {
      toast.error("Sign in failed. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full max-w-md">
      {/* Background glow */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-accent/20 via-accent/10 to-accent/20 blur-2xl animate-glow-pulse" />

      <div className="relative glass-strong rounded-2xl p-8 shadow-2xl">
        {/* Logo & Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent/70 mb-4 glow-sm">
            <Brain className="w-8 h-8 text-accent-foreground" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            Welcome to <span className="gradient-text">FlashMind</span>
          </h1>
          <p className="text-muted-foreground">
            Master any subject with AI-powered flashcards
          </p>
        </div>

        {/* Features preview */}
        <div className="flex items-center justify-center gap-6 mb-8">
          {[
            { icon: Sparkles, label: "AI Generation" },
            {
              icon: () => (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v4m0 12v4M2 12h4m12 0h4" />
                  <circle cx="12" cy="12" r="6" />
                </svg>
              ), label: "Spaced Repetition"
            },
            {
              icon: () => (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              ), label: "Social Learning"
            },
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center gap-1 text-muted-foreground">
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                <feature.icon className="w-4 h-4" />
              </div>
              <span className="text-xs">{feature.label}</span>
            </div>
          ))}
        </div>

        {/* Google Sign In Button */}
        <Button
          onClick={handleGoogleSignIn}
          disabled={isLoading}
          size="lg"
          className="w-full h-14 text-base font-medium bg-foreground text-background hover:bg-foreground/90 transition-all duration-300 btn-shine relative overflow-hidden group"
        >
          {isLoading ? (
            <Loader2 className="mr-3 h-5 w-5 animate-spin" />
          ) : (
            <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
          )}
          Continue with Google
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </Button>

        {/* Terms */}
        <p className="text-center text-xs text-muted-foreground mt-6 leading-relaxed">
          By continuing, you agree to our{" "}
          <a href="#" className="underline hover:text-foreground transition-colors">Terms of Service</a>
          {" "}and{" "}
          <a href="#" className="underline hover:text-foreground transition-colors">Privacy Policy</a>
        </p>
      </div>
    </div>
  );
}
