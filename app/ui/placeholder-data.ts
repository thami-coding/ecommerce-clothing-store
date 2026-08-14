import {
  StatCardData,
  ActivityItem,
  CategoryData,
  ProductRow,
  RevenuePoint,
} from "../lib/types";

export const statCards: StatCardData[] = [
  { label: "Total Products", value: "1,525", icon: "products" },
  { label: "Total Sales", value: "10,892", icon: "sales" },
  { label: "Total Income", value: "R157,342", icon: "income" },
  { label: "Total Expenses", value: "R12,453", icon: "expenses" },
];

export const revenueData: RevenuePoint[] = [
  { month: "Jan", oneTime: 45000, recurring: 20000 },
  { month: "Feb", oneTime: 60000, recurring: 25000 },
  { month: "Mar", oneTime: 50000, recurring: 22000 },
  { month: "Apr", oneTime: 65000, recurring: 30000 },
  { month: "May", oneTime: 95000, recurring: 35000 },
  { month: "Jun", oneTime: 70000, recurring: 28000 },
  { month: "Jul", oneTime: 130000, recurring: 40000 },
  { month: "Aug", oneTime: 60000, recurring: 24000 },
];

export const topCategories: CategoryData[] = [
  { name: "Jeans", value: 85000, percent: 68, color: "#6C4CE0" },
  { name: "Jackets", value: 25000, percent: 20, color: "#F5C64B" },
  { name: "Sneakers", value: 10000, percent: 8, color: "#3FBF7F" },
  { name: "Accessories", value: 5000, percent: 4, color: "#2FB6C9" },
];

export const totalCategorySales = "R125,000";

export const recentActivity: ActivityItem[] = [
  {
    id: "1",
    icon: "order",
    title: "Order #2048",
    subtitle: "John Doe · 12 Jan 26",
    tag: "New Order",
    tagColor: "blue",
  },
  {
    id: "2",
    icon: "alert",
    title: "Low Stock Alert",
    subtitle: "Nike sneakers · 10 Jan 26",
    tag: "Low Stock",
    tagColor: "red",
  },
  {
    id: "3",
    icon: "campaign",
    title: 'Promo code "SUMMER20"',
    subtitle: "Applied 52 times · 8 Jan 26",
    tag: "Campaign",
    tagColor: "purple",
  },
];

export const topProducts: ProductRow[] = [
  {
    id: "1",
    name: "T-shirt",
    emoji: "👕",
    stock: 6200,
    price: 999.0,
    sales: 4800,
    earnings: 4795200,
  },
  {
    id: "2",
    name: "Jeans",
    emoji: "👖",
    stock: 1020,
    price: 1299.0,
    sales: 3200,
    earnings: 4156800,
  },
  {
    id: "3",
    name: "Jackets",
    emoji: "🧥",
    stock: 1500,
    price: 699.0,
    sales: 800,
    earnings: 559200,
  },
  {
    id: "4",
    name: "Accessories",
    emoji: "🕶️",
    stock: 2400,
    price: 130.0,
    sales: 1800,
    earnings: 234000,
  },
];
