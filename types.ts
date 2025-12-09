export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  benefit: string; // The specific value provided
  icon: string; // Emoji or simple string identifier for icon logic
  stats: string; // e.g. "%40 Verim Artışı"
  initialVotes: number; // Mock data for the leaderboard
}
