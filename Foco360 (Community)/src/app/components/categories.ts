import {
  Dumbbell,
  BookOpen,
  Brain,
  Heart,
  Wallet,
  Users,
  Palette,
  Home,
  Briefcase,
  Utensils,
  Moon,
  Droplets,
  LucideIcon,
} from "lucide-react";

export interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
  bgColor: string;
  iconColor: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "fitness",
    name: "Saúde e Fitness",
    icon: Dumbbell,
    bgColor: "bg-gray-100",
    iconColor: "text-gray-700",
  },
  {
    id: "learning",
    name: "Aprendizado",
    icon: BookOpen,
    bgColor: "bg-gray-200",
    iconColor: "text-gray-800",
  },
  {
    id: "productivity",
    name: "Produtividade",
    icon: Briefcase,
    bgColor: "bg-gray-300",
    iconColor: "text-gray-900",
  },
  {
    id: "mindfulness",
    name: "Bem-estar Mental",
    icon: Brain,
    bgColor: "bg-gray-400",
    iconColor: "text-white",
  },
  {
    id: "health",
    name: "Saúde",
    icon: Heart,
    bgColor: "bg-gray-500",
    iconColor: "text-white",
  },
  {
    id: "finance",
    name: "Finanças",
    icon: Wallet,
    bgColor: "bg-gray-600",
    iconColor: "text-white",
  },
  {
    id: "social",
    name: "Relacionamentos",
    icon: Users,
    bgColor: "bg-gray-700",
    iconColor: "text-white",
  },
  {
    id: "creativity",
    name: "Criatividade",
    icon: Palette,
    bgColor: "bg-gray-800",
    iconColor: "text-white",
  },
  {
    id: "home",
    name: "Casa e Organização",
    icon: Home,
    bgColor: "bg-gray-900",
    iconColor: "text-white",
  },
  {
    id: "nutrition",
    name: "Alimentação",
    icon: Utensils,
    bgColor: "bg-gray-500",
    iconColor: "text-white",
  },
  {
    id: "sleep",
    name: "Sono",
    icon: Moon,
    bgColor: "bg-gray-800",
    iconColor: "text-white",
  },
  {
    id: "hydration",
    name: "Hidratação",
    icon: Droplets,
    bgColor: "bg-gray-400",
    iconColor: "text-white",
  },
];
