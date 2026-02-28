"use client";

import Link from "next/link";
import { CURRENT_USER } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Brain, Flame, LogOut, Settings, User, Search, Plus, Sparkles } from "lucide-react";

export function Header() {
  const signOut = () => console.log("Sign out");
  const user = {
    ...CURRENT_USER,
    emailNotifications: true, // properties missing in CURRENT_USER but needed for type safety if strictly typed
    profile: {
      ...CURRENT_USER,
      displayName: CURRENT_USER.name,
      avatarUrl: CURRENT_USER.image,
      studyStreak: CURRENT_USER.streak
    }
  };

  const initials = user?.profile?.displayName
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() || user?.email?.[0]?.toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 glass">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center shadow-lg group-hover:glow-sm transition-all duration-300">
              <Brain className="h-5 w-5 text-accent-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight hidden sm:block">FlashMind</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {[
              { href: "/dashboard", label: "Dashboard" },
              { href: "/discover", label: "Discover" },
              { href: "/generate", label: "AI Generate", icon: Sparkles },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-lg transition-all"
              >
                {link.icon && <link.icon className="h-4 w-4" />}
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild className="h-9 w-9 hover:bg-secondary/50">
            <Link href="/search">
              <Search className="h-4 w-4" />
              <span className="sr-only">Search</span>
            </Link>
          </Button>

          <Button size="sm" asChild className="hidden sm:flex h-9 bg-foreground text-background hover:bg-foreground/90 btn-shine">
            <Link href="/decks/new">
              <Plus className="h-4 w-4 mr-1.5" />
              New Deck
            </Link>
          </Button>

          {user?.profile?.studyStreak && user.profile.studyStreak > 0 && (
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-warning/20 to-warning/10 border border-warning/20">
              <Flame className="h-4 w-4 text-warning" />
              <span className="text-sm font-semibold text-warning">{user.profile.studyStreak}</span>
            </div>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-full hover:ring-2 hover:ring-accent/20 transition-all">
                <Avatar className="h-9 w-9 border-2 border-border">
                  <AvatarImage src={user?.profile?.avatarUrl || "/placeholder.svg"} alt={user?.profile?.displayName || "User"} />
                  <AvatarFallback className="bg-gradient-to-br from-accent/20 to-accent/5 text-foreground font-medium">
                    {initials}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 glass-strong" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {user?.profile?.displayName || "User"}
                  </p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user?.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem asChild className="cursor-pointer">
                <Link href={`/profile/${user?.profile?.username || ''}`}>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="cursor-pointer">
                <Link href="/settings">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem
                onClick={() => signOut()}
                className="text-destructive focus:text-destructive cursor-pointer"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
