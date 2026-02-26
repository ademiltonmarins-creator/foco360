import { useMemo } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Habit } from "./types";

interface ProgressChartsProps {
  habits: Habit[];
}

export function ProgressCharts({ habits }: ProgressChartsProps) {
  // Dados dos últimos 30 dias
  const last30DaysData = useMemo(() => {
    const data = [];
    const today = new Date();
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      
      const completed = habits.filter(habit =>
        habit.completedDates.includes(dateStr)
      ).length;
      
      data.push({
        date: date.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }),
        completados: completed,
        total: habits.length,
      });
    }
    
    return data;
  }, [habits]);

  // Dados por hábito (últimos 30 dias)
  const habitProgressData = useMemo(() => {
    const today = new Date();
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(today.getDate() - 30);
    
    return habits.map(habit => {
      const completedInPeriod = habit.completedDates.filter(dateStr => {
        const date = new Date(dateStr);
        return date >= thirtyDaysAgo && date <= today;
      }).length;
      
      return {
        name: habit.name.substring(0, 20) + (habit.name.length > 20 ? "..." : ""),
        completados: completedInPeriod,
      };
    }).sort((a, b) => b.completados - a.completados);
  }, [habits]);

  // Calcular estatísticas
  const stats = useMemo(() => {
    const totalCompletions = habits.reduce((sum, habit) => sum + habit.completedDates.length, 0);
    const avgCompletionsPerHabit = habits.length > 0 ? (totalCompletions / habits.length).toFixed(1) : 0;
    
    // Melhor streak entre todos os hábitos
    let bestStreak = 0;
    habits.forEach(habit => {
      const sortedDates = [...habit.completedDates].sort().reverse();
      let currentStreak = 0;
      const todayDate = new Date();
      
      for (let i = 0; i < sortedDates.length; i++) {
        const checkDate = new Date(todayDate);
        checkDate.setDate(todayDate.getDate() - i);
        const checkDateStr = checkDate.toISOString().split("T")[0];
        
        if (sortedDates.includes(checkDateStr)) {
          currentStreak++;
        } else {
          break;
        }
      }
      
      if (currentStreak > bestStreak) {
        bestStreak = currentStreak;
      }
    });
    
    return { totalCompletions, avgCompletionsPerHabit, bestStreak };
  }, [habits]);

  return (
    <div className="space-y-6">
      {/* Estatísticas resumidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">Total de Conclusões</p>
          <p className="text-3xl font-bold text-gray-900">{stats.totalCompletions}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">Média por Hábito</p>
          <p className="text-3xl font-bold text-gray-900">{stats.avgCompletionsPerHabit}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm text-gray-600 mb-1">Melhor Sequência</p>
          <p className="text-3xl font-bold text-gray-900">{stats.bestStreak} dias</p>
        </div>
      </div>

      {/* Gráfico de linha - Evolução diária */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Evolução Diária (Últimos 30 dias)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={last30DaysData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="date" 
              tick={{ fill: "#6b7280", fontSize: 12 }}
              stroke="#9ca3af"
            />
            <YAxis 
              tick={{ fill: "#6b7280", fontSize: 12 }}
              stroke="#9ca3af"
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "#ffffff", 
                border: "1px solid #e5e7eb",
                borderRadius: "8px"
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="completados" 
              stroke="#374151" 
              strokeWidth={2}
              name="Hábitos Completados"
              dot={{ fill: "#374151", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Gráfico de barras - Por hábito */}
      {habitProgressData.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Desempenho por Hábito (Últimos 30 dias)
          </h3>
          <ResponsiveContainer width="100%" height={Math.max(300, habitProgressData.length * 50)}>
            <BarChart data={habitProgressData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                type="number"
                tick={{ fill: "#6b7280", fontSize: 12 }}
                stroke="#9ca3af"
              />
              <YAxis 
                type="category"
                dataKey="name" 
                tick={{ fill: "#6b7280", fontSize: 12 }}
                stroke="#9ca3af"
                width={150}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#ffffff", 
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px"
                }}
              />
              <Bar 
                dataKey="completados" 
                fill="#4b5563" 
                radius={[0, 4, 4, 0]}
                name="Conclusões"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}