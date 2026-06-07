import { BarChart3, Home, Plus, Settings, WalletCards } from "lucide-react";

export const navigationItems = [
  {
    label: "Dashboard",
    path: "/",
    icon: Home,
  },
  {
    label: "Add Expense",
    path: "/add-expense",
    icon: Plus,
  },
  {
    label: "Expenses",
    path: "/expenses",
    icon: WalletCards,
  },
  {
    label: "Analytics",
    path: "/analytics",
    icon: BarChart3,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];
