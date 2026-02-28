"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Loader2, X, Brain } from "lucide-react";

const SUGGESTED_INTERESTS = [
  "Languages",
  "Science",
  "Mathematics",
  "History",
  "Programming",
  "Medicine",
  "Law",
  "Business",
  "Art",
  "Music",
];

function ProfileSetupContent() {
  const router = useRouter();
  // Mock mutations and queries
  const upsertProfile = async (args: any) => { };
  const user = { profile: null }; // Simulate no profile initially, or force user to dashboard if they have one? 
  // Actually, for setup page, we usually check if profile exists. Let's assume for this flow we just allow "setup".

  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleInterest = (interest: string) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter((i) => i !== interest));
    } else if (interests.length < 5) {
      setInterests([...interests, interest]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      toast.error("Username is required");
      return;
    }

    if (!/^[a-z0-9_]+$/.test(username)) {
      toast.error("Username can only contain lowercase letters, numbers, and underscores");
      return;
    }

    setIsLoading(true);
    try {
      await upsertProfile({
        username: username.trim().toLowerCase(),
        displayName: displayName.trim() || undefined,
        bio: bio.trim() || undefined,
        interests: interests.length > 0 ? interests : undefined,
        isPublic: true,
      });
      toast.success("Profile created!");
      router.push("/dashboard");
    } catch (error) {
      if (error instanceof Error && error.message.includes("Username already taken")) {
        toast.error("Username already taken. Please choose another.");
      } else {
        toast.error("Failed to create profile");
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (user?.profile) {
    router.push("/dashboard");
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-lg border-border/50">
        <CardHeader className="text-center">
          <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
            <Brain className="h-6 w-6 text-accent" />
          </div>
          <CardTitle>Set Up Your Profile</CardTitle>
          <CardDescription>
            Tell us a bit about yourself to personalize your learning experience.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Username *</Label>
              <Input
                id="username"
                placeholder="yourname"
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase())}
                disabled={isLoading}
              />
              <p className="text-xs text-muted-foreground">
                This will be your unique identifier on FlashMind.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="displayName">Display Name</Label>
              <Input
                id="displayName"
                placeholder="Your Name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                placeholder="Tell others about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                disabled={isLoading}
                rows={3}
                maxLength={200}
              />
              <p className="text-xs text-muted-foreground text-right">
                {bio.length}/200
              </p>
            </div>

            <div className="space-y-2">
              <Label>Interests (select up to 5)</Label>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_INTERESTS.map((interest) => (
                  <Badge
                    key={interest}
                    variant={interests.includes(interest) ? "default" : "outline"}
                    className="cursor-pointer transition-colors"
                    onClick={() => handleToggleInterest(interest)}
                  >
                    {interest}
                    {interests.includes(interest) && (
                      <X className="h-3 w-3 ml-1" />
                    )}
                  </Badge>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || !username.trim()}
            >
              {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Complete Setup
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              You can always update your profile later in settings.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default function ProfileSetupPage() {
  return <ProfileSetupContent />;
}
