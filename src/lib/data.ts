import {
    Beef,
    Sandwich,
    Package,
    CalendarClock,
    Moon,
    HeartPulse,
    ShoppingBasket,
    Shirt,
    type LucideIcon,
  } from 'lucide-react';
  
  export type Employee = {
    id: string;
    name: string;
    credits: number;
    avatarUrl: string;
  };
  
  export type Meal = {
    id: string;
    name: string;
    icon: LucideIcon;
    available: { from: number; to: number } | 'anytime';
    dailyLimit: boolean;
  };
  
  export type Transaction = {
    id: string;
    employeeId: string;
    employeeName: string;
    mealId: string;
    mealName: string;
    timestamp: Date;
  };
  
  export const EMPLOYEES: Employee[] = [
    {
      id: 'EMP001',
      name: 'Alice Johnson',
      credits: 5,
      avatarUrl: 'https://i.pravatar.cc/150?u=alice',
    },
    {
      id: 'EMP002',
      name: 'Bob Williams',
      credits: 12,
      avatarUrl: 'https://i.pravatar.cc/150?u=bob',
    },
    {
      id: 'EMP003',
      name: 'Charlie Brown',
      credits: 0,
      avatarUrl: 'https://i.pravatar.cc/150?u=charlie',
    },
  ];
  
  export const MEALS: Meal[] = [
    // Lunch options (11 AM - 2 PM)
    {
      id: 'hot-meal',
      name: 'Hot Meal',
      icon: Beef,
      available: { from: 11, to: 14 },
      dailyLimit: false,
    },
    {
      id: 'dry-meal-lunch',
      name: 'Dry Meal',
      icon: Package,
      available: { from: 11, to: 14 },
      dailyLimit: false,
    },
    {
      id: 'lunch-sandwich',
      name: 'Lunch Sandwich',
      icon: Sandwich,
      available: { from: 11, to: 14 },
      dailyLimit: false,
    },
  
    // Advance orders (6 PM - 8 PM)
    {
      id: 'tomorrow-breakfast',
      name: 'Tomorrow Breakfast',
      icon: CalendarClock,
      available: { from: 18, to: 20 },
      dailyLimit: true,
    },
    {
      id: 'tomorrow-lunch',
      name: 'Tomorrow Lunch',
      icon: CalendarClock,
      available: { from: 18, to: 20 },
      dailyLimit: true,
    },
  
    // Special meals
    {
      id: '4th-shift-meal',
      name: '4th Shift Meal',
      icon: Moon,
      available: 'anytime',
      dailyLimit: true,
    },
    {
      id: 'medical-dinner',
      name: 'Medical Dinner',
      icon: HeartPulse,
      available: 'anytime',
      dailyLimit: true,
    },
  
    // Additional services (anytime, once per day limit)
    {
      id: 'tamween',
      name: 'Tamween',
      icon: ShoppingBasket,
      available: 'anytime',
      dailyLimit: true,
    },
    {
      id: 'laundry',
      name: 'Laundry',
      icon: Shirt,
      available: 'anytime',
      dailyLimit: true,
    },
  ];
  