"use client";

import { Flame, Target, Clock, Layers } from "lucide-react";

interface StatsCardsProps {
  stats: {
    studyStreak: number;
    totalCardsStudied: number;
    accuracy: number;
    totalStudyTime: number;
    dueCardsCount: number;
  };
}

export function StatsCards({ stats }: StatsCardsProps) {
  const formatTime = (ms: number) => {
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const cards = [
    {
      title: "Study Streak",
      value: stats.studyStreak,
      suffix: stats.studyStreak === 1 ? "day" : "days",
      icon: Flame,
      gradient: "from-warning/20 to-warning/5",
      iconColor: "text-warning",
      borderColor: "border-warning/20",
    },
    {
      title: "Cards Studied",
      value: stats.totalCardsStudied,
      suffix: "",
      icon: Layers,
      gradient: "from-accent/20 to-accent/5",
      iconColor: "text-accent",
      borderColor: "border-accent/20",
    },
    {
      title: "Accuracy",
      value: stats.accuracy,
      suffix: "%",
      icon: Target,
      gradient: "from-success/20 to-success/5",
      iconColor: "text-success",
      borderColor: "border-success/20",
    },
    {
      title: "Study Time",
      value: formatTime(stats.totalStudyTime),
      suffix: "",
      icon: Clock,
      gradient: "from-chart-2/20 to-chart-2/5",
      iconColor: "text-chart-2",
      borderColor: "border-chart-2/20",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <div 
          key={card.title} 
          className={`relative group rounded-2xl border ${card.borderColor} bg-gradient-to-br ${card.gradient} backdrop-blur-sm p-5 card-hover overflow-hidden`}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {/* Subtle glow effect on hover */}
          <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
          
          <div className="relative flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-medium">{card.title}</p>
              <div className="flex items-baseline gap-1.5 mt-2">
                <span className="text-3xl font-bold tracking-tight">{card.value}</span>
                {card.suffix && (
                  <span className="text-sm font-medium text-muted-foreground">
                    {card.suffix}
                  </span>
                )}
              </div>
            </div>
            <div className={`p-2.5 rounded-xl bg-background/50 border ${card.borderColor} group-hover:scale-110 transition-transform duration-300`}>
              <card.icon className={`h-5 w-5 ${card.iconColor}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
