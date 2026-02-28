"use client";

import { redirect } from "next/navigation";
import { Brain, Sparkles, Layers, Users, Zap, BarChart3, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function FloatingCard({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <div
      className={`absolute w-32 h-20 rounded-xl glass border border-border/30 shadow-lg ${className}`}
      style={{
        animation: `float 6s ease-in-out infinite`,
        animationDelay: `${delay}s`
      }}
    >
      <div className="p-3 h-full flex flex-col justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-accent/20" />
          <div className="h-2 w-12 rounded-full bg-muted" />
        </div>
        <div className="space-y-1">
          <div className="h-1.5 w-full rounded-full bg-muted" />
          <div className="h-1.5 w-3/4 rounded-full bg-muted" />
        </div>
      </div>
    </div>
  );
}

function AnimatedGradientOrb({ className }: { className?: string }) {
  return (
    <div className={`absolute rounded-full blur-3xl animate-glow-pulse ${className}`} />
  );
}

function LandingPage() {
  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered Generation",
      description: "Generate flashcards instantly from text, URLs, PDFs, or images using advanced AI.",
      gradient: "from-accent/20 to-accent/5",
    },
    {
      icon: Layers,
      title: "Spaced Repetition",
      description: "Master content efficiently with our SM-2 algorithm that optimizes review timing.",
      gradient: "from-chart-2/20 to-chart-2/5",
    },
    {
      icon: BarChart3,
      title: "Smart Analytics",
      description: "Track your progress with detailed statistics and performance insights.",
      gradient: "from-chart-4/20 to-chart-4/5",
    },
    {
      icon: Users,
      title: "Social Learning",
      description: "Share decks, follow friends, and discover community-created content.",
      gradient: "from-chart-3/20 to-chart-3/5",
    },
    {
      icon: Zap,
      title: "Multiple Study Modes",
      description: "Review, quiz, exam simulation, and timed challenges to suit your learning style.",
      gradient: "from-chart-5/20 to-chart-5/5",
    },
  ];

  const stats = [
    { value: "10M+", label: "Cards Created" },
    { value: "500K+", label: "Active Users" },
    { value: "98%", label: "Success Rate" },
    { value: "4.9", label: "App Rating" },
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <AnimatedGradientOrb className="w-[600px] h-[600px] bg-accent/20 -top-48 -right-48" />
        <AnimatedGradientOrb className="w-[500px] h-[500px] bg-chart-2/15 -bottom-32 -left-32" />
        <AnimatedGradientOrb className="w-[400px] h-[400px] bg-chart-4/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 glass">
        <div className="container flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center shadow-lg group-hover:glow-sm transition-all duration-300">
              <Brain className="h-5 w-5 text-accent-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">FlashMind</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              How it Works
            </a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild className="hidden sm:inline-flex">
              <Link href="/discover">Explore</Link>
            </Button>
            <Button asChild className="btn-shine bg-foreground text-background hover:bg-foreground/90">
              <Link href="/dashboard">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32">
          <div className="container px-4">
            <div className="relative max-w-4xl mx-auto text-center">
              {/* Floating cards decoration */}
              <FloatingCard className="hidden lg:block -left-32 top-20 opacity-60" delay={0} />
              <FloatingCard className="hidden lg:block -right-24 top-32 opacity-50" delay={-2} />
              <FloatingCard className="hidden lg:block -left-16 bottom-0 opacity-40" delay={-4} />

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-border/50 mb-8 animate-slide-down">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
                </span>
                <span className="text-sm text-muted-foreground">Now with GPT-4 powered generation</span>
              </div>

              {/* Main heading */}
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-slide-up">
                <span className="block">Master Any Subject</span>
                <span className="block mt-2 gradient-text">with AI Flashcards</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up stagger-1 text-balance">
                Create, study, and share intelligent flashcards. Powered by spaced repetition
                and AI generation for effective, efficient learning.
              </p>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up stagger-2">
                <Button size="lg" asChild className="h-14 px-8 text-base btn-shine bg-foreground text-background hover:bg-foreground/90 glow-sm">
                  <Link href="/dashboard">
                    Start Learning Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="h-14 px-8 text-base border-border/50 hover:bg-secondary/80 bg-transparent">
                  <Link href="/discover">
                    Explore Public Decks
                  </Link>
                </Button>
              </div>

              {/* Social proof */}
              <div className="flex items-center justify-center gap-8 mt-12 animate-slide-up stagger-3">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-background bg-gradient-to-br from-muted to-muted-foreground/20"
                    />
                  ))}
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-warning fill-warning" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">Loved by 500K+ learners</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 border-y border-border/40">
          <div className="container px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="text-center animate-scale-in"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="text-4xl md:text-5xl font-bold tracking-tight gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 md:py-32">
          <div className="container px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                Everything You Need to <span className="gradient-text">Learn</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-lg">
                A complete learning platform designed for students, professionals, and lifelong learners.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {features.map((feature, i) => (
                <div
                  key={feature.title}
                  className={`group relative p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm card-hover animate-slide-up`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 flex items-center justify-center mb-4 group-hover:glow-sm transition-all duration-300">
                      <feature.icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it Works Section */}
        <section id="how-it-works" className="py-24 bg-gradient-to-b from-muted/30 to-transparent">
          <div className="container px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                Start Learning in <span className="gradient-text">3 Steps</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  step: "01",
                  title: "Create or Import",
                  description: "Build decks manually or let AI generate cards from any content source.",
                },
                {
                  step: "02",
                  title: "Study Smart",
                  description: "Use spaced repetition and multiple study modes to optimize retention.",
                },
                {
                  step: "03",
                  title: "Track Progress",
                  description: "Monitor your learning with detailed analytics and streak tracking.",
                },
              ].map((item, i) => (
                <div key={item.step} className="relative animate-slide-up" style={{ animationDelay: `${i * 0.15}s` }}>
                  {i < 2 && (
                    <div className="hidden md:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-border to-transparent z-0" />
                  )}
                  <div className="relative text-center p-6">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 mb-6 glow-sm">
                      <span className="text-3xl font-bold gradient-text">{item.step}</span>
                    </div>
                    <h3 className="font-semibold text-xl mb-3">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24">
          <div className="container px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                Simple, <span className="gradient-text">Transparent</span> Pricing
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-lg">
                Start free and upgrade when you need more power.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Free Plan */}
              <div className="relative p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm animate-slide-up">
                <h3 className="text-2xl font-bold mb-2">Free</h3>
                <p className="text-muted-foreground mb-6">Perfect for getting started</p>
                <div className="mb-8">
                  <span className="text-5xl font-bold">$0</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {["100 cards per deck", "5 AI generations/month", "Basic analytics", "Community decks"].map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-success" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full h-12 bg-transparent" asChild>
                  <Link href="/dashboard">Get Started</Link>
                </Button>
              </div>

              {/* Pro Plan */}
              <div className="relative p-8 rounded-2xl border-2 border-accent/50 bg-card/50 backdrop-blur-sm glow-sm animate-slide-up stagger-1">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium">
                  Most Popular
                </div>
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <p className="text-muted-foreground mb-6">For serious learners</p>
                <div className="mb-8">
                  <span className="text-5xl font-bold">$9</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {["Unlimited cards", "Unlimited AI generation", "Advanced analytics", "Priority support", "Offline mode", "Custom themes"].map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-success" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full h-12 btn-shine bg-foreground text-background hover:bg-foreground/90" asChild>
                  <Link href="/dashboard">Upgrade to Pro</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent" />
          <div className="container px-4 text-center relative">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
              Ready to Start <span className="gradient-text">Learning</span>?
            </h2>
            <p className="text-muted-foreground mb-10 max-w-lg mx-auto text-lg">
              Join thousands of learners using FlashMind to achieve their goals.
            </p>
            <Button size="lg" asChild className="h-14 px-10 text-base btn-shine bg-foreground text-background hover:bg-foreground/90 glow-accent">
              <Link href="/dashboard">
                Create Your First Deck
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 glass">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center">
                <Brain className="h-4 w-4 text-accent-foreground" />
              </div>
              <span className="font-semibold">FlashMind</span>
            </div>
            <nav className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Blog</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Support</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy</a>
            </nav>
            <p className="text-sm text-muted-foreground">
              Built with AI for smarter learning.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function AuthenticatedRedirect() {
  redirect("/dashboard");
}

export default function HomePage() {
  return <LandingPage />;
}
