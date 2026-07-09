export interface FunctionalityType {
  id: string;
  emoji: string;
  title: string;
  description: string;
  href: string;
}

export const mediaTypes: FunctionalityType[] = [
  {
    id: "Tracker",
    emoji: "⭐️",
    title: "Books, Movies & TV Shows Tracker",
    description: "Keep track of what you're reading and watching",
    href: "/tracker",
  },
  {
    id: "Recipes",
    emoji: "🍽️",
    title: "Recipe Organizer",
    description: "Save and organize your favorite recipes",
    href: "/",
  },
  {
    id: "Travel",
    emoji: "✈️",
    title: "Travel Planner",
    description: "Plan trips and keep every detail in one place",
    href: "/",
  },
  {
    id: "Expense",
    emoji: "💵",
    title: "Budget & Expense Tracking",
    description: "Track your spending and manage your budget",
    href: "/",
  },
];
