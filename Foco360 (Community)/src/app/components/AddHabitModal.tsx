import { useState } from "react";
import { X } from "lucide-react";
import { CATEGORIES } from "./categories";

interface AddHabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (habit: {
    name: string;
    categoryId: string;
    frequency: "daily" | "weekly";
    monthlyGoal: number;
  }) => void;
}

export function AddHabitModal({ isOpen, onClose, onAdd }: AddHabitModalProps) {
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState(CATEGORIES[0].id);
  const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");
  const [monthlyGoal, setMonthlyGoal] = useState(20);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd({ name: name.trim(), categoryId, frequency, monthlyGoal });
      setName("");
      setCategoryId(CATEGORIES[0].id);
      setFrequency("daily");
      setMonthlyGoal(20);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-3 sm:p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Novo Hábito</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {/* Nome do hábito */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome do hábito
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Exercício físico, Ler livros..."
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                required
              />
            </div>

            {/* Escolher categoria */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 sm:mb-3">
                Escolha uma categoria
              </label>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {CATEGORIES.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setCategoryId(category.id)}
                      className={`flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-lg border-2 transition-all ${
                        categoryId === category.id
                          ? "border-gray-900 bg-gray-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className={`${category.bgColor} ${category.iconColor} p-1.5 sm:p-2 rounded-lg flex-shrink-0`}>
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-gray-700 text-left truncate">
                        {category.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Frequência */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Frequência
              </label>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setFrequency("daily")}
                  className={`py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg border-2 text-sm sm:text-base font-medium transition-all ${
                    frequency === "daily"
                      ? "border-gray-900 bg-gray-100 text-gray-900"
                      : "border-gray-200 text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Diária
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency("weekly")}
                  className={`py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg border-2 text-sm sm:text-base font-medium transition-all ${
                    frequency === "weekly"
                      ? "border-gray-900 bg-gray-100 text-gray-900"
                      : "border-gray-200 text-gray-700 hover:border-gray-300"
                  }`}
                >
                  Semanal
                </button>
              </div>
            </div>

            {/* Meta mensal */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meta mensal: {monthlyGoal} vezes
              </label>
              <input
                type="range"
                min="1"
                max="31"
                value={monthlyGoal}
                onChange={(e) => setMonthlyGoal(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>1</span>
                <span>31</span>
              </div>
            </div>

            {/* Botões */}
            <div className="flex gap-2 sm:gap-3 pt-2 sm:pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 sm:py-3 px-3 sm:px-4 text-sm sm:text-base border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 sm:py-3 px-3 sm:px-4 text-sm sm:text-base bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Adicionar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}