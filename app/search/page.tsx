"use client";

import { useState } from "react";
import { DECKS } from "@/lib/data";
import { Header } from "@/components/layout/header";
import { DeckCard } from "@/components/decks/deck-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Loader2, Search as SearchIcon, Users, Layers } from "lucide-react";
import Link from "next/link";

function SearchContent() {
  const [searchQuery, setSearchQuery] = useState("");

  const deckResults = DECKS.filter(d =>
    searchQuery.length >= 2 && (
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const userResults: any[] = []; // Mock user results for now

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container max-w-4xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Search</h1>
          <p className="text-muted-foreground">
            Find decks and people across FlashMind.
          </p>
        </div>

        <div className="mb-8">
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search decks, users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 text-lg"
              autoFocus
            />
          </div>
          {searchQuery.length > 0 && searchQuery.length < 2 && (
            <p className="text-sm text-muted-foreground mt-2">
              Type at least 2 characters to search
            </p>
          )}
        </div>

        {searchQuery.length >= 2 && (
          <Tabs defaultValue="decks" className="space-y-6">
            <TabsList>
              <TabsTrigger value="decks" className="gap-2">
                <Layers className="h-4 w-4" />
                Decks
                {deckResults && deckResults.length > 0 && (
                  <span className="ml-1 text-xs bg-muted px-1.5 py-0.5 rounded">
                    {deckResults.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="users" className="gap-2">
                <Users className="h-4 w-4" />
                People
                {userResults && userResults.length > 0 && (
                  <span className="ml-1 text-xs bg-muted px-1.5 py-0.5 rounded">
                    {userResults.length}
                  </span>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="decks">
              {!deckResults ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : deckResults.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-border rounded-lg">
                  <h3 className="text-lg font-medium mb-2">No decks found</h3>
                  <p className="text-sm text-muted-foreground">
                    Try a different search term.
                  </p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {deckResults.map((deck) => (
                    <DeckCard
                      key={deck._id}
                      deck={deck}
                      showCreator
                      creator={deck.creator}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="users">
              {!userResults ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : userResults.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-border rounded-lg">
                  <h3 className="text-lg font-medium mb-2">No users found</h3>
                  <p className="text-sm text-muted-foreground">
                    Try a different search term.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {userResults.map((profile) => (
                    <Link
                      key={profile._id}
                      href={`/users/${profile.username}`}
                      className="flex items-center gap-4 p-4 rounded-lg border border-border/50 hover:border-accent/30 transition-colors"
                    >
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={profile.avatarUrl ?? undefined} />
                        <AvatarFallback className="bg-accent/10 text-accent">
                          {profile.displayName?.[0]?.toUpperCase() ||
                            profile.username[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium">
                          {profile.displayName || profile.username}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          @{profile.username}
                        </p>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {profile.totalDecks} decks
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        )}

        {searchQuery.length === 0 && (
          <div className="text-center py-12">
            <SearchIcon className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
            <p className="text-muted-foreground">
              Start typing to search for decks and people.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default function SearchPage() {
  return <SearchContent />;
}
