export interface Habit {
  id: string;
  name: string;
  categoryId: string;
  frequency: "daily" | "weekly";
  completedDates: string[];
  points: number;
  monthlyGoal: number;
  createdAt: string;
}