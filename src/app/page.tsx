'use client';

import type { Employee, Meal } from '@/lib/data';
import { useState, useEffect } from 'react';
import { EMPLOYEES, MEALS } from '@/lib/data';
import CanteenHeader from '@/components/canteen/header';
import CameraFeed from '@/components/canteen/camera-feed';
import EmployeeInfo from '@/components/canteen/employee-info';
import MealSelection from '@/components/canteen/meal-selection';
import TransactionHistory from '@/components/canteen/transaction-history';
import { useToast } from '@/hooks/use-toast';
import { isToday } from 'date-fns';
import { useTransactions } from '@/context/TransactionContext';

export default function Home() {
  const [recognizedEmployee, setRecognizedEmployee] = useState<Employee | null>(null);
  const { transactions, addTransaction } = useTransactions();
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Set current time only on the client
    setCurrentTime(new Date());

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  const handleRecognize = () => {
    if (typeof window !== 'undefined') {
      // Simulate recognizing a random employee
      const randomEmployee = EMPLOYEES[Math.floor(Math.random() * EMPLOYEES.length)];
      setRecognizedEmployee(randomEmployee);
    }
  };

  const handleLogout = () => {
    setRecognizedEmployee(null);
  };

  const handleMealSelection = (meal: Meal) => {
    if (!recognizedEmployee) return;

    if (meal.dailyLimit) {
      const hasAlreadyTaken = transactions.some(
        (t) =>
          t.employeeId === recognizedEmployee.id &&
          t.mealId === meal.id &&
          isToday(t.timestamp)
      );
      if (hasAlreadyTaken) {
        toast({
          variant: 'destructive',
          title: 'Daily Limit Reached',
          description: `You can only request "${meal.name}" once per day.`,
        });
        return;
      }
    }

    addTransaction({
      employeeId: recognizedEmployee.id,
      employeeName: recognizedEmployee.name,
      mealId: meal.id,
      mealName: meal.name,
    });
  };

  const userTransactions = transactions.filter(
    (t) => t.employeeId === recognizedEmployee?.id && t.timestamp && isToday(t.timestamp)
  );

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <CanteenHeader />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          <div className="lg:col-span-1 flex flex-col gap-6">
            <CameraFeed onRecognize={handleRecognize} isRecognized={!!recognizedEmployee} />
            <EmployeeInfo employee={recognizedEmployee} onLogout={handleLogout} />
          </div>
          <div className="lg:col-span-2 flex flex-col gap-6">
            {currentTime && (
              <MealSelection
                meals={MEALS}
                currentTime={currentTime}
                onMealSelect={handleMealSelection}
                disabled={!recognizedEmployee}
                transactions={userTransactions}
              />
            )}
            <TransactionHistory 
              transactions={userTransactions}
              employeeId={recognizedEmployee?.id}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
