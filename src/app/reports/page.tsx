'use client';

import { useMemo } from 'react';
import CanteenHeader from '@/components/canteen/header';
import { useTransactions } from '@/context/TransactionContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { MEALS } from '@/lib/data';

type ReportData = {
  [date: string]: {
    [mealId: string]: {
      name: string;
      count: number;
    };
  };
};

export default function ReportsPage() {
  const { transactions } = useTransactions();

  const summarizedData = useMemo(() => {
    const report: ReportData = transactions.reduce((acc, t) => {
      const dateKey = format(t.timestamp, 'yyyy-MM-dd');
      
      if (!acc[dateKey]) {
        acc[dateKey] = {};
      }

      if (!acc[dateKey][t.mealId]) {
        acc[date_key][t.mealId] = {
          name: t.mealName,
          count: 0,
        };
      }
      
      acc[dateKey][t.mealId].count += 1;

      return acc;
    }, {} as ReportData);
    
    // Sort dates descending
    return Object.entries(report).sort(([a], [b]) => b.localeCompare(a));

  }, [transactions]);

  const mealNameMap = useMemo(() => {
    return MEALS.reduce((acc, meal) => {
      acc[meal.id] = meal.name;
      return acc;
    }, {} as {[key: string]: string});
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <CanteenHeader />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <Card className="shadow-lg mb-6">
             <CardHeader>
              <CardTitle className="font-headline text-3xl">Usage Reports</CardTitle>
              <CardDescription>A summary of meal and service usage, grouped by day.</CardDescription>
            </CardHeader>
          </Card>
          
          <ScrollArea className="h-[75vh]">
            <div className="space-y-6">
              {summarizedData.length > 0 ? (
                summarizedData.map(([date, dailyMeals]) => (
                  <Card key={date} className="shadow-md">
                    <CardHeader>
                      <CardTitle className="font-headline text-2xl">{format(new Date(date), 'MMMM d, yyyy')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Service/Meal</TableHead>
                            <TableHead className="text-right">Count</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {Object.entries(dailyMeals)
                            .sort(([, a], [, b]) => b.count - a.count)
                            .map(([mealId, { name, count }]) => (
                            <TableRow key={mealId}>
                              <TableCell className="font-medium">{name}</TableCell>
                              <TableCell className="text-right font-code text-lg">{count}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                ))
              ) : (
                 <Card>
                    <CardContent className="p-12 text-center text-muted-foreground">
                        No transactions recorded yet.
                    </CardContent>
                 </Card>
              )}
            </div>
          </ScrollArea>
        </div>
      </main>
    </div>
  );
}
