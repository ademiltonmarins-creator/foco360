import { useState, useEffect } from "react";
import { Plus, LayoutGrid, Calendar, TrendingUp } from "lucide-react";
import { HabitCard } from "./components/HabitCard";
import { AddHabitModal } from "./components/AddHabitModal";
import { StatsOverview } from "./components/StatsOverview";
import { CalendarView } from "./components/CalendarView";
import { ProgressCharts } from "./components/ProgressCharts";
import { InstallPrompt } from "./components/InstallPrompt";
import { Habit } from "./components/types";

type ViewMode = "habits" | "calendar" | "progress";

function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("habits");
  const [selectedMonth, setSelectedMonth] = useState(new Date());

  // Carregar hábitos do localStorage
  useEffect(() => {
    const savedHabits = localStorage.getItem("habits");
    if (savedHabits) {
      setHabits(JSON.parse(savedHabits));
    }
  }, []);

  // Salvar hábitos no localStorage
  useEffect(() => {
    if (habits.length > 0) {
      localStorage.setItem("habits", JSON.stringify(habits));
    }
  }, [habits]);

  const addHabit = (habitData: {
    name: string;
    categoryId: string;
    frequency: "daily" | "weekly";
    monthlyGoal: number;
  }) => {
    const newHabit: Habit = {
      id: Date.now().toString(),
      ...habitData,
      completedDates: [],
      points: 0,
      createdAt: new Date().toISOString(),
    };
    setHabits([...habits, newHabit]);
  };

  const toggleHabitCompletion = (habitId: string, date: string) => {
    setHabits(habits.map(habit => {
      if (habit.id === habitId) {
        const isAlreadyCompleted = habit.completedDates.includes(date);
        const newCompletedDates = isAlreadyCompleted
          ? habit.completedDates.filter(d => d !== date)
          : [...habit.completedDates, date];
        
        const pointsChange = isAlreadyCompleted ? -10 : 10;
        
        return {
          ...habit,
          completedDates: newCompletedDates,
          points: Math.max(0, habit.points + pointsChange),
        };
      }
      return habit;
    }));
  };

  const deleteHabit = (habitId: string) => {
    setHabits(habits.filter(habit => habit.id !== habitId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-8">
        {/* Cabeçalho */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">
            Construtor de Hábitos
          </h1>
          <p className="text-sm sm:text-base text-gray-500">
            Desenvolva hábitos consistentes e alcance suas metas
          </p>
        </div>

        {/* Navegação por abas */}
        <div className="mb-4 sm:mb-6 flex gap-1 sm:gap-2 border-b border-gray-200 overflow-x-auto">
          <button
            onClick={() => setViewMode("habits")}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-3 font-medium transition-all border-b-2 whitespace-nowrap text-sm sm:text-base ${
              viewMode === "habits"
                ? "border-gray-900 text-gray-900"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            <LayoutGrid className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Meus Hábitos</span>
          </button>
          <button
            onClick={() => setViewMode("calendar")}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-3 font-medium transition-all border-b-2 whitespace-nowrap text-sm sm:text-base ${
              viewMode === "calendar"
                ? "border-gray-900 text-gray-900"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Calendário</span>
          </button>
          <button
            onClick={() => setViewMode("progress")}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 sm:py-3 font-medium transition-all border-b-2 whitespace-nowrap text-sm sm:text-base ${
              viewMode === "progress"
                ? "border-gray-900 text-gray-900"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Evolução</span>
          </button>
        </div>

        {/* Conteúdo baseado na aba selecionada */}
        {viewMode === "habits" && (
          <>
            {/* Estatísticas gerais */}
            {habits.length > 0 && <StatsOverview habits={habits} />}

            {/* Botão adicionar hábito */}
            <div className="mb-6">
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors shadow-sm"
              >
                <Plus className="w-5 h-5" />
                Adicionar Novo Hábito
              </button>
            </div>

            {/* Lista de hábitos */}
            {habits.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <div className="max-w-md mx-auto">
                  <div className="text-6xl mb-4">🎯</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Nenhum hábito ainda
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Comece sua jornada de transformação criando seu primeiro hábito!
                  </p>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                    Criar Primeiro Hábito
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {habits.map(habit => (
                  <HabitCard
                    key={habit.id}
                    habit={habit}
                    onToggle={toggleHabitCompletion}
                    onDelete={deleteHabit}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {viewMode === "calendar" && (
          <CalendarView 
            habits={habits} 
            selectedMonth={selectedMonth}
            onMonthChange={setSelectedMonth}
          />
        )}

        {viewMode === "progress" && (
          <>
            {habits.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <div className="max-w-md mx-auto">
                  <div className="text-6xl mb-4">📊</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Sem dados ainda
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Crie hábitos e complete-os para ver sua evolução!
                  </p>
                  <button
                    onClick={() => {
                      setViewMode("habits");
                      setIsModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                    Criar Primeiro Hábito
                  </button>
                </div>
              </div>
            ) : (
              <ProgressCharts habits={habits} />
            )}
          </>
        )}

        {/* Modal de adicionar hábito */}
        <AddHabitModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAdd={addHabit}
        />
        
        {/* Prompt de instalação PWA */}
        <InstallPrompt />
      </div>
    </div>
  );
}

export default App;
