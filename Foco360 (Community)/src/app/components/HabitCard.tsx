import { CheckCircle2, Circle, Flame, Target, Trophy } from "lucide-react";
import { Habit } from "./types";
import { CATEGORIES } from "./categories";

interface HabitCardProps {
  habit: Habit;
  onToggle: (habitId: string, date: string) => void;
  onDelete: (habitId: string) => void;
}

export function HabitCard({ habit, onToggle, onDelete }: HabitCardProps) {
  const today = new Date().toISOString().split("T")[0];
  const isCompletedToday = habit.completedDates.includes(today);

  // Encontrar a categoria do hábito
  const category = CATEGORIES.find(cat => cat.id === habit.categoryId) || CATEGORIES[0];
  const CategoryIcon = category.icon;

  // Calcular streak atual
  const calculateStreak = () => {
    const sortedDates = [...habit.completedDates].sort().reverse();
    let streak = 0;
    const todayDate = new Date();
    
    for (let i = 0; i < sortedDates.length; i++) {
      const checkDate = new Date(todayDate);
      checkDate.setDate(todayDate.getDate() - i);
      const checkDateStr = checkDate.toISOString().split("T")[0];
      
      if (sortedDates.includes(checkDateStr)) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  };

  const streak = calculateStreak();

  // Calcular progresso mensal
  const calculateMonthlyProgress = () => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    const completedThisMonth = habit.completedDates.filter(dateStr => {
      const date = new Date(dateStr);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    }).length;
    
    return completedThisMonth;
  };

  const monthlyProgress = calculateMonthlyProgress();
  const monthlyGoalProgress = habit.monthlyGoal > 0 
    ? Math.min((monthlyProgress / habit.monthlyGoal) * 100, 100) 
    : 0;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4 gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 sm:gap-3 mb-2">
            <div className={`${category.bgColor} ${category.iconColor} p-2 rounded-lg flex-shrink-0`}>
              <CategoryIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 truncate">{habit.name}</h3>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 capitalize">
            Frequência: {habit.frequency === "daily" ? "Diária" : "Semanal"}
          </p>
        </div>
        <button
          onClick={() => onDelete(habit.id)}
          className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {/* Botão de completar */}
      <button
        onClick={() => onToggle(habit.id, today)}
        className={`w-full flex items-center justify-center gap-2 py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg text-sm sm:text-base font-medium transition-all ${
          isCompletedToday
            ? "bg-gray-100 text-gray-900 border-2 border-gray-900"
            : "bg-gray-50 text-gray-700 border-2 border-gray-200 hover:border-gray-300"
        }`}
      >
        {isCompletedToday ? (
          <>
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="truncate">Concluído hoje!</span>
          </>
        ) : (
          <>
            <Circle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="truncate">Marcar como completo</span>
          </>
        )}
      </button>

      {/* Estatísticas */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-4">
        {/* Streak */}
        <div className="bg-gray-100 rounded-lg p-2 sm:p-3 text-center">
          <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 mx-auto mb-1" />
          <p className="text-lg sm:text-2xl font-bold text-gray-900">{streak}</p>
          <p className="text-[10px] sm:text-xs text-gray-600 leading-tight">dias seguidos</p>
        </div>

        {/* Pontuação */}
        <div className="bg-gray-100 rounded-lg p-2 sm:p-3 text-center">
          <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 mx-auto mb-1" />
          <p className="text-lg sm:text-2xl font-bold text-gray-900">{habit.points}</p>
          <p className="text-[10px] sm:text-xs text-gray-600 leading-tight">pontos</p>
        </div>

        {/* Meta mensal */}
        <div className="bg-gray-100 rounded-lg p-2 sm:p-3 text-center">
          <Target className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 mx-auto mb-1" />
          <p className="text-lg sm:text-2xl font-bold text-gray-900">
            {monthlyProgress}/{habit.monthlyGoal}
          </p>
          <p className="text-[10px] sm:text-xs text-gray-600 leading-tight">meta mensal</p>
        </div>
      </div>

      {/* Barra de progresso da meta mensal */}
      {habit.monthlyGoal > 0 && (
        <div className="mt-4">
          <div className="flex justify-between text-[10px] sm:text-xs text-gray-600 mb-1">
            <span>Progresso da meta</span>
            <span>{Math.round(monthlyGoalProgress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gray-800 h-2 rounded-full transition-all duration-300"
              style={{ width: `${monthlyGoalProgress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}