"use client";

import { Button } from "@/components/ui/button";
import { Plus, Sparkles, BookOpen, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

export function QuickActions() {
  const actions = [
    {
      title: "Create Deck",
      description: "Start a new collection",
      icon: Plus,
      href: "/decks/new",
      gradient: "from-accent/20 to-accent/5",
      iconBg: "bg-accent/20",
      iconColor: "text-accent",
    },
    {
      title: "AI Generate",
      description: "Create cards with AI",
      icon: Sparkles,
      href: "/generate",
      gradient: "from-chart-4/20 to-chart-4/5",
      iconBg: "bg-chart-4/20",
      iconColor: "text-chart-4",
    },
    {
      title: "Study Now",
      description: "Review due cards",
      icon: BookOpen,
      href: "/study",
      gradient: "from-success/20 to-success/5",
      iconBg: "bg-success/20",
      iconColor: "text-success",
    },
    {
      title: "Find Friends",
      description: "Connect with others",
      icon: Users,
      href: "/discover",
      gradient: "from-chart-2/20 to-chart-2/5",
      iconBg: "bg-chart-2/20",
      iconColor: "text-chart-2",
    },
  ];

  return (
    <div className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-5">
      <h3 className="font-semibold mb-4">Quick Actions</h3>
      <div className="space-y-2">
        {actions.map((action) => (
          <Link
            key={action.title}
            href={action.href}
            className={`group flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r ${action.gradient} border border-transparent hover:border-border/50 transition-all duration-300`}
          >
            <div className={`p-2 rounded-lg ${action.iconBg}`}>
              <action.icon className={`h-4 w-4 ${action.iconColor}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sm">{action.title}</div>
              <div className="text-xs text-muted-foreground">
                {action.description}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
          </Link>
        ))}
      </div>
    </div>
  );
}
