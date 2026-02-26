import { Trophy, Target, Zap, Award } from "lucide-react";
import { Habit } from "./types";

interface StatsOverviewProps {
  habits: Habit[];
}

export function StatsOverview({ habits }: StatsOverviewProps) {
  const totalPoints = habits.reduce((sum, habit) => sum + habit.points, 0);
  
  const today = new Date().toISOString().split("T")[0];
  const completedToday = habits.filter(habit =>
    habit.completedDates.includes(today)
  ).length;

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  const totalMonthlyCompleted = habits.reduce((sum, habit) => {
    const completedThisMonth = habit.completedDates.filter(dateStr => {
      const date = new Date(dateStr);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    }).length;
    return sum + completedThisMonth;
  }, 0);

  const totalMonthlyGoal = habits.reduce((sum, habit) => sum + habit.monthlyGoal, 0);
  const monthlyProgress = totalMonthlyGoal > 0 
    ? Math.round((totalMonthlyCompleted / totalMonthlyGoal) * 100)
    : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-6 text-white shadow-md">
        <div className="flex items-center justify-between mb-2">
          <Trophy className="w-8 h-8 opacity-80" />
          <span className="text-gray-300 text-sm">Total</span>
        </div>
        <p className="text-3xl font-bold mb-1">{totalPoints}</p>
        <p className="text-gray-300 text-sm">Pontos acumulados</p>
      </div>

      <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg p-6 text-white shadow-md">
        <div className="flex items-center justify-between mb-2">
          <Zap className="w-8 h-8 opacity-80" />
          <span className="text-gray-300 text-sm">Hoje</span>
        </div>
        <p className="text-3xl font-bold mb-1">{completedToday}/{habits.length}</p>
        <p className="text-gray-300 text-sm">Hábitos concluídos</p>
      </div>

      <div className="bg-gradient-to-br from-gray-600 to-gray-700 rounded-lg p-6 text-white shadow-md">
        <div className="flex items-center justify-between mb-2">
          <Target className="w-8 h-8 opacity-80" />
          <span className="text-gray-300 text-sm">Mês</span>
        </div>
        <p className="text-3xl font-bold mb-1">{totalMonthlyCompleted}/{totalMonthlyGoal}</p>
        <p className="text-gray-300 text-sm">Progresso mensal</p>
      </div>

      <div className="bg-gradient-to-br from-gray-500 to-gray-600 rounded-lg p-6 text-white shadow-md">
        <div className="flex items-center justify-between mb-2">
          <Award className="w-8 h-8 opacity-80" />
          <span className="text-gray-300 text-sm">Meta</span>
        </div>
        <p className="text-3xl font-bold mb-1">{monthlyProgress}%</p>
        <p className="text-gray-300 text-sm">Da meta mensal</p>
      </div>
    </div>
  );
}