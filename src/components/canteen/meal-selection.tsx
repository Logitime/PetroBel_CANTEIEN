'use client';

import type { Meal, Transaction } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { isToday } from 'date-fns';
import { Badge } from '../ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { useState, useEffect } from 'react';
import { Skeleton } from '../ui/skeleton';

type MealSelectionProps = {
  meals: Meal[];
  currentTime: Date;
  onMealSelect: (meal: Meal) => void;
  disabled: boolean;
  transactions: Transaction[];
};

type MealAvailability = {
  [key: string]: {
    available: boolean;
    reason: string;
  };
};

const checkMealAvailability = (
  meal: Meal,
  currentTime: Date,
  transactions: Transaction[]
): { available: boolean; reason: string } => {
  const currentHour = currentTime.getHours();

  if (meal.available !== 'anytime') {
    if (currentHour < meal.available.from || currentHour >= meal.available.to) {
      return {
        available: false,
        reason: `Available from ${meal.available.from}:00 to ${meal.available.to}:00`,
      };
    }
  }

  if (meal.dailyLimit) {
    const hasAlreadyTaken = transactions.some(
      (t) => t.mealId === meal.id && isToday(t.timestamp)
    );
    if (hasAlreadyTaken) {
      return { available: false, reason: 'Daily limit reached' };
    }
  }

  return { available: true, reason: '' };
};

export default function MealSelection({
  meals,
  currentTime,
  onMealSelect,
  disabled,
  transactions,
}: MealSelectionProps) {
  const [isClient, setIsClient] = useState(false);
  const [availability, setAvailability] = useState<MealAvailability>({});

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    const newAvailability: MealAvailability = {};
    for (const meal of meals) {
      newAvailability[meal.id] = checkMealAvailability(
        meal,
        currentTime,
        transactions
      );
    }
    setAvailability(newAvailability);
  }, [meals, currentTime, transactions, isClient]);

  if (!isClient) {
    return (
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">Select a Meal or Service</CardTitle>
          <p className="text-sm text-muted-foreground">Loading meal options...</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {meals.map((meal) => (
              <Skeleton key={meal.id} className="h-28 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Select a Meal or Service</CardTitle>
        {disabled && (
          <p className="text-sm text-muted-foreground">
            Scan your face to enable meal selection.
          </p>
        )}
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {meals.map((meal) => {
              const mealAvailability = availability[meal.id] || { available: false, reason: 'Checking...' };
              const { available, reason } = mealAvailability;
              const isButtonDisabled = disabled || !available;

              return (
                <Tooltip key={meal.id} delayDuration={100}>
                  <TooltipTrigger asChild>
                    <div className="w-full">
                      <Button
                        variant="outline"
                        className="h-28 w-full flex flex-col justify-center items-center gap-2 p-2 text-center border-2 transition-all duration-300 data-[disabled=true]:opacity-50 data-[disabled=true]:bg-muted/50 data-[disabled=false]:hover:border-primary data-[disabled=false]:hover:bg-accent/20 data-[disabled=false]:focus:ring-primary"
                        onClick={() => onMealSelect(meal)}
                        disabled={isButtonDisabled}
                        data-disabled={isButtonDisabled.toString()}
                      >
                        <meal.icon className="w-8 h-8 text-primary" />
                        <span className="text-sm font-semibold text-foreground whitespace-normal leading-tight">
                          {meal.name}
                        </span>
                        {!available && !disabled && (
                          <Badge
                            variant="destructive"
                            className="absolute -top-2 -right-2 text-xs"
                          >
                            {reason}
                          </Badge>
                        )}
                      </Button>
                    </div>
                  </TooltipTrigger>
                  {isButtonDisabled && !disabled && reason && (
                    <TooltipContent>
                      <p>{reason}</p>
                    </TooltipContent>
                  )}
                </Tooltip>
              );
            })}
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
