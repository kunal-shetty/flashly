"use client";

import { useParams } from "next/navigation";
import { DECKS, CURRENT_USER } from "@/lib/data";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users,
  BookOpen,
  Calendar,
  MapPin,
  LinkIcon,
  Trophy,
  Flame,
  Target,
  Clock,
  Heart,
  Eye,
  Copy,
  Loader2,
  UserPlus,
  UserCheck,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { toast } from "sonner";

export default function ProfilePage() {
  const params = useParams();
  const username = params.username as string;

  // Mock profile data based on username
  const isCurrentUser = username === "johndoe" || username === "me";

  const profile = isCurrentUser ? {
    ...CURRENT_USER,
    username: "johndoe",
    displayName: "John Doe",
    bio: "Passionate learner & flashcard enthusiast",
    location: "New York, USA",
    website: "https://example.com",
    _creationTime: Date.now() - 100000000,
    decks: DECKS.filter(d => d.authorId === CURRENT_USER._id),
    followerCount: 120,
    followingCount: 45,
    currentStreak: 15,
    longestStreak: 30,
    totalCardsStudied: 1500,
    cardsMastered: 1200,
    totalStudyTime: 3600,
    xp: 5000,
    level: 5,
    achievements: ["Early Adopter", "Streak Master"],
    avatarUrl: null
  } : null;

  const currentUser = CURRENT_USER;
  const isFollowing = false;

  const followUser = async (args: any) => { };
  const unfollowUser = async (args: any) => { };

  if (profile === undefined) {
    return (
      <div className="min-h-screen bg-background">
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-chart-2/10 rounded-full blur-3xl animate-float-delayed" />
        </div>
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="flex justify-center py-20">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl animate-pulse" />
              <Loader2 className="relative h-10 w-10 animate-spin text-accent" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-background">
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
        </div>
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center py-20">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-destructive/10 rounded-full blur-2xl" />
              <div className="relative w-24 h-24 rounded-full bg-card border border-border/50 flex items-center justify-center">
                <Users className="h-10 w-10 text-muted-foreground" />
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-3">User Not Found</h2>
            <p className="text-muted-foreground mb-6">
              The user @{username} does not exist.
            </p>
            <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/discover">Browse Decks</Link>
            </Button>
          </div>
        </main>
      </div>
    );
  }

  const isOwnProfile = currentUser?._id === profile._id;

  const handleFollow = async () => {
    try {
      if (isFollowing) {
        await unfollowUser({ userId: profile._id });
        toast.success(`Unfollowed @${profile.username}`);
      } else {
        await followUser({ userId: profile._id });
        toast.success(`Following @${profile.username}`);
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  const stats = [
    { label: "Decks", value: profile.decks?.length || 0, icon: BookOpen, color: "text-accent", bg: "bg-accent/10" },
    { label: "Followers", value: profile.followerCount || 0, icon: Users, color: "text-chart-2", bg: "bg-chart-2/10" },
    { label: "Following", value: profile.followingCount || 0, icon: Users, color: "text-chart-3", bg: "bg-chart-3/10" },
    { label: "Streak", value: profile.currentStreak || 0, icon: Flame, color: "text-chart-5", bg: "bg-chart-5/10" },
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
      <main className="container mx-auto px-4 py-8">
        {/* Profile Header Card */}
        <div className="relative mb-8 animate-fade-in-up">
          <div className="absolute inset-0 bg-gradient-to-r from-accent/20 via-chart-2/20 to-accent/20 rounded-3xl blur-xl opacity-50" />
          <div className="relative bg-card/80 backdrop-blur-xl border border-border/50 rounded-3xl p-8">
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-accent to-chart-2 rounded-full blur-lg opacity-30 animate-pulse" />
                <Avatar className="relative h-28 w-28 md:h-36 md:w-36 border-4 border-background shadow-xl">
                  <AvatarImage src={profile.avatarUrl || ""} />
                  <AvatarFallback className="text-3xl bg-gradient-to-br from-accent to-chart-2 text-white">
                    {profile.displayName?.charAt(0) ||
                      profile.username?.charAt(0) ||
                      "U"}
                  </AvatarFallback>
                </Avatar>
              </div>

              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold">
                      {profile.displayName || profile.username}
                    </h1>
                    <p className="text-muted-foreground">@{profile.username}</p>
                  </div>

                  {!isOwnProfile && currentUser && (
                    <Button
                      variant={isFollowing ? "outline" : "default"}
                      onClick={handleFollow}
                      className={`sm:ml-auto ${isFollowing
                          ? "border-border/50 hover:bg-muted"
                          : "bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/25"
                        }`}
                    >
                      {isFollowing ? (
                        <>
                          <UserCheck className="h-4 w-4 mr-2" />
                          Following
                        </>
                      ) : (
                        <>
                          <UserPlus className="h-4 w-4 mr-2" />
                          Follow
                        </>
                      )}
                    </Button>
                  )}

                  {isOwnProfile && (
                    <Button variant="outline" asChild className="sm:ml-auto border-border/50 hover:bg-muted bg-transparent">
                      <Link href="/settings">
                        <Settings className="h-4 w-4 mr-2" />
                        Edit Profile
                      </Link>
                    </Button>
                  )}
                </div>

                {profile.bio && (
                  <p className="text-foreground/80 mb-4 max-w-2xl">{profile.bio}</p>
                )}

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  {profile.location && (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50">
                      <MapPin className="h-4 w-4" />
                      {profile.location}
                    </span>
                  )}
                  {profile.website && (
                    <a
                      href={profile.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 hover:bg-accent/10 hover:text-accent transition-colors"
                    >
                      <LinkIcon className="h-4 w-4" />
                      {profile.website.replace(/^https?:\/\//, "")}
                    </a>
                  )}
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50">
                    <Calendar className="h-4 w-4" />
                    Joined {format(new Date(profile._creationTime), "MMM yyyy")}
                  </span>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="group relative animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative p-4 rounded-2xl border border-border/30 bg-background/50 hover:border-accent/30 transition-colors text-center">
                    <div className={`inline-flex p-2.5 rounded-xl ${stat.bg} mb-3`}>
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Achievements */}
            {profile.achievements && profile.achievements.length > 0 && (
              <div className="mt-8 pt-6 border-t border-border/30">
                <h3 className="text-sm font-medium mb-4 flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-chart-4" />
                  Achievements
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profile.achievements.map((achievement: string) => (
                    <Badge
                      key={achievement}
                      variant="secondary"
                      className="bg-chart-4/10 text-chart-4 border-chart-4/20 px-3 py-1.5"
                    >
                      {achievement}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="decks" className="w-full animate-fade-in-up animation-delay-200">
          <TabsList className="bg-card/50 backdrop-blur-sm border border-border/50 p-1.5">
            <TabsTrigger value="decks" className="gap-2 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-lg px-6">
              <BookOpen className="h-4 w-4" />
              Decks ({profile.decks?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="stats" className="gap-2 data-[state=active]:bg-accent data-[state=active]:text-accent-foreground rounded-lg px-6">
              <Target className="h-4 w-4" />
              Stats
            </TabsTrigger>
          </TabsList>

          <TabsContent value="decks" className="mt-8">
            {profile.decks && profile.decks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {profile.decks.map((deck, index) => (
                  <div
                    key={deck._id}
                    className="group relative animate-fade-in-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-accent/30 transition-all">
                      <Link href={`/decks/${deck._id}`}>
                        <h3 className="font-semibold mb-2 hover:text-accent transition-colors text-lg">
                          {deck.title}
                        </h3>
                      </Link>
                      {deck.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                          {deck.description}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-2 mb-4">
                        {deck.category && (
                          <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                            {deck.category}
                          </Badge>
                        )}
                        {deck.tags?.slice(0, 2).map((tag: string) => (
                          <Badge key={tag} variant="secondary" className="bg-muted/50">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <BookOpen className="h-4 w-4" />
                          {deck.cardCount || 0}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Heart className="h-4 w-4" />
                          {deck.likeCount || 0}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Eye className="h-4 w-4" />
                          {deck.viewCount || 0}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Copy className="h-4 w-4" />
                          {deck.cloneCount || 0}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-accent/10 rounded-full blur-2xl" />
                  <div className="relative w-20 h-20 rounded-full bg-card border border-border/50 flex items-center justify-center">
                    <BookOpen className="h-8 w-8 text-muted-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">No Public Decks</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  {isOwnProfile
                    ? "You haven't shared any decks publicly yet."
                    : "This user hasn't shared any public decks."}
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="stats" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent rounded-2xl blur-xl opacity-50" />
                <div className="relative p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm">
                  <h3 className="font-semibold mb-6 flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <Target className="h-5 w-5 text-accent" />
                    </div>
                    Learning Progress
                  </h3>
                  <div className="space-y-4">
                    {[
                      { label: "Total Cards Studied", value: profile.totalCardsStudied || 0 },
                      { label: "Cards Mastered", value: profile.cardsMastered || 0 },
                      {
                        label: "Current Streak",
                        value: (
                          <span className="flex items-center gap-1">
                            <Flame className="h-4 w-4 text-chart-5" />
                            {profile.currentStreak || 0} days
                          </span>
                        ),
                      },
                      { label: "Best Streak", value: `${profile.longestStreak || 0} days` },
                    ].map((item) => (
                      <div key={item.label} className="flex justify-between items-center p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className="font-medium">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-chart-2/10 to-transparent rounded-2xl blur-xl opacity-50" />
                <div className="relative p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm">
                  <h3 className="font-semibold mb-6 flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-chart-2/10">
                      <Clock className="h-5 w-5 text-chart-2" />
                    </div>
                    Study Time
                  </h3>
                  <div className="space-y-4">
                    {[
                      { label: "Total Study Time", value: `${Math.round((profile.totalStudyTime || 0) / 60)} hours` },
                      { label: "Total XP Earned", value: `${profile.xp || 0} XP` },
                      { label: "Level", value: profile.level || 1 },
                    ].map((item) => (
                      <div key={item.label} className="flex justify-between items-center p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className="font-medium">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
