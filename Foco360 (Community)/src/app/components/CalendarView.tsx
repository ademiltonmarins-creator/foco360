import { useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Habit } from "./types";

interface CalendarViewProps {
  habits: Habit[];
  selectedMonth: Date;
  onMonthChange: (date: Date) => void;
}

export function CalendarView({ habits, selectedMonth, onMonthChange }: CalendarViewProps) {
  const { calendarDays, monthName, year } = useMemo(() => {
    const year = selectedMonth.getFullYear();
    const month = selectedMonth.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDayOfWeek = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    
    const days: Array<{ date: Date | null; dayNumber: number | null }> = [];
    
    // Adicionar dias vazios do início
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push({ date: null, dayNumber: null });
    }
    
    // Adicionar dias do mês
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({
        date: new Date(year, month, day),
        dayNumber: day,
      });
    }
    
    const monthName = firstDay.toLocaleDateString("pt-BR", { month: "long" });
    
    return { calendarDays: days, monthName, year };
  }, [selectedMonth]);

  const getCompletionsForDate = (date: Date | null) => {
    if (!date) return 0;
    const dateStr = date.toISOString().split("T")[0];
    return habits.filter(habit => habit.completedDates.includes(dateStr)).length;
  };

  const previousMonth = () => {
    const newDate = new Date(selectedMonth);
    newDate.setMonth(newDate.getMonth() - 1);
    onMonthChange(newDate);
  };

  const nextMonth = () => {
    const newDate = new Date(selectedMonth);
    newDate.setMonth(newDate.getMonth() + 1);
    onMonthChange(newDate);
  };

  const getIntensityColor = (completions: number) => {
    if (completions === 0) return "bg-gray-100";
    if (completions === 1) return "bg-gray-300";
    if (completions === 2) return "bg-gray-500";
    if (completions === 3) return "bg-gray-700";
    return "bg-gray-900";
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Cabeçalho do calendário */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 capitalize">
          {monthName} {year}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={previousMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Dias da semana */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map(day => (
          <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Grade do calendário */}
      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((day, index) => {
          const completions = getCompletionsForDate(day.date);
          const dateStr = day.date?.toISOString().split("T")[0];
          const isToday = dateStr === today;
          
          return (
            <div
              key={index}
              className={`aspect-square flex flex-col items-center justify-center rounded-lg transition-all ${
                day.date
                  ? `${getIntensityColor(completions)} ${isToday ? "ring-2 ring-gray-900 ring-offset-2" : ""}`
                  : ""
              }`}
            >
              {day.dayNumber && (
                <>
                  <span className={`text-sm font-medium ${completions > 2 ? "text-white" : "text-gray-700"}`}>
                    {day.dayNumber}
                  </span>
                  {completions > 0 && (
                    <span className={`text-xs ${completions > 2 ? "text-gray-200" : "text-gray-600"}`}>
                      {completions}
                    </span>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Legenda */}
      <div className="mt-6 flex items-center justify-center gap-2">
        <span className="text-xs text-gray-600">Menos</span>
        <div className="flex gap-1">
          <div className="w-4 h-4 bg-gray-100 rounded"></div>
          <div className="w-4 h-4 bg-gray-300 rounded"></div>
          <div className="w-4 h-4 bg-gray-500 rounded"></div>
          <div className="w-4 h-4 bg-gray-700 rounded"></div>
          <div className="w-4 h-4 bg-gray-900 rounded"></div>
        </div>
        <span className="text-xs text-gray-600">Mais</span>
      </div>
    </div>
  );
}
